import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Crown,
  GraduationCap,
  Headphones,
  Rocket,
  Search,
  type LucideIcon,
} from "lucide-react";

interface StepSolution {
  label: string;
  to: string;
}

interface MethodStep {
  number: string;
  title: string;
  icon: LucideIcon;
  description: string;
  objective: string;
  solutions: StepSolution[];
}

const steps: MethodStep[] = [
  {
    number: "01",
    title: "Diagnóstico",
    icon: Search,
    description:
      "Entendemos a situação comercial e financeira do negócio, identificando gargalos que impedem o crescimento e a conversão de resultados.",
    objective: "Identificar o que está impedindo o negócio de avançar.",
    solutions: [
      { label: "Consultorias", to: "/servicos/consultorias" },
    ],
  },
  {
    number: "02",
    title: "Posicionamento",
    icon: Compass,
    description:
      "Definimos identidade, valores, diferenciais e comunicação para construir uma presença de mercado consistente.",
    objective: "Construir uma marca que seja reconhecida e valorizada.",
    solutions: [
      { label: "Identidade Visual", to: "/servicos/identidade-visual" },
      { label: "Personal Branding", to: "/servicos/personal-branding" },
      { label: "Manual de logo marca", to: "/servicos/manual-logo-marca" },
      { label: "Apresentações Comerciais", to: "/servicos/apresentacoes-comerciais" },
      { label: "Desenvolvimento de sistemas e sites", to: "/servicos/sistemas-e-sites" },
    ],
  },
  {
    number: "03",
    title: "Execução",
    icon: Rocket,
    description:
      "Transformamos a estratégia em ações práticas, alinhadas aos objetivos comerciais, priorizando produção, comunicação e implementação das soluções.",
    objective: "Colocar a estratégia em movimento para gerar resultados.",
    solutions: [
      { label: "Plano Start", to: "/contato" },
      { label: "Plano Play", to: "/contato" },
      { label: "Plano Pro", to: "/contato" },
    ],
  },
  {
    number: "04",
    title: "Autonomia",
    icon: Crown,
    description:
      "Preparamos o cliente para desenvolver processos próprios, estruturar sua equipe e conquistar independência operacional.",
    objective: "Desenvolver capacidade interna para continuar crescendo.",
    solutions: [
      { label: "Treinamentos", to: "/servicos/treinamentos" },
    ],
  },
];

interface AdditionalService {
  title: string;
  tag: string;
  description: string;
  to: string;
  icon: LucideIcon;
}

const additionalServices: AdditionalService[] = [
  {
    title: "Locação de Infraestrutura",
    tag: "Estúdio",
    description: "Estúdio 4K, acústica broadcast, iluminação cinematográfica e suporte técnico.",
    to: "/servicos/locacao-infraestrutura",
    icon: Building2,
  },
  {
    title: "Curso de Sonoplastia",
    tag: "Educação",
    description: "Formação prática em áudio, edição e mixagem para podcasts e vídeos.",
    to: "/servicos/curso-sonoplastia",
    icon: Headphones,
  },
  {
    title: "Produção de Cursos",
    tag: "Audiovisual",
    description: "Roteiro, direção, gravação, edição e entrega em plataforma pronta.",
    to: "/servicos/cursos-e-treinamentos",
    icon: GraduationCap,
  },
];

const ProcessSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Onda de destaque automática percorrendo as 4 etapas em ordem (pausa no hover)
  useEffect(() => {
    if (hoveredIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [hoveredIndex]);

  const currentFocus = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <section
      id="processo"
      className="relative py-20 md:py-24 lg:py-16 xl:py-20 bg-transparent border-t border-white/[0.05] overflow-hidden"
    >
      {/* Palavra monumental de fundo */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-6 md:-left-10 top-[6%] font-display font-[900] text-white/[0.018] leading-none tracking-extratight pointer-events-none select-none whitespace-nowrap"
        style={{ fontSize: "clamp(80px, 15vw, 240px)" }}
      >
        método akedah
      </motion.span>

      {/* Grid sutil */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-10 lg:mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
            <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
              Método Akedah
            </span>
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
          </div>

          <h2 className="font-display text-[42px] sm:text-[60px] md:text-[70px] xl:text-[74px] font-[900] text-white leading-[0.9] tracking-extratighter mb-5">
            Do diagnóstico <br className="xl:hidden" /> à{" "}
            <span className="text-[#C4550A] italic font-normal">autonomia.</span>
          </h2>

          <p className="text-white/55 text-[15px] sm:text-[17px] md:text-[18px] max-w-3xl mx-auto leading-relaxed">
            Quatro etapas, aplicadas em ordem, para transformar marketing{" "}
            <br className="hidden md:inline" />
            em execução de um plano comercial maior.
          </p>

          <p className="mt-3 text-[11px] sm:text-[12px] uppercase tracking-[0.26em] text-[#C4550A]/80 font-semibold">
            <span className="hidden lg:inline">Passe o mouse sobre cada etapa para explorar as soluções relacionadas</span>
            <span className="lg:hidden">Toque em cada etapa para ver as soluções relacionadas</span>
          </p>
        </motion.div>

        {/* Trilha de linha do tempo no topo (desktop) alinhada pixel a pixel com o centro dos 4 cards */}
        <div className="hidden lg:block relative mb-6">
          {/* Rótulos ETAPA 01..04 acima das bolinhas, usando exatamente o mesmo grid dos cards */}
          <div className="grid grid-cols-4 gap-5 lg:gap-6 mb-3.5">
            {steps.map((step, idx) => {
              const reached = idx <= currentFocus;
              const isCurrent = idx === currentFocus;
              return (
                <div key={step.number} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setHoveredIndex((prev) => (prev === idx ? null : idx));
                    }}
                    onMouseEnter={() => {
                      setActiveIndex(idx);
                      setHoveredIndex(idx);
                    }}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "text-[#FF9B54] font-extrabold scale-105"
                        : reached
                          ? "text-white/75 font-bold"
                          : "text-white/35 font-bold hover:text-white/70"
                    }`}
                  >
                    <span>Etapa {step.number}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Linha horizontal conectando exatamente do centro da coluna 1 (12.5%) ao centro da coluna 4 (87.5%) */}
          <div className="relative">
            <div className="absolute left-[12.5%] right-[12.5%] top-1/2 -translate-y-1/2 h-[2px] bg-white/[0.09] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C4550A]/70 via-[#C4550A] to-[#FF8A3D] shadow-[0_0_16px_rgba(196,85,10,0.85)]"
                initial={{ width: "0%" }}
                animate={{ width: `${(currentFocus / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Bolinhas usando exatamente o mesmo grid dos 4 cards */}
            <div className="relative grid grid-cols-4 gap-5 lg:gap-6">
              {steps.map((step, idx) => {
                const reached = idx <= currentFocus;
                const isCurrent = idx === currentFocus;
                return (
                  <div key={step.number} className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setHoveredIndex((prev) => (prev === idx ? null : idx));
                      }}
                      onMouseEnter={() => {
                        setActiveIndex(idx);
                        setHoveredIndex(idx);
                      }}
                      onMouseLeave={() => setHoveredIndex(null)}
                      aria-label={`Etapa ${step.number}: ${step.title}`}
                      className={`relative h-4 w-4 rounded-full border-2 transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? "bg-[#C4550A] border-white scale-125 shadow-[0_0_18px_rgba(196,85,10,0.95)]"
                          : reached
                            ? "bg-[#C4550A] border-[#C4550A]"
                            : "bg-[#141414] border-white/25 hover:border-[#C4550A]"
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute -inset-2 rounded-full bg-[#C4550A]/35 animate-ping" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Cards do mesmo tamanho lado a lado com efeito 3D Flip ao passar o mouse */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {steps.map((step, idx) => {
            const isActive = idx === currentFocus;
            const isHovered = idx === hoveredIndex;
            const isLast = idx === steps.length - 1;
            const StepIcon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 56, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => {
                  setActiveIndex(idx);
                  setHoveredIndex(idx);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  setActiveIndex(idx);
                  setHoveredIndex((prev) => (prev === idx ? null : idx));
                }}
                // No celular cada card tem a altura do próprio verso (a lista de soluções); no desktop, todos iguais
                style={{ perspective: "1400px", ["--back-h" as string]: `${150 + step.solutions.length * 44}px` }}
                className="relative h-full min-h-[max(var(--back-h),270px)] lg:min-h-[360px] cursor-pointer"
              >
                <motion.div
                  animate={{
                    rotateY: isHovered ? 180 : 0,
                    y: isActive ? -10 : 0,
                    scale: isActive ? 1.02 : 1,
                  }}
                  transition={{
                    rotateY: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                    y: { type: "spring", stiffness: 280, damping: 22 },
                    scale: { type: "spring", stiffness: 280, damping: 22 },
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative w-full h-full"
                >
                  {/* ==================== FRENTE DA CARTA (ESTILO 4: CÁPSULA MODERNA) ==================== */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className={`absolute inset-0 rounded-[28px] p-6 flex flex-col justify-between overflow-hidden border transition-colors duration-500 ${
                      isHovered ? "pointer-events-none" : "pointer-events-auto"
                    } ${
                      isActive
                        ? "bg-gradient-to-b from-[#1D1511] via-[#151312] to-[#111111] border-[#C4550A]/80 shadow-[0_24px_60px_rgba(196,85,10,0.28)]"
                        : "bg-[#131313]/95 border-white/[0.1] shadow-[0_14px_35px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    {/* Barra superior luminosa animada */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#C4550A] via-[#FF8A3D] to-[#C4550A]"
                    />

                    {/* Brilho de varredura (shimmer) quando a etapa acende */}
                    {isActive && !isHovered && (
                      <motion.span
                        key={`sheen-${step.number}-${activeIndex}`}
                        aria-hidden="true"
                        initial={{ x: "-120%", opacity: 0 }}
                        animate={{ x: "220%", opacity: [0, 0.45, 0] }}
                        transition={{ duration: 1.15, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#C4550A]/25 to-transparent"
                      />
                    )}

                    {/* Número gigante em marca d'água no fundo */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -right-2 -bottom-4 font-display text-[96px] font-[900] leading-none transition-all duration-500 ${
                        isActive ? "text-[#C4550A]/[0.12] scale-105" : "text-white/[0.025]"
                      }`}
                    >
                      {step.number}
                    </span>

                    {/* Cápsula superior com ícone e título (Etapa aparece aqui apenas no mobile) */}
                    <div className="relative z-10 flex flex-col items-center gap-2.5">
                      <span
                        className={`lg:hidden inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.26em] transition-colors duration-300 ${
                          isActive ? "text-[#FF9B54]" : "text-white/45"
                        }`}
                      >
                        <span>Etapa {step.number}</span>
                        {!isLast ? (
                          <ArrowRight className="h-3 w-3" />
                        ) : (
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        )}
                      </span>

                      <div
                        className={`inline-flex items-center gap-2.5 max-w-full rounded-full border pl-1.5 pr-3.5 py-1.5 transition-all duration-300 ${
                          isActive
                            ? "bg-[#C4550A]/15 border-[#C4550A]/50 shadow-[0_6px_20px_rgba(196,85,10,0.22)]"
                            : "bg-white/[0.05] border-white/[0.1]"
                        }`}
                      >
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isActive
                              ? "bg-[#C4550A] text-white shadow-[0_4px_14px_rgba(196,85,10,0.55)]"
                              : "bg-[#C4550A]/20 text-[#FF8A3D]"
                          }`}
                        >
                          <StepIcon className="h-4 w-4" strokeWidth={2.2} />
                        </span>
                        <h3 className="font-display text-[14px] xl:text-[15px] font-[800] leading-tight tracking-[-0.01em] text-white truncate">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Descrição em destaque alinhada no mesmo eixo horizontal em todos os cards */}
                    <div className="relative z-10 flex-1 flex flex-col justify-start items-center text-center pt-7 px-1.5">
                      <span
                        aria-hidden="true"
                        className={`w-10 h-[2px] rounded-full mb-5 transition-colors duration-500 ${
                          isActive ? "bg-[#C4550A]" : "bg-white/20"
                        }`}
                      />
                      <p
                        className={`font-display text-[15.5px] xl:text-[17px] leading-[1.52] tracking-[-0.015em] font-medium text-balance transition-colors duration-300 ${
                          isActive ? "text-white" : "text-white/85"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* ==================== VERSO DA CARTA (ESTILO 4: CÁPSULA MODERNA) ==================== */}
                  <div
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className={`absolute inset-0 rounded-[28px] p-5 flex flex-col justify-between overflow-hidden border border-[#FF8A3D]/60 bg-gradient-to-b from-[#22150F] via-[#160F0B] to-[#100B09] shadow-[0_26px_65px_rgba(196,85,10,0.32)] ${
                      isHovered ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    {/* Cápsula superior do verso */}
                    <div className="relative z-10 flex justify-center">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#C4550A]/20 border border-[#C4550A]/45 px-3.5 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A3D]" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF9B54]">
                          Soluções · {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Lista de soluções fixada no topo — todos os botões com a MESMA altura fixa */}
                    <div className="relative z-10 mt-3 flex-1 flex flex-col justify-start gap-1.5">
                      {step.solutions.map((sol) => (
                        <Link
                          key={sol.label}
                          to={sol.to}
                          onClick={(e) => e.stopPropagation()}
                          className="group/sol h-[38px] shrink-0 flex items-center justify-between gap-2 rounded-full bg-white/[0.06] hover:bg-[#C4550A] border border-white/[0.12] hover:border-[#FF9B54] px-3.5 transition-all duration-200 hover:shadow-[0_6px_18px_rgba(196,85,10,0.4)]"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8A3D] group-hover/sol:bg-white transition-colors" />
                            <span className="text-[11.5px] font-medium leading-[1.15] text-white/95 group-hover/sol:text-white line-clamp-2">
                              {sol.label}
                            </span>
                          </span>
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.08] group-hover/sol:bg-white/25 text-[#FF9B54] group-hover/sol:text-white transition-all duration-200">
                            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/sol:translate-x-0.5 group-hover/sol:-translate-y-0.5" />
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* Objetivo fixado no rodapé */}
                    <div className="relative z-10 mt-3 rounded-[18px] border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-center">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.26em] text-[#FF9B54] mb-0.5">
                        Objetivo
                      </span>
                      <p className="text-[11.5px] leading-snug text-white/85 font-light">
                        {step.objective}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Serviços Adicionais / Sob Demanda (Mini Cards Horizontais) */}
        {/* <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 md:mt-20"
        >
          <div className="flex items-center gap-4 mb-7">
            <span className="h-[1px] flex-1 bg-white/[0.08]" />
            <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.32em] text-[#FF8A3D] text-center">
              Também disponíveis sob demanda
            </span>
            <span className="h-[1px] flex-1 bg-white/[0.08]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
            {additionalServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <Link
                    to={service.to}
                    className="group h-full flex items-center justify-between gap-4 rounded-[22px] border border-white/[0.09] bg-[#141414]/90 hover:bg-gradient-to-r hover:from-[#1D140F] hover:to-[#141414] hover:border-[#C4550A]/75 px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(196,85,10,0.18)]"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C4550A]/15 border border-[#C4550A]/30 text-[#FF8A3D] group-hover:bg-[#C4550A] group-hover:text-white group-hover:border-[#C4550A] transition-all duration-300">
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-display text-[16px] sm:text-[17px] font-[800] text-white leading-tight tracking-[-0.01em]">
                            {service.title}
                          </h3>
                          <span className="rounded-full bg-[#C4550A]/15 border border-[#C4550A]/30 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FF9B54]">
                            {service.tag}
                          </span>
                        </div>
                        <p className="text-[13px] sm:text-[13.5px] text-white/55 group-hover:text-white/75 leading-snug font-light transition-colors duration-300">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.05] border border-white/[0.08] text-[#FF8A3D] group-hover:bg-[#C4550A] group-hover:border-[#C4550A] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default ProcessSection;
