import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * Motion language of the Akedah Podcast pages.
 *
 * Every section is a scene ([data-scene]). Its elements declare how they
 * arrive with data-reveal and when with data-at (seconds into the scene).
 * A scene plays once, when it reaches 70% of the viewport; the first scene
 * plays on load. Nothing loops by itself: after a scene has played, the
 * only movement left is the gentle parallax of the small props
 * ([data-depth]), which follows the scroll on large screens.
 *
 * Text arrives from a mask (lines) or rises a few pixels. Illustrations
 * enter with a short expo ease; props pop with a small overshoot, which is
 * kept to illustration only (never buttons, cards or navigation).
 */

type Build = (el: HTMLElement) => gsap.core.Animation;

const num = (value: string | undefined, fallback: number) =>
  value === undefined || value === "" ? fallback : Number(value);

const builders: Record<string, Build> = {
  lines: (el) =>
    gsap.from(el.querySelectorAll(".ak-line > span"), {
      yPercent: 112,
      duration: 1.05,
      ease: "expo.out",
      stagger: 0.085,
    }),
  rise: (el) => gsap.from(el, { y: 26, autoAlpha: 0, duration: 0.85, ease: "expo.out" }),
  fade: (el) => gsap.from(el, { autoAlpha: 0, duration: 0.7, ease: "power2.out" }),
  art: (el) =>
    gsap.from(el, {
      y: 56,
      scale: 0.94,
      autoAlpha: 0,
      duration: 1.3,
      ease: "expo.out",
      transformOrigin: "50% 85%",
    }),
  "art-left": (el) => gsap.from(el, { x: -70, autoAlpha: 0, duration: 1.2, ease: "expo.out" }),
  "art-right": (el) => gsap.from(el, { x: 70, autoAlpha: 0, duration: 1.2, ease: "expo.out" }),
  pop: (el) =>
    gsap.from(el, {
      scale: 0.3,
      rotation: num(el.dataset.rot, -20),
      autoAlpha: 0,
      duration: 0.9,
      ease: "back.out(1.8)",
    }),
  drop: (el) =>
    gsap.from(el, {
      y: -110,
      rotation: -12,
      autoAlpha: 0,
      duration: 1.2,
      ease: "back.out(1.4)",
      transformOrigin: "50% 0%",
    }),
  // The television slides in, then its screen switches on like a CRT.
  tv: (el) => {
    const tl = gsap.timeline();
    tl.from(el, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out" });
    const screen = el.querySelector(".ak-tv-screen");
    if (screen) {
      tl.from(screen, { scaleY: 0.012, scaleX: 0.55, duration: 0.55, ease: "expo.out" }, 0.5).from(
        screen,
        { filter: "brightness(2.4) saturate(0.2)", duration: 0.7, ease: "power2.out" },
        0.55,
      );
    }
    return tl;
  },
  // Cards that start stacked in the middle and fan out to their places.
  fan: (el) => {
    const tl = gsap.timeline();
    el.querySelectorAll<HTMLElement>("[data-fx]").forEach((card, i) => {
      tl.from(
        card,
        {
          x: num(card.dataset.fx, 0),
          y: num(card.dataset.fy, 0),
          rotation: num(card.dataset.fr, 0),
          scale: 0.86,
          autoAlpha: 0,
          duration: 1.15,
          ease: "expo.out",
        },
        i * 0.12,
      );
    });
    return tl;
  },
  // Draws a line from left to right (dashed connectors).
  wipe: (el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power3.inOut", clearProps: "clipPath" },
    ),
  "wipe-rtl": (el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 0 100%)" },
      { clipPath: "inset(0 0 0 0%)", duration: 1.3, ease: "power3.inOut", clearProps: "clipPath" },
    ),
  // The stage behind a scene: sound waves ripple out, then the sparkles pop.
  waves: (el) => {
    const tl = gsap.timeline();
    const svgOrigin = `${el.dataset.cx ?? 500} ${el.dataset.cy ?? 300}`;
    const waves = el.querySelectorAll("[data-wave]");
    if (waves.length) {
      tl.from(waves, { scale: 0.55, autoAlpha: 0, svgOrigin, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 0);
    }
    const orbit = el.querySelector("[data-orbit]");
    if (orbit) tl.from(orbit, { autoAlpha: 0, y: 24, duration: 1, ease: "expo.out" }, 0.15);
    const sparks = el.querySelectorAll("[data-spark]");
    if (sparks.length) {
      tl.from(
        sparks,
        { scale: 0, rotation: -60, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)", stagger: 0.14 },
        0.3,
      );
    }
    return tl;
  },
  // Children appear one after another (process icons, cards).
  seq: (el) =>
    gsap.from(el.querySelectorAll("[data-seq]"), {
      y: 30,
      scale: 0.9,
      autoAlpha: 0,
      duration: 0.9,
      ease: "back.out(1.5)",
      stagger: 0.32,
    }),
  stagger: (el) =>
    gsap.from(el.children, { y: 34, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.1 }),
  // Two halves of one illustration move toward each other: the handshake.
  meet: (el) => {
    const tl = gsap.timeline();
    tl.from(el.querySelector('[data-half="l"]'), { xPercent: -7, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, 0);
    tl.from(el.querySelector('[data-half="r"]'), { xPercent: 7, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, 0);
    return tl;
  },
};

export function usePodcastMotion(rootRef: RefObject<HTMLElement>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const canAnimate =
      typeof window.matchMedia === "function" &&
      typeof window.IntersectionObserver !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canAnimate) {
      root.classList.add("ak-still");
      return;
    }
    root.classList.remove("ak-still");

    const ctx = gsap.context(() => {
      const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
      scenes.forEach((scene, sceneIndex) => {
        const items = Array.from(scene.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
          (el) => el.closest("[data-scene]") === scene,
        );
        if (!items.length) return;
        const tl = gsap.timeline({ paused: true });
        items.forEach((el, i) => {
          const build = builders[el.dataset.reveal ?? "rise"] ?? builders.rise;
          tl.add(build(el), num(el.dataset.at, i * 0.08));
        });
        if (sceneIndex === 0) {
          tl.delay(0.15).play();
          return;
        }
        const st = ScrollTrigger.create({
          trigger: scene,
          start: "top 72%",
          once: true,
          onEnter: () => tl.play(),
        });
        // Landing mid-page (a #hash): scenes already above the fold play at once.
        if (scene.getBoundingClientRect().top < window.innerHeight * 0.72) {
          tl.play();
          st.kill();
        }
      });

      // Section shapes follow the scroll: they drift and turn while their
      // section crosses the screen, and ribbons draw themselves in.
      const firstScene = scenes[0];
      const small = window.innerWidth < 700;
      root.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        const scene = el.closest<HTMLElement>("[data-scene]") ?? el;
        const amp = num(el.dataset.drift, 40) * (small ? 0.5 : 1);
        const spin = num(el.dataset.spin, 0);
        gsap.fromTo(
          el,
          { y: amp, rotation: -spin / 2 },
          {
            y: -amp,
            rotation: spin / 2,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
      root.querySelectorAll<HTMLElement>("[data-draw]").forEach((el) => {
        const hidden = el.dataset.draw === "rtl" ? "inset(-10% -10% -10% 100%)" : "inset(-10% 100% -10% -10%)";
        const shown = "inset(-10% -10% -10% -10%)";
        if (firstScene?.contains(el)) {
          gsap.fromTo(el, { clipPath: hidden }, { clipPath: shown, duration: 1.6, delay: 0.5, ease: "power3.inOut" });
          return;
        }
        gsap.fromTo(
          el,
          { clipPath: hidden },
          {
            clipPath: shown,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 },
          },
        );
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1100px)", () => {
        root.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
          const depth = num(el.dataset.depth, 0.4);
          const scene = el.closest<HTMLElement>("[data-scene]") ?? el;
          gsap.fromTo(
            el,
            { y: depth * 80 },
            {
              y: -depth * 80,
              ease: "none",
              scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        });
      });
    }, root);

    if (import.meta.env.DEV) {
      // Dev-only: lets visual checks fast-forward every scene.
      (window as unknown as { __akMotion?: object }).__akMotion = {
        finish: () => gsap.globalTimeline.getChildren(true, true, true).forEach((t) => t.progress(1)),
      };
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const fontsReady = document.fonts?.ready.then(refresh);
    void fontsReady;

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [rootRef, key]);
}
