import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ParticleBackground from "@/components/ParticleBackground";
import founderPicture from "@/assets/daniel/daniel-hero-empreendedor.png";
import studioBannerImg from "@/assets/akedah-podcast-studio.jpg";
import { usePager, pagerGoTo } from "@/lib/pager";

// Marcos da Linha do Tempo Akedah
const timelineSteps = [
  {
    number: "01",
    title: "Fundação",
    description: "A Akedah surge com a missão de conectar estratégia comercial de alta performance com produção de conteúdo de impacto.",
  },
  {
    number: "02",
    title: "Metodologia Proprietária",
    description: "Criação de processos estruturados focados em diagnóstico, posicionamento claro e tração comercial previsível.",
  },
  {
    number: "03",
    title: "Estruturação do Estúdio",
    description: "Inauguração da infraestrutura própria em São Paulo com captação 4K, acústica broadcast e ilhas de edição integradas.",
  },
  {
    number: "04",
    title: "Expansão & Resultados",
    description: "Centenas de horas de gravação e mais de R$ 200k+ gerados para clientes em múltiplos segmentos de mercado.",
  },
  {
    number: "05",
    title: "Autonomia & Futuro",
    description: "Capacitação contínua e implementação de ecossistemas comerciais autônomos para empresas consolidadas.",
  },
];

/**
 * Linha do tempo na horizontal, no mesmo desenho do Método da home:
 * trilha com bolinhas em cima e um card por marco embaixo. O destaque passa
 * sozinho de marco em marco e para no que estiver sob o mouse.
 */
