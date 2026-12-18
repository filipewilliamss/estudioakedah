import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * Artboards (2026-12-17): on desktop every section of the podcast pages is
 * one screen tall, and the page moves one section at a time.
 *
 * - Each section is the window's height (plus the strip the next sheet slides
 *   over). Its content sits in .ak-artboard, which is measured and scaled down as
 *   a whole (text, images and spacing alike) until it fits the screen, then
 *   centred. Nothing is cut.
 * - Sections are sticky: the one on screen stays put while the next sheet
 *   rises over it, and going back the front sheet slides down to reveal it.
 *   The sheet underneath dims and sinks a little as it is covered (--cover).
 * - Only the sheet on screen and the next one are drawn; the one before joins
 *   them while the page goes up. The rest are transparent ([data-undrawn]): a
 *   pile of eight painted screens runs the graphics memory out, and the last
 *   sections blink.
 * - The wheel, the trackpad, the keyboard, a swipe, the scrollbar and the
 *   menu links all land on a section's top edge: no stopping half way. The
 *   footer is the last stop.
 *
 * Phones and tablets keep the stacked layout and the free scroll: a section
 * there is taller than the screen by nature.
 */

const DESKTOP = "(min-width: 1100px)";
const DURATION = 0.9;
/** A wheel pause this long (ms) starts a new gesture. */
const GESTURE_GAP = 170;

type LenisLike = {
  scrollTo: (target: number, options?: Record<string, unknown>) => void;
  options: { virtualScroll?: (data: { event: Event }) => boolean };
  /** Returns the function that stops listening. */
  on: (event: "scroll", callback: () => void) => () => void;
};

// Lenis leaves a bare { version } on window.lenis until App.tsx stores the
// instance there, so the object alone does not mean it is ready.
const lenisOf = () => {
  const lenis = (window as unknown as { lenis?: LenisLike | null }).lenis;
  return lenis?.options ? lenis : null;
};
const refuseScroll = () => false;

/** Set while boards are on: glides to the section that holds `el`. */
let goToSection: ((el: Element) => boolean) | null = null;

/**
 * Menu links and #hash arrivals: a sticky section reports the spot where it
 * is stuck, so jumps go through the pager. Returns false when boards are off.
 */
export function boardsGoTo(el: Element) {
  return goToSection ? goToSection(el) : false;
}
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function isTyping(el: Element | null) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el as HTMLElement).isContentEditable;
}

