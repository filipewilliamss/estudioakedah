import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { WORDMARK_LETTERS, WORDMARK_PLAYS, WORDMARK_VIEWBOX } from "@/components/akedah/wordmark";

/*
 * Tela de carregamento do Estúdio Akedah com o logo atual: só a escrita AKEDAH,
 * com os mini players dentro dos "A" (o símbolo grande do player saiu do logo).
 *   1. as letras sobem uma a uma, como se saíssem de uma linha;
 *   2. os mini players surgem nos "A" e dão um "play" (um toque, com brilho);
 *   3. uma faixa de luz atravessa a escrita;
 *   4. a porcentagem chega a 100% e a tela sai em cortinas.
 */
const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPercentRef = useRef<HTMLSpanElement>(null);
  const [blocks, setBlocks] = useState<number[]>([]);

  useEffect(() => {
    const cols = window.innerWidth < 768 ? 6 : 10;
    setBlocks(Array.from({ length: cols }, (_, i) => i));
  }, []);

  useEffect(() => {
    if (blocks.length === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      const progress = { value: 0 };
      const showProgress = () => {
        const current = Math.round(progress.value);
        if (progressPercentRef.current) progressPercentRef.current.innerText = `${current}%`;
        if (progressBarRef.current) progressBarRef.current.style.width = `${current}%`;
      };

      if (reduced) {
        gsap.set(".wm-letter, .wm-play", { opacity: 1 });
        tl.to(progress, { value: 100, duration: 0.8, ease: "none", onUpdate: showProgress });
        tl.to(".preloader-block", { y: "-100%", duration: 0.01, onComplete }, "+=0.2");
        tl.set(logoRef.current, { opacity: 0 }, "<");
        return;
      }

      tl.to(progress, { value: 100, duration: 2.4, ease: "power2.inOut", onUpdate: showProgress }, 0);

      // 1. letras sobem de trás da linha de base, desembaçando
      tl.fromTo(
        ".wm-letter",
        { yPercent: 115, opacity: 0, filter: "blur(6px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.75,
          stagger: 0.085,
          ease: "power3.out",
        },
        0.15,
      );

      // 2. os mini players surgem nos "A" e dão um play
      tl.fromTo(
        ".wm-play",
        { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
        { scale: 1, opacity: 1, duration: 0.5, stagger: 0.12, ease: "back.out(2.4)" },
        0.85,
      );
      tl.fromTo(".wm-glow", { opacity: 0 }, { opacity: 0.95, duration: 0.35, stagger: 0.12, ease: "power2.out" }, 0.95);
      tl.to(
        ".wm-play",
        {
          keyframes: [
            { scale: 0.82, duration: 0.12, ease: "power2.in" },
            { scale: 1.16, x: 3, duration: 0.18, ease: "power2.out" },
            { scale: 1, x: 0, duration: 0.3, ease: "elastic.out(1, 0.5)" },
          ],
          stagger: 0.12,
        },
        1.45,
      );
      tl.to(".wm-glow", { opacity: 0.35, duration: 0.6, ease: "sine.inOut" }, 1.75);

      // 3. faixa de luz atravessando a escrita
      tl.fromTo(".wm-sheen", { x: -260 }, { x: 1100, duration: 1, ease: "power2.inOut" }, 1.25);

      // 4. saída: o logo cresce um pouco e some; as cortinas sobem
      tl.to(logoRef.current, { scale: 1.05, opacity: 0, duration: 0.5, ease: "power3.in" }, 2.45);
      tl.to(
        ".preloader-block",
        {
          y: "-100%",
          duration: 0.9,
          stagger: { amount: 0.35, from: "center" },
          ease: "power4.inOut",
          onComplete,
        },
        2.75,
      );
    }, containerRef);

    return () => ctx.revert();
  }, [blocks, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#101010] overflow-hidden select-none"
      role="status"
      aria-label="Carregando o site do Estúdio Akedah"
    >
      <div className="absolute inset-0 flex pointer-events-none">
        {blocks.map((i) => (
          <div key={i} className="preloader-block flex-1 bg-[#101010]" />
        ))}
      </div>

      <div ref={logoRef} className="relative z-10 flex flex-col items-center justify-center px-6">
        <svg
          viewBox={WORDMARK_VIEWBOX}
          className="w-[min(78vw,560px)] h-auto overflow-visible"
          aria-label="Akedah"
          role="img"
        >
          <defs>
            {/* as letras nascem de trás da linha de base */}
            <clipPath id="wm-baseline">
              <rect x="-20" y="-40" width="871" height="139" />
            </clipPath>
            {/* a faixa de luz só aparece por dentro das letras */}
            <mask id="wm-letters-mask">
              <rect x="0" y="0" width="831" height="99" fill="#000" />
              {WORDMARK_LETTERS.map((d, i) => (
                <path key={i} d={d} fill="#fff" fillRule="evenodd" />
              ))}
            </mask>
            <linearGradient id="wm-sheen-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFB27A" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFD9B8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFB27A" stopOpacity="0" />
            </linearGradient>
            <filter id="wm-glow-blur" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          <g clipPath="url(#wm-baseline)">
            {WORDMARK_LETTERS.map((d, i) => (
              <path key={i} className="wm-letter" d={d} fill="#fff" fillRule="evenodd" style={{ opacity: 0 }} />
            ))}
          </g>

          <g mask="url(#wm-letters-mask)">
            <rect className="wm-sheen" x="0" y="-20" width="190" height="140" fill="url(#wm-sheen-grad)" transform="skewX(-18)" />
          </g>

          {WORDMARK_PLAYS.map((d, i) => (
            <path key={`g${i}`} className="wm-glow" d={d} fill="#FF7A28" filter="url(#wm-glow-blur)" style={{ opacity: 0 }} />
          ))}
          {WORDMARK_PLAYS.map((d, i) => (
            <path key={`p${i}`} className="wm-play" d={d} fill="#C4550A" style={{ opacity: 0 }} />
          ))}
        </svg>

        <div className="mt-9 flex flex-col items-center gap-2">
          <span ref={progressPercentRef} className="font-mono text-[#C4550A] text-lg sm:text-xl font-bold tracking-widest">
            0%
          </span>
          <span className="font-mono text-white/30 text-[10px] sm:text-[11px] uppercase tracking-[0.4em]">
            Estúdio Akedah
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5 z-20 overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-[#C4550A] to-[#FF7A28] w-0 shadow-[0_0_12px_#FF7A28]"
        />
      </div>
    </div>
  );
};

export default Preloader;