const HorizontalTimeline = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const focus = hovered ?? active;
  const last = timelineSteps.length - 1;

  useEffect(() => {
    if (hovered !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % timelineSteps.length), 2600);
    return () => window.clearInterval(timer);
  }, [hovered]);

  const hold = (i: number) => ({
    onMouseEnter: () => { setActive(i); setHovered(i); },
    onMouseLeave: () => setHovered(null),
    onFocus: () => { setActive(i); setHovered(i); },
    onBlur: () => setHovered(null),
  });

  return (
    <div className="relative">
      {/* Trilha (desktop): linha que acende até o marco em foco */}
      <div className="hidden lg:block relative mb-6">
        <div className="grid grid-cols-5 gap-5 mb-3">
          {timelineSteps.map((step, i) => (
            <div key={step.number} className="flex justify-center">
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.26em] transition-colors duration-300 ${
                  i === focus ? "text-[#FF9B54]" : i < focus ? "text-white/75" : "text-white/35"
                }`}
              >
                Marco {step.number}
              </span>
            </div>
          ))}
        </div>
        <div className="relative">
          <div className="absolute left-[10%] right-[10%] top-1/2 -translate-y-1/2 h-[2px] rounded-full bg-white/[0.09] overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C4550A]/70 via-[#C4550A] to-[#FF8A3D] shadow-[0_0_16px_rgba(196,85,10,0.85)]"
              initial={{ width: "0%" }}
              animate={{ width: `${(focus / last) * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="relative grid grid-cols-5 gap-5">
            {timelineSteps.map((step, i) => (
              <div key={step.number} className="flex justify-center">
                <span
                  aria-hidden="true"
                  className={`relative h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                    i === focus
                      ? "bg-[#C4550A] border-white scale-125 shadow-[0_0_18px_rgba(196,85,10,0.95)]"
                      : i < focus
                        ? "bg-[#C4550A] border-[#C4550A]"
                        : "bg-[#141414] border-white/25"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marcos: 5 colunas no desktop, lista com linha à esquerda no celular */}
      <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
        {timelineSteps.map((step, i) => {
          const on = i === focus;
          return (
            <li
              key={step.number}
              tabIndex={0}
              {...hold(i)}
              className={`relative overflow-hidden rounded-[22px] border p-6 lg:p-5 xl:p-6 text-left outline-none transition-all duration-500 focus-visible:ring-2 focus-visible:ring-[#FF8A3D] ${
                on
                  ? "bg-gradient-to-b from-[#1D1511] via-[#151312] to-[#111111] border-[#C4550A]/80 shadow-[0_24px_60px_rgba(196,85,10,0.25)] lg:-translate-y-1.5"
                  : "bg-[#131313]/95 border-white/[0.1]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#C4550A] via-[#FF8A3D] to-[#C4550A] transition-transform duration-500 ${
                  on ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none select-none absolute -right-1 -bottom-5 font-display text-[92px] font-[900] leading-none transition-colors duration-500 ${
                  on ? "text-[#C4550A]/[0.16]" : "text-white/[0.03]"
                }`}
              >
                {step.number}
              </span>
              <span className={`lg:hidden block text-[11px] font-bold uppercase tracking-[0.26em] mb-3 ${on ? "text-[#FF9B54]" : "text-white/45"}`}>
                Marco {step.number}
              </span>
              <h3 className="relative font-display text-[21px] xl:text-[23px] font-[800] text-white leading-[1.05] tracking-[-0.02em] mb-3">
                {step.title}
              </h3>
              <p className="relative text-white/60 text-[14.5px] xl:text-[15px] leading-relaxed font-light">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

const About = () => {
  const { hash } = useLocation();
  // Trava de rolagem: cada giro do mouse leva à seção seguinte ou à anterior (desktop)
  const mainRef = useRef<HTMLElement>(null);
  usePager(mainRef, { sections: ":scope > section", htmlClass: "ak-pages" });

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (!el) return;
      if (pagerGoTo(el)) return;
      const lenis = (window as any).lenis;
      if (lenis?.scrollTo) {
        lenis.scrollTo(el, { offset: -96, immediate: false });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const t1 = window.setTimeout(scrollToTarget, 80);
    const t2 = window.setTimeout(scrollToTarget, 320);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hash]);

  return (
    <div className="min-h-screen bg-[#101010] text-white relative">
      <ParticleBackground />
      <SEO 
        title="Nossa História | Akedah"
        description="Conheça a história da Akedah, a estrutura do estúdio, a linha do tempo e a trajetória do fundador Daniel Silva."
      />
      <Navbar forceBlack={true} />
      <div className="relative z-10">
      
      <main ref={mainRef} data-pages>
        {/* 1. Hero Section (Centralizado com 3 Pilares) */}
        <section className="relative min-h-[92vh] md:min-h-[calc(100vh-80px)] w-full flex items-center justify-center overflow-hidden bg-transparent pt-28 pb-20">
          {/* Background Image com Gradiente */}
          <div className="absolute inset-0 z-0">
            <img
              src={studioBannerImg}
              alt="Estúdio Akedah - Nossa História"
              className="w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-[#101010]/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/85 via-transparent to-[#101010]" />
          </div>

          {/* Conteúdo Centralizado */}
          <div className="container-editorial relative z-20 w-full flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl flex flex-col items-center"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#C4550A]" />
                <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] uppercase tracking-[0.4em] font-bold">
                  Estúdio Akedah
                </span>
                <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#C4550A]" />
              </div>

              <h1 className="font-display text-[52px] sm:text-[72px] md:text-[88px] lg:text-[96px] font-[900] leading-[0.9] tracking-[-0.045em] mb-6">
                Nossa <span className="text-[#C4550A] italic font-normal">história</span>
              </h1>

              <p className="text-white/75 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl text-balance">
                A Akedah não nasceu de um plano de negócios de prateleira. Nasceu do campo de batalha comercial, resolvendo problemas reais de empresas que faturavam muito, mas cresciam pouco.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2. Descrição da Estrutura do Estúdio (Abaixo do Card) */}
        <section className="container-editorial py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-8 text-center"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
                Infraestrutura &amp; Tecnologia
              </span>
            </div>
            
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
              Estrutura do Estúdio
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white/70 text-base md:text-lg leading-relaxed text-center">
              <p>
                O Estúdio Akedah foi planejado e construído para oferecer uma experiência audiovisual completa, com isolamento acústico profissional, climatização silenciosa e ambientação acolhedora para você e seus convidados.
              </p>
              <p>
                Dispomos de setup multicâmera com gravação em 4K HDR, captação de áudio cristalina com microfones broadcast Shure, iluminação cinematográfica ajustável e ilhas de edição integradas para entrega ágil de episódios e cortes dinâmicos.
              </p>
            </div>

            {/* Destaques da Estrutura */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-center">
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-[10px]">
                <p className="text-[#C4550A] font-bold text-lg mb-1">4K HDR</p>
                <p className="text-white/40 text-[11px] uppercase tracking-wider font-semibold">Captação Multicâmera</p>
              </div>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-[10px]">
                <p className="text-[#C4550A] font-bold text-lg mb-1">Shure SM7B</p>
                <p className="text-white/40 text-[11px] uppercase tracking-wider font-semibold">Áudio Broadcast</p>
              </div>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-[10px]">
                <p className="text-[#C4550A] font-bold text-lg mb-1">Fibra Óptica</p>
                <p className="text-white/40 text-[11px] uppercase tracking-wider font-semibold">Streaming Redundante</p>
              </div>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-[10px]">
                <p className="text-[#C4550A] font-bold text-lg mb-1">Privativo</p>
                <p className="text-white/40 text-[11px] uppercase tracking-wider font-semibold">Espaço Exclusivo</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. Significado de Akedah */}
        <section className="py-20 border-t border-white/[0.05]">
          <div className="container-editorial">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">O que significa <span className="text-[#C4550A]">Akedah</span>?</h2>
              <p className="text-white/60 text-xl leading-relaxed italic">
                "Akedah é um termo de origem hebraica que remete a entrega e compromisso absoluto. Para nós, representa o nível de dedicação que colocamos em cada estratégia comercial: não aceitamos nada menos que o resultado excepcional."
              </p>
            </div>
          </div>
        </section>

        {/* 4. Nossa Linha do Tempo, na horizontal como o Método da home */}
        <section id="linha-do-tempo" className="relative py-20 bg-transparent border-t border-white/[0.05] overflow-hidden">
          <div className="container-editorial relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center mb-10 lg:mb-12"
            >
              <span className="inline-block text-[#C4550A] text-[12px] font-bold uppercase tracking-[0.5em] mb-5">
                Nossa Linha do Tempo
              </span>
              <h2 className="font-display text-[42px] md:text-[64px] xl:text-[72px] font-[900] text-white leading-[0.9] tracking-extratighter mb-5">
                Da visão inicial <br className="xl:hidden" /> à <span className="text-[#C4550A] italic font-normal">consolidação.</span>
              </h2>
              <p className="text-white/50 text-[16px] md:text-[18px] max-w-2xl mx-auto leading-relaxed">
                A trajetória da Akedah construída através de resultados concretos, tecnologia e dedicação comercial.
              </p>
            </motion.div>

            <HorizontalTimeline />
          </div>
        </section>

        {/* 5. A Trajetória do Daniel Silva */}
        <section id="diretor" className="py-20 border-t border-white/[0.05] scroll-mt-28">
          <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] border border-white/10 overflow-hidden rounded-[12px]"
            >
              <img 
                src={founderPicture} 
                alt="Daniel Silva - Fundador da Akedah" 
                className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-[1.02]"
              />
            </motion.div>
          </div>
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              A trajetória do <span className="text-[#C4550A]">Daniel Silva</span>
            </h2>
            <div className="space-y-6 text-white/70 leading-relaxed text-lg">
              <p>
                Com mais de 5 anos de experiência direta no comercial de empresas de diversos setores, Daniel Silva percebeu um padrão: o marketing trazia leads, mas o comercial não sabia o que fazer com eles. Ou pior, o marketing trazia as pessoas erradas.
              </p>
              <p>
                Foi vivenciando essa desconexão que ele desenvolveu uma metodologia que coloca a estratégia comercial no centro. Se a venda não acontece, o marketing é apenas custo.
              </p>
              <p>
                Hoje, a Akedah é a materialização dessa visão. Um estúdio em São Paulo que une inteligência estratégica, produção de conteúdo de alto nível e automação comercial para garantir que cada centavo investido se transforme em crescimento previsível.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <p className="text-[#C4550A] font-bold text-4xl mb-1">5+</p>
                <p className="text-white/40 text-[11px] uppercase tracking-widest font-bold">Anos de Experiência</p>
              </div>
              <div>
                <p className="text-[#C4550A] font-bold text-4xl mb-1">200k+</p>
                <p className="text-white/40 text-[11px] uppercase tracking-widest font-bold">Faturamento dos Clientes</p>
              </div>
            </div>
          </div>
          </div>
        </section>

      </main>
      </div>

      <Footer />
    </div>
  );
};

export default About;