export function useBoards(rootRef: RefObject<HTMLElement>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window.matchMedia !== "function") return;
    const html = document.documentElement;
    const mq = window.matchMedia(DESKTOP);
    let teardown = () => {};

    const setup = () => {
      teardown();
      teardown = () => {};
      if (!mq.matches) {
        html.classList.remove("ak-boards");
        return;
      }
      html.classList.add("ak-boards");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const sections = Array.from(root.querySelectorAll<HTMLElement>("#ak-main > .ak-sec"));

      /* ---- fitting ---------------------------------------------------- */
      let refreshTimer = 0;
      const fit = () => {
        const vh = window.innerHeight;
        html.style.setProperty("--ak-vh", `${vh}px`);
        sections.forEach((section) => {
          const board = section.querySelector<HTMLElement>(":scope > .ak-artboard");
          if (!board) return;
          // The section's own padding (flow sections) is air the board must
          // stay clear of: the menu pill above, the screen's edge below.
          const style = getComputedStyle(section);
          const room = vh - (parseFloat(style.paddingTop) || 0) - (parseFloat(style.paddingBottom) || 0);
          const h = board.offsetHeight;
          const s = h > room ? room / h : 1;
          section.style.setProperty("--board-s", s.toFixed(4));
          section.style.setProperty("--board-y", `${Math.max(0, (room - h * s) / 2).toFixed(1)}px`);
        });
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      };

      /* ---- stops ------------------------------------------------------ */
      // Sticky sections report where they are stuck, not where they sit in
      // the page, so the stops add up the layout instead of reading rects.
      const main = root.querySelector<HTMLElement>("#ak-main");
      const stops = () => {
        const max = Math.max(0, html.scrollHeight - window.innerHeight);
        let y = main ? main.getBoundingClientRect().top + window.scrollY : 0;
        if (main && getComputedStyle(main).position === "sticky") y = 0;
        const tops = sections.map((s) => {
          y += parseFloat(getComputedStyle(s).marginTop) || 0;
          const top = Math.min(max, Math.round(y));
          y += s.getBoundingClientRect().height; // fractional, like the margins
          return top;
        });
        const all = [...tops, max];
        return all.filter((v, i) => i === 0 || v - all[i - 1] > 4);
      };

      /* ---- sticky sheets: measured unstuck, then the cover effect ------ */
      const measureOn = () => html.classList.add("ak-measuring");
      const measureOff = () => html.classList.remove("ak-measuring");
      ScrollTrigger.addEventListener("refreshInit", measureOn);
      ScrollTrigger.addEventListener("refresh", measureOff);
      const covers = reduced
        ? []
        : sections.slice(0, -1).map((section, i) =>
            gsap.fromTo(
              section,
              { "--cover": 0 },
              {
                "--cover": 1,
                ease: "none",
                scrollTrigger: { trigger: sections[i + 1], start: "top bottom", end: "top top", scrub: true },
              },
            ),
          );
      /* ---- draw only what can be seen ---------------------------------- */
      // A sheet stuck at the top lies under every later one, so the front is the
      // last one that reached the top.
      let goingUp = false;
      const drawVisible = () => {
        let front = 0;
        sections.forEach((s, i) => {
          if (s.getBoundingClientRect().top <= 1) front = i;
        });
        const first = goingUp ? front - 1 : front;
        sections.forEach((s, i) => s.toggleAttribute("data-undrawn", i < first || i > front + 1));
      };
      // What the rounded corners let through now that the pile is not drawn.
      if (main && sections[0]) main.style.setProperty("--ak-under", getComputedStyle(sections[0]).backgroundColor);

      const nearest = (list: number[], y = window.scrollY) =>
        list.reduce((best, v, i) => (Math.abs(v - y) < Math.abs(list[best] - y) ? i : best), 0);

      let current = nearest(stops());
      let animating = false;
      let animTimer = 0;

      const goTo = (index: number, instant = false) => {
        const list = stops();
        const i = Math.max(0, Math.min(list.length - 1, index));
        current = i;
        const target = list[i];
        if (Math.abs(target - window.scrollY) < 0.5) return;
        const lenis = holdLenis();
        animating = true;
        window.clearTimeout(animTimer);
        // Going up uncovers the sheet before: it is drawn before the move starts.
        goingUp = target < window.scrollY;
        drawVisible();
        const done = () => {
          animating = false;
          goingUp = false;
          drawVisible();
          lastStepEnd = performance.now();
        };
        if (lenis && !instant && !reduced) {
          lenis.scrollTo(target, { duration: DURATION, easing: ease, lock: true, force: true, onComplete: done });
          animTimer = window.setTimeout(done, DURATION * 1000 + 300);
        } else if (lenis) {
          lenis.scrollTo(target, { immediate: true, force: true });
          done();
        } else {
          window.scrollTo({ top: target, behavior: instant || reduced ? "auto" : "smooth" });
          animTimer = window.setTimeout(done, instant || reduced ? 0 : 700);
        }
      };
      const step = (dir: number) => goTo(nearest(stops()) + dir);
      goToSection = (el) => {
        const section = el.closest("#ak-main > .ak-sec");
        const index = section ? sections.indexOf(section as HTMLElement) : -1;
        if (index < 0) return false;
        goTo(index);
        return true;
      };

      /* ---- one scroll controller at a time ---------------------------- */
      // While boards are on, Lenis only runs the moves the pager asks for: the
      // wheel belongs to the pager. App.tsx creates Lenis after this effect
      // when /podcast is opened directly, so it is held on first use too.
      let held: { lenis: LenisLike; release: () => void } | null = null;
      const holdLenis = () => {
        const lenis = lenisOf();
        if (lenis && held?.lenis !== lenis) {
          held?.release();
          const previous = lenis.options.virtualScroll;
          lenis.options.virtualScroll = refuseScroll;
          // Lenis speaks in the same frame it moves the page; the browser's own
          // scroll event comes one frame later, too late for a long fast jump.
          const unlisten = lenis.on("scroll", drawVisible);
          held = {
            lenis,
            release: () => {
              lenis.options.virtualScroll = previous;
              unlisten();
            },
          };
        }
        return lenis;
      };

      /* ---- wheel and trackpad ---------------------------------------- */
      let lastWheel = 0;
      let lastAbs = 0;
      let lastStepEnd = 0;
      let gestureUsed = false;
      const onWheel = (event: WheelEvent) => {
        holdLenis();
        if (event.ctrlKey) return; // pinch zoom
        if (isTyping(event.target as Element) && (event.target as HTMLElement).scrollHeight > (event.target as HTMLElement).clientHeight) return;
        if (event.cancelable) event.preventDefault();
        const now = performance.now();
        const abs = Math.abs(event.deltaY);
        const gap = now - lastWheel;
        const rising = abs > lastAbs * 1.6 && abs > 24;
        lastWheel = now;
        lastAbs = abs;
        if (gap > GESTURE_GAP || rising) gestureUsed = false;
        if (animating || gestureUsed || abs < 3 || now - lastStepEnd < 60) return;
        gestureUsed = true;
        step(Math.sign(event.deltaY));
      };

      /* ---- touch (desktop-sized touch screens) ------------------------ */
      let touchY: number | null = null;
      const onTouchStart = (event: TouchEvent) => {
        touchY = event.touches[0]?.clientY ?? null;
      };
      const onTouchMove = (event: TouchEvent) => {
        if (touchY !== null && event.cancelable) event.preventDefault();
      };
      const onTouchEnd = (event: TouchEvent) => {
        if (touchY === null) return;
        const dy = touchY - (event.changedTouches[0]?.clientY ?? touchY);
        touchY = null;
        if (Math.abs(dy) > 40 && !animating) step(Math.sign(dy));
      };

      /* ---- keyboard -------------------------------------------------- */
      const onKey = (event: KeyboardEvent) => {
        if (event.altKey || event.ctrlKey || event.metaKey || isTyping(document.activeElement)) return;
        const onControl = (document.activeElement as HTMLElement | null)?.closest?.("button, a, [role='button']");
        let dir = 0;
        if (event.key === "PageDown" || event.key === "ArrowDown") dir = 1;
        else if (event.key === "PageUp" || event.key === "ArrowUp") dir = -1;
        else if (event.key === " " && !onControl) dir = event.shiftKey ? -1 : 1;
        else if (event.key === "Home") {
          event.preventDefault();
          goTo(0);
          return;
        } else if (event.key === "End") {
          event.preventDefault();
          goTo(stops().length - 1);
          return;
        }
        if (!dir) return;
        event.preventDefault();
        if (!animating) step(dir);
      };

      /* ---- focus: Tab into another section brings it in --------------- */
      const onFocus = (event: FocusEvent) => {
        const section = (event.target as Element | null)?.closest?.("#ak-main > .ak-sec");
        if (!section) return;
        const index = sections.indexOf(section as HTMLElement);
        if (index >= 0 && index !== current) goTo(index);
      };

      /* ---- anything else that scrolls (scrollbar, find in page) -------- */
      let settleTimer = 0;
      const onScroll = () => {
        drawVisible();
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          if (animating || touchY !== null) return;
          const list = stops();
          const i = nearest(list);
          const off = Math.abs(list[i] - window.scrollY);
          if (off > 3) goTo(i);
          else {
            current = i;
            // a pixel or two of drift would show a hairline of the sheet below
            if (off >= 0.5) goTo(i, true);
          }
        }, 220);
      };

      /* ---- resize: refit, then keep the same section in place ----------- */
      let resizeFrame = 0;
      const onResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          const keep = current;
          fit();
          goTo(keep, true);
          drawVisible();
        });
      };
      let observeFrame = 0;
      const observer =
        typeof ResizeObserver === "function"
          ? new ResizeObserver(() => {
              cancelAnimationFrame(observeFrame);
              observeFrame = requestAnimationFrame(fit);
            })
          : null;
      sections.forEach((s) => {
        const board = s.querySelector(":scope > .ak-artboard");
        if (board) observer?.observe(board);
      });

      holdLenis();
      fit();
      drawVisible();
      const fonts = document.fonts?.ready.then(() => fit());
      void fonts;
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
      window.addEventListener("keydown", onKey);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      root.addEventListener("focusin", onFocus);

      teardown = () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        root.removeEventListener("focusin", onFocus);
        observer?.disconnect();
        covers.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
        ScrollTrigger.removeEventListener("refreshInit", measureOn);
        ScrollTrigger.removeEventListener("refresh", measureOff);
        measureOff();
        window.clearTimeout(settleTimer);
        window.clearTimeout(animTimer);
        window.clearTimeout(refreshTimer);
        cancelAnimationFrame(resizeFrame);
        cancelAnimationFrame(observeFrame);
        held?.release();
        goToSection = null;
        sections.forEach((s) => {
          s.style.removeProperty("--board-s");
          s.style.removeProperty("--board-y");
          s.style.removeProperty("--cover");
          s.removeAttribute("data-undrawn");
        });
        main?.style.removeProperty("--ak-under");
        html.classList.remove("ak-boards");
      };
    };

    setup();
    mq.addEventListener?.("change", setup);
    return () => {
      mq.removeEventListener?.("change", setup);
      teardown();
    };
  }, [rootRef, key]);
}
