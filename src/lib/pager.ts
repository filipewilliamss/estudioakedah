import { useLayoutEffect, type RefObject } from "react";
import "./pager.css";

/*
 * Trava de rolagem por seção (desktop). Uma rolagem do mouse, do trackpad, do
 * teclado ou um toque leva à seção seguinte ou à anterior; os links do menu, as
 * âncoras (#) e a barra de rolagem também param sempre no topo de uma seção.
 * O rodapé é a última parada. Celulares e tablets seguem com a rolagem livre.
 *
 * Dois modos:
 * - "flow" (Estúdio Akedah): as seções ficam no fluxo normal. Cada uma ocupa no
 *   mínimo uma tela; a que for mais alta que a tela encolhe (zoom) até 78% para
 *   caber inteira, e se ainda assim não couber ganha uma parada extra no fim,
 *   para nada ficar cortado.
 * - "sticky" (Daniel Silva): as seções são folhas presas no topo; a próxima sobe
 *   por cima da anterior, que escurece e recua (--cover). Só a folha da tela e a
 *   seguinte são desenhadas.
 *
 * Nasceu do mecanismo do Akedah Podcast (podcast/boards.ts), que continua com o
 * dele: os sites não dividem classes nem estilos.
 */

export type PagerMode = "flow" | "sticky";

export interface PagerOptions {
  /** Seletor das seções, relativo à raiz (ex.: ":scope > section"). */
  sections: string;
  /** Classe posta no <html> enquanto a trava está ligada. */
  htmlClass: string;
  mode?: PagerMode;
  /** Quando muda, a trava é montada de novo (ex.: a página terminou de carregar). */
  key?: unknown;
  /** Ao montar, vai direto à seção do #hash da URL. */
  arrival?: boolean;
}

const DESKTOP = "(min-width: 1024px) and (min-height: 600px)";
const DURATION = 0.9;
/** Uma pausa da roda maior que isso (ms) começa um gesto novo. */
const GESTURE_GAP = 170;
/** Quanto uma seção alta pode encolher para caber na tela. */
const MIN_ZOOM = 0.78;

type LenisLike = {
  scrollTo: (target: number, options?: Record<string, unknown>) => void;
  options: { virtualScroll?: (data: { event: Event }) => boolean };
  on: (event: "scroll", callback: () => void) => () => void;
};

const lenisOf = () => {
  const lenis = (window as unknown as { lenis?: LenisLike | null }).lenis;
  return lenis?.options ? lenis : null;
};
const refuseScroll = () => false;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let goToSection: ((el: Element) => boolean) | null = null;

/** Menu e links #âncora: leva até a seção que contém `el`. Devolve false sem a trava. */
export function pagerGoTo(el: Element) {
  return goToSection ? goToSection(el) : false;
}

function isTyping(el: Element | null) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el as HTMLElement).isContentEditable;
}

/** Algo entre o alvo e a raiz rola sozinho (um menu, uma janela)? Então a roda é dele. */
function scrollsOnItsOwn(target: Element | null, dy: number) {
  for (let el = target; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if ((el as HTMLElement).dataset?.lenisPrevent !== undefined) return true;
    const style = getComputedStyle(el);
    if (!/(auto|scroll)/.test(style.overflowY)) continue;
    const box = el as HTMLElement;
    if (box.scrollHeight <= box.clientHeight + 1) continue;
    if (dy > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight - 1 : box.scrollTop > 0) return true;
  }
  return false;
}

