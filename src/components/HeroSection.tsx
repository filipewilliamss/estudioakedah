import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_NUMBER = "551124360787";

const titles = [
  {
    eyebrow: "Bem-vindo ao Estúdio Akedah",
    main: "Acreditar é a chave",
    highlight: "Para o Sucesso.",
    subtitle: "Conduzimos negócios do diagnóstico à autonomia comercial com método, clareza e rigor estratégico.",
    primaryCta: "Fale com especialista",
    whatsappMessage: "Olá! Vim pelo site do Estúdio Akedah e gostaria de falar com um especialista sobre a estratégia comercial da minha empresa.",
    cta: { label: "Conheça o Estúdio Akedah", to: "/sobre" }
  },
  {
    eyebrow: "Onde a operação trava",
    main: "Você sabe onde",
    highlight: "Trava o seu faturamento?",
    subtitle: "Quando marketing e comercial atuam sem alinhamento, oportunidades reais escapam todos os dias.",
    primaryCta: "Solicite seu diagnóstico",
    whatsappMessage: "Olá! Vim pelo site do Estúdio Akedah e quero solicitar um diagnóstico para identificar onde meu faturamento está travando.",
    cta: { label: "Descubra nosso método", href: "#processo" }
  },
  {
    eyebrow: "Método & Soluções Akedah",
    main: "Estratégia que conecta",
    highlight: "Marketing e Vendas.",
    subtitle: "Integramos marca, aquisição e vendas em um sistema sólido para gerar receita com consistência.",
    primaryCta: "Agende sua reunião",
    whatsappMessage: "Olá! Vim pelo site do Estúdio Akedah e gostaria de agendar uma reunião para conectar melhor meu marketing e minhas vendas.",
    cta: { label: "Veja nossas soluções", href: "#portfolio" }
  }
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeInOut" as const },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -100 : 100,
    opacity: 0,
    transition: { duration: 0.8, ease: "easeInOut" as const },
  }),
};

const buttonsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.22,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const buttonItemVariants = {
  hidden: (direction: number) => ({ x: direction >= 0 ? 100 : -100, opacity: 0 }),
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -100 : 100,
    opacity: 0,
    transition: { duration: 0.6, ease: "easeInOut" as const },
  }),
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % titles.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + titles.length) % titles.length);
  };

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % titles.length);
    }, 10000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full bg-transparent overflow-hidden flex items-center"
    >
      {/* Radial Gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(196,85,10,0.05)_0%,transparent_50%)] pointer-events-none" />

      {/* Option 3: Floating left/right arrows (desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Card anterior"
        className="hidden md:flex fixed md:absolute left-5 lg:left-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full items-center justify-center bg-white/[0.04] hover:bg-[#C4550A]/20 border border-white/15 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Próximo card"
        className="hidden md:flex fixed md:absolute right-5 lg:right-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full items-center justify-center bg-white/[0.04] hover:bg-[#C4550A]/20 border border-white/15 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="relative z-20 max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-20 w-full flex flex-col items-center pt-20 lg:pt-14 pb-16 md:pb-24 lg:pb-0">
        <div className="w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="-mt-3 mb-9 md:mb-11 flex items-center justify-center min-h-[24px]"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em] text-center"
              >
                {titles[currentIndex].eyebrow}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative w-full overflow-x-clip flex flex-col items-center justify-start min-h-[225px] sm:min-h-[260px] md:min-h-[305px] lg:min-h-[330px] py-1"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex flex-col items-center"
              >
                <h1
                  className="text-white font-[900] leading-[1.08] text-center tracking-[-0.04em] font-display flex flex-col items-center justify-center min-h-[2.2em]"
                  style={{ fontSize: 'clamp(26px, 6vw, 92px)' }}
                >
                  <span className="block sm:whitespace-nowrap">{titles[currentIndex].main}</span>
                  <span className="block sm:whitespace-nowrap text-[#C4550A] italic font-normal">{titles[currentIndex].highlight}</span>
                </h1>

                <p className="mt-9 md:mt-11 text-white/60 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[21px] max-w-2xl md:max-w-3xl min-h-[3.5rem] md:min-h-[4rem] text-center font-normal leading-[1.55] font-display tracking-tight text-balance">
                  {titles[currentIndex].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="mt-10 md:mt-12 w-full overflow-x-clip flex justify-center min-h-[140px] sm:min-h-[60px] py-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={buttonsContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col sm:flex-row gap-6 md:gap-7 items-center justify-center"
              >
                <motion.div custom={direction} variants={buttonItemVariants}>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(titles[currentIndex].whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-primary py-4 px-9 sm:px-11 text-[11.5px] md:text-[12px] min-w-[290px] sm:min-w-[310px]"
                  >
                    <span>{titles[currentIndex].primaryCta}</span>
                    <svg className="btn-hero-arrow w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </a>
                </motion.div>
                <motion.div custom={direction} variants={buttonItemVariants}>
                  {titles[currentIndex].cta.to ? (
                    <Link
                      to={titles[currentIndex].cta.to}
                      className="btn-hero-secondary py-4 px-9 sm:px-11 text-[11.5px] md:text-[12px] min-w-[290px] sm:min-w-[310px]"
                    >
                      <span>{titles[currentIndex].cta.label}</span>
                      <svg className="btn-hero-arrow w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  ) : (
                    <a
                      href={titles[currentIndex].cta.href}
                      className="btn-hero-secondary py-4 px-9 sm:px-11 text-[11.5px] md:text-[12px] min-w-[290px] sm:min-w-[310px]"
                    >
                      <span>{titles[currentIndex].cta.label}</span>
                      <svg className="btn-hero-arrow w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </a>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Option 3: Centered pagination dots (+ mobile prev/next arrows) */}
          <div className="mt-10 md:mt-12 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Card anterior"
              className="flex md:hidden w-8 h-8 rounded-full items-center justify-center bg-white/[0.04] border border-white/15 text-white/70 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Selecionar card">
              {titles.map((item, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={item.eyebrow}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir para card ${idx + 1}: ${item.eyebrow}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-[#C4550A]"
                        : "w-2 bg-white/25 hover:bg-white/55"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo card"
              className="flex md:hidden w-8 h-8 rounded-full items-center justify-center bg-white/[0.04] border border-white/15 text-white/70 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;