export function usePager(rootRef: RefObject<HTMLElement>, options: PagerOptions) {
  const { sections: selector, htmlClass, mode = "flow", key, arrival = false } = options;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window.matchMedia !== "function") return;
    const html = document.documentElement;
    const mq = window.matchMedia(DESKTOP);
    const sticky = mode === "sticky";
    let teardown = () => {};

    const setup = () => {
      teardown();
      teardown = () => {};
      if (!mq.matches) {
        html.classList.remove(htmlClass, "pg-on");
        return;
      }
      html.classList.add(htmlClass, "pg-on");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Lidas a cada uso: algumas páginas montam as seções depois (pré-carregador).
      const list = () =>
        Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
          (s) => s.offsetHeight > 0 && getComputedStyle(s).position !== "fixed",
        );
      const setVh = () => html.style.setProperty("--pg-vh", `${window.innerHeight}px`);
      setVh();

      /* ---- encaixe: uma seção alta encolhe até caber na tela (modo flow) ---- */
      const fit = () => {
        if (sticky) return;
        const vh = window.innerHeight;
        list().forEach((s) => {
          const z = parseFloat(s.style.zoom || "1") || 1;
          const natural = s.getBoundingClientRect().height / z;
          const next = natural > vh + 1 ? Math.max(MIN_ZOOM, vh / natural) : 1;
          if (Math.abs(next - z) > 0.004) {
            if (next === 1) s.style.removeProperty("zoom");
            else s.style.zoom = next.toFixed(4);
          }
        });
      };

      /* ---- paradas ---- */
      const sectionTops = () => {
        const sections = list();
        if (sticky) {
          // folhas presas informam onde estão presas: soma as alturas
          let y = root.getBoundingClientRect().top + window.scrollY;
          return sections.map((s) => {
            const top = Math.round(y);
            y += s.getBoundingClientRect().height;
            return top;
          });
        }
        return sections.map((s) => Math.round(s.getBoundingClientRect().top + window.scrollY));
      };
      const stops = () => {
        const vh = window.innerHeight;
        const max = Math.max(0, html.scrollHeight - vh);
        const all: number[] = [];
        const sections = list();
        sectionTops().forEach((top, i) => {
          all.push(top);
          if (sticky) return;
          // ainda mais alta que a tela depois de encolher: paradas até o fim dela
          const h = sections[i].getBoundingClientRect().height;
          if (h - vh > 24) {
            for (let y = top + vh; y < top + h - vh - 40; y += vh) all.push(Math.round(y));
            all.push(Math.round(top + h - vh));
          }
        });
        all.push(max);
        const sorted = all.map((v) => Math.max(0, Math.min(max, v))).sort((a, b) => a - b);
        return sorted.filter((v, i) => i === 0 || v - sorted[i - 1] > 4);
      };

      /* ---- folhas (modo sticky): escurecer a coberta e desenhar só o que aparece ---- */
      const paintCovers = () => {
        if (!sticky || reduced) return;
        const vh = window.innerHeight;
        const sections = list();
        const tops = sectionTops();
        sections.forEach((s, i) => {
          if (i === sections.length - 1) return;
          const cover = Math.min(1, Math.max(0, (window.scrollY - (tops[i + 1] - vh)) / vh));
          s.style.setProperty("--cover", cover.toFixed(3));
        });
      };
      let goingUp = false;
      const drawVisible = () => {
        if (!sticky) return;
        const sections = list();
        let front = 0;
        sections.forEach((s, i) => {
          if (s.getBoundingClientRect().top <= 1) front = i;
        });
        const first = goingUp ? front - 1 : front;
        sections.forEach((s, i) => s.toggleAttribute("data-undrawn", i < first || i > front + 1));
        paintCovers();
      };

      const nearest = (all: number[], y = window.scrollY) =>
        all.reduce((best, v, i) => (Math.abs(v - y) < Math.abs(all[best] - y) ? i : best), 0);

      let current = nearest(stops());
      let animating = false;
      let animTimer = 0;
      let lastStepEnd = 0;

      /* ---- um controlador de rolagem por vez: a roda é da trava ---- */
      let held: { lenis: LenisLike; release: () => void } | null = null;
      const holdLenis = () => {
        const lenis = lenisOf();
        if (lenis && held?.lenis !== lenis) {
          held?.release();
          const previous = lenis.options.virtualScroll;
          lenis.options.virtualScroll = refuseScroll;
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

      const goToY = (target: number, instant = false) => {
        if (Math.abs(target - window.scrollY) < 0.5) return;
        const lenis = holdLenis();
        animating = true;
        window.clearTimeout(animTimer);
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
      const goTo = (index: number, instant = false) => {
        const all = stops();
        const i = Math.max(0, Math.min(all.length - 1, index));
        current = i;
        goToY(all[i], instant);
      };
      const step = (dir: number) => goTo(nearest(stops()) + dir);

      const sectionOf = (el: Element) => {
        const sections = list();
        return sections.find((s) => s === el || s.contains(el)) ?? null;
      };
      const goToElement = (el: Element, instant = false) => {
        const section = sectionOf(el);
        if (!section) return false;
        const i = list().indexOf(section);
        const top = sectionTops()[i];
        const all = stops();
        goTo(nearest(all, top), instant);
        return true;
      };
      goToSection = (el) => goToElement(el);

      /* ---- roda e trackpad ---- */
      let lastWheel = 0;
      let lastAbs = 0;
      let gestureUsed = false;
      const onWheel = (event: WheelEvent) => {
        holdLenis();
        if (event.ctrlKey) return; // zoom da página
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // deslizar para o lado (carrosséis)
        if (html.classList.contains("lenis-stopped") || getComputedStyle(document.body).overflow === "hidden") return;
        const target = event.target as Element;
        if (isTyping(target) || scrollsOnItsOwn(target, event.deltaY)) return;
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

      /* ---- toque (telas grandes com toque) ---- */
      let touchY: number | null = null;
      const onTouchStart = (event: TouchEvent) => {
        touchY = scrollsOnItsOwn(event.target as Element, 1) ? null : event.touches[0]?.clientY ?? null;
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

      /* ---- teclado ---- */
      const onKey = (event: KeyboardEvent) => {
        if (event.altKey || event.ctrlKey || event.metaKey || isTyping(document.activeElement)) return;
        if (scrollsOnItsOwn(document.activeElement, 1)) return;
        const onControl = (document.activeElement as HTMLElement | null)?.closest?.("button, a, [role='button']");
        let dir = 0;
        if (event.key === "PageDown" || event.key === "ArrowDown") dir = 1;
        else if (event.key === "PageUp" || event.key === "ArrowUp") dir = -1;
        else if (event.key === " " && !onControl) dir = event.shiftKey ? -1 : 1;
        else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          goTo(event.key === "Home" ? 0 : stops().length - 1);
          return;
        }
        if (!dir) return;
        event.preventDefault();
        if (!animating) step(dir);
      };

      /* ---- Tab até outra seção traz a seção ---- */
      const onFocus = (event: FocusEvent) => {
        const el = event.target as Element;
        const section = sectionOf(el);
        if (!section) return;
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight) return; // já está na tela
        goToElement(el);
      };

      /* ---- links #âncora dentro da página ---- */
      const onClick = (event: MouseEvent) => {
        const link = (event.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
        if (!link) return;
        const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
        const el = id ? document.getElementById(id) : null;
        if (!el || !sectionOf(el)) return;
        event.preventDefault();
        history.replaceState(history.state, "", `#${id}`);
        goToElement(el);
      };

      /* ---- qualquer outra rolagem (barra, buscar na página): assenta numa parada ---- */
      let settleTimer = 0;
      const onScroll = () => {
        drawVisible();
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          if (animating || touchY !== null) return;
          const all = stops();
          const i = nearest(all);
          const off = Math.abs(all[i] - window.scrollY);
          if (off > 3) goTo(i);
          else {
            current = i;
            if (off >= 0.5) goTo(i, true);
          }
        }, 220);
      };

      /* ---- mudou o tamanho da janela ou o conteúdo: reencaixa e mantém a seção ---- */
      let resizeFrame = 0;
      const onResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          setVh();
          fit();
          goTo(current, true);
          drawVisible();
        });
      };
      let observeFrame = 0;
      const observer =
        !sticky && typeof ResizeObserver === "function"
          ? new ResizeObserver(() => {
              cancelAnimationFrame(observeFrame);
              observeFrame = requestAnimationFrame(fit);
            })
          : null;
      list().forEach((s) => observer?.observe(s));

      holdLenis();
      fit();
      drawVisible();
      void document.fonts?.ready.then(() => fit());
      const hashTarget =
        arrival && window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
      const arrivalTimer = hashTarget ? window.setTimeout(() => goToElement(hashTarget, true), 60) : 0;

      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
      window.addEventListener("keydown", onKey);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      root.addEventListener("focusin", onFocus);
      root.addEventListener("click", onClick);

      teardown = () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        root.removeEventListener("focusin", onFocus);
        root.removeEventListener("click", onClick);
        observer?.disconnect();
        window.clearTimeout(settleTimer);
        window.clearTimeout(animTimer);
        window.clearTimeout(arrivalTimer);
        cancelAnimationFrame(resizeFrame);
        cancelAnimationFrame(observeFrame);
        held?.release();
        goToSection = null;
        list().forEach((s) => {
          s.style.removeProperty("--cover");
          s.style.removeProperty("zoom");
          s.removeAttribute("data-undrawn");
        });
        html.style.removeProperty("--pg-vh");
        html.classList.remove(htmlClass, "pg-on");
      };
    };

    setup();
    mq.addEventListener?.("change", setup);
    return () => {
      mq.removeEventListener?.("change", setup);
      teardown();
    };
  }, [rootRef, selector, htmlClass, mode, key, arrival]);
}
