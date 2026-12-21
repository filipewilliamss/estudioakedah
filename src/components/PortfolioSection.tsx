import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  Headphones,
  Palette,
  Presentation,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";
import imgConsultorias from "@/assets/services-thumb/consultorias.webp";
import imgIdentidadeVisual from "@/assets/services-thumb/identidade-visual.webp";
import imgPersonalBranding from "@/assets/services-thumb/personal-branding.webp";
import imgManualMarca from "@/assets/services-thumb/manual-logo-marca.webp";
import imgApresentacoes from "@/assets/services-thumb/apresentacoes-comerciais.webp";
import imgSistemasSites from "@/assets/services-thumb/sistemas-e-sites.webp";
import imgSocialMedia from "@/assets/services-thumb/social-media.webp";
import imgVideosEmLote from "@/assets/services-thumb/videos-em-lote.webp";
import imgTrafegoPago from "@/assets/services-thumb/trafego-pago.webp";
import imgProducaoCursos from "@/assets/services-thumb/cursos-e-treinamentos.webp";
import imgTreinamentos from "@/assets/services-thumb/treinamentos.webp";
import imgInfraestrutura from "@/assets/services-thumb/locacao-infraestrutura.webp";
import imgSonoplastia from "@/assets/services-thumb/curso-sonoplastia.webp";

interface CarouselServiceItem {
  id: string;
  number: string;
  name: string;
  eyebrow: string;
  tagline: string;
  highlights: string[];
  to: string;
  icon: LucideIcon;
  image?: string;
}

const bySlug = (slug: string) => services.find((s) => s.slug === slug);

const allCarouselServices: CarouselServiceItem[] = [
  {
    id: "consultorias",
    number: "01",
    name: "Consultorias",
    eyebrow: "Diagnóstico & Estratégia",
    tagline: bySlug("consultorias")?.tagline ?? "Estratégia comercial e de marketing para destravar o crescimento.",
    highlights: bySlug("consultorias")?.highlights.slice(0, 3) ?? ["Auditoria 360", "Funil de vendas", "Setup de KPIs"],
    to: "/servicos/consultorias",
    icon: Compass,
    image: imgConsultorias,
  },
  {
    id: "identidade-visual",
    number: "02",
    name: "Identidade Visual",
    eyebrow: "Posicionamento de Marca",
    tagline: "Construção visual autoral para diferenciar sua marca e elevar a percepção de valor.",
    highlights: ["Sistema visual completo", "Direção de arte", "Aplicações reais"],
    to: "/servicos/identidade-visual",
    icon: Palette,
    image: imgIdentidadeVisual,
  },
  {
    id: "personal-branding",
    number: "03",
    name: "Personal Branding",
    eyebrow: "Autoridade Pessoal",
    tagline: "Posicionamento estratégico para líderes e fundadores se tornarem referência no setor.",
    highlights: ["Narrativa executiva", "Presença digital", "Posicionamento de autoridade"],
    to: "/servicos/personal-branding",
    icon: Sparkles,
    image: imgPersonalBranding,
  },
  {
    id: "manual-logo-marca",
    number: "04",
    name: "Manual de Logo Marca",
    eyebrow: "Diretrizes de Marca",
    tagline: "Documentação completa de uso, tipografia, paleta e aplicações para consistência visual.",
    highlights: ["Versões e grid", "Paleta & tipografia", "Guia de aplicações"],
    to: "/servicos/manual-logo-marca",
    icon: BookOpen,
    image: imgManualMarca,
  },
  {
    id: "apresentacoes-comerciais",
    number: "05",
    name: "Apresentações Comerciais",
    eyebrow: "Conversão B2B",
    tagline: "Decks e propostas visuais persuasivas para aumentar sua taxa de fechamento em reuniões.",
    highlights: ["Storytelling comercial", "Design executivo", "Foco em fechamento"],
    to: "/servicos/apresentacoes-comerciais",
    icon: Presentation,
    image: imgApresentacoes,
  },
  {
    id: "sistemas-e-sites",
    number: "06",
    name: "Sistemas e Sites",
    eyebrow: "Desenvolvimento Digital",
    tagline: "Sites institucionais, landing pages e sistemas sob medida focados em performance e conversão.",
    highlights: ["UX Editorial", "Alta velocidade", "Foco em conversão"],
    to: "/servicos/sistemas-e-sites",
    icon: Code2,
    image: imgSistemasSites,
  },
  {
    id: "social-media",
    number: "07",
    name: "Gestão de Redes Sociais",
    eyebrow: bySlug("social-media")?.eyebrow ?? "Social Media Comercial",
    tagline: bySlug("social-media")?.tagline ?? "Conteúdo com intenção comercial para gerar leads e conversas qualificadas.",
    highlights: bySlug("social-media")?.highlights.slice(0, 3) ?? ["Calendário editorial", "Artes & copy", "Relatório de leads"],
    to: "/servicos/social-media",
    icon: Share2,
    image: imgSocialMedia,
  },
  {
    id: "videos-em-lote",
    number: "08",
    name: "Sessão de Vídeos",
    eyebrow: bySlug("videos-em-lote")?.eyebrow ?? "Vídeos em Lote",
    tagline: bySlug("videos-em-lote")?.tagline ?? "Pauta, gravação e edição para transformar uma sessão mensal em presença constante.",
    highlights: bySlug("videos-em-lote")?.highlights.slice(0, 3) ?? ["Pauta estratégica", "Set profissional", "Edição completa"],
    to: "/servicos/videos-em-lote",
    icon: Video,
    image: imgVideosEmLote,
  },
  {
    id: "trafego-pago",
    number: "09",
    name: "Gestão de Tráfego Pago",
    eyebrow: bySlug("trafego-pago")?.eyebrow ?? "Meta Ads + Google Ads",
    tagline: bySlug("trafego-pago")?.tagline ?? "Campanhas para ampliar uma operação que já sabe vender e precisa de mais demanda.",
    highlights: bySlug("trafego-pago")?.highlights.slice(0, 3) ?? ["Meta & Google Ads", "Criativos de performance", "Otimização semanal"],
    to: "/servicos/trafego-pago",
    icon: TrendingUp,
    image: imgTrafegoPago,
  },
  {
    id: "cursos-e-treinamentos",
    number: "10",
    name: "Produção de Cursos",
    eyebrow: "Infoprodutos & Aulas",
    tagline: bySlug("cursos-e-treinamentos")?.tagline ?? "Estrutura completa de roteiro, gravação e edição para transformar conhecimento em produto.",
    highlights: bySlug("cursos-e-treinamentos")?.highlights.slice(0, 3) ?? ["Roteiro completo", "Gravação & edição", "Plataforma pronta"],
    to: "/servicos/cursos-e-treinamentos",
    icon: GraduationCap,
    image: imgProducaoCursos,
  },
  {
    id: "treinamentos",
    number: "11",
    name: "Treinamentos",
    eyebrow: "Autonomia Comercial",
    tagline: "Capacitação prática para estruturar equipe, processos internos e independência operacional.",
    highlights: ["Playbook comercial", "Treinamento de equipe", "Autonomia real"],
    to: "/servicos/treinamentos",
    icon: Users,
    image: imgTreinamentos,
  },
  {
    id: "locacao-infraestrutura",
    number: "12",
    name: "Locação de Infraestrutura",
    eyebrow: bySlug("locacao-infraestrutura")?.eyebrow ?? "Estúdio & Estrutura",
    tagline: bySlug("locacao-infraestrutura")?.tagline ?? "Espaços profissionais para gravação, podcast e eventos corporativos.",
    highlights: bySlug("locacao-infraestrutura")?.highlights.slice(0, 3) ?? ["Estúdio 4K", "Acústica broadcast", "Suporte técnico"],
    to: "/servicos/locacao-infraestrutura",
    icon: Building2,
    image: imgInfraestrutura,
  },
  {
    id: "curso-sonoplastia",
    number: "13",
    name: "Curso de Sonoplastia",
    eyebrow: bySlug("curso-sonoplastia")?.eyebrow ?? "Educação Técnica",
    tagline: bySlug("curso-sonoplastia")?.tagline ?? "Domine a arte do som para podcasts, vídeos e transmissões ao vivo.",
    highlights: bySlug("curso-sonoplastia")?.highlights.slice(0, 3) ?? ["Teoria aplicada", "Edição & mixagem", "Projetos práticos"],
    to: "/servicos/curso-sonoplastia",
    icon: Headphones,
    image: imgSonoplastia,
  },
];

const totalServices = allCarouselServices.length;
const getAt = (index: number) =>
  allCarouselServices[((index % totalServices) + totalServices) % totalServices];

const AUTOPLAY_MS = 4500;

const PortfolioSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  // Os cards passam sozinhos o tempo todo (o mouse em cima não pausa mais);
  // um clique nas setas só reinicia a contagem para não pular logo em seguida.
  const [manualTick, setManualTick] = useState(0);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % totalServices);
    setManualTick((n) => n + 1);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + totalServices) % totalServices);
    setManualTick((n) => n + 1);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % totalServices);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [manualTick]);

  const visibleOffsets = [-1, 0, 1] as const;

  const getSlotProps = (offset: number) => {
    if (offset === 0) {
      return {
        x: "0%",
        scale: 1,
        opacity: 1,
        rotateY: 0,
        zIndex: 30,
      };
    }
    if (offset === -1) {
      return {
        x: "-62%",
        scale: 0.74,
        opacity: 0.42,
        rotateY: 16,
        zIndex: 20,
      };
    }
    if (offset === 1) {
      return {
        x: "62%",
        scale: 0.74,
        opacity: 0.42,
        rotateY: -16,
        zIndex: 20,
      };
    }
    return {
      x: offset < 0 ? "-125%" : "125%",
      scale: 0.64,
      opacity: 0,
      rotateY: offset < 0 ? 22 : -22,
      zIndex: 10,
    };
  };

  return (
    <section
      id="portfolio"
      className="relative z-20 bg-transparent py-20 md:py-24 lg:py-20 border-t border-white/[0.05] overflow-hidden snap-start"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Cabeçalho padronizado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-10 md:mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
            <span className="text-[#C4550A] text-[14px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.4em]">
              Soluções Akedah
            </span>
            <span className="w-8 h-[1px] bg-[#C4550A]/60" />
          </div>

          <h2 className="font-display text-[40px] sm:text-[56px] md:text-[72px] font-[900] text-white leading-[0.94] tracking-[-0.04em] mb-5">
            Soluções para cada{" "}
            <span className="text-[#C4550A] italic font-normal">
              fase da operação.
            </span>
          </h2>

          <p className="max-w-3xl text-white/55 text-[15px] sm:text-[17px] md:text-[18px] leading-relaxed font-normal">
            Do diagnóstico estratégico à produção audiovisual completa —{" "}
            <br className="hidden md:inline" />
            escolha a solução ideal para o momento do seu negócio.
          </p>
        </motion.div>
      </div>

      {/* Palco Central 3D em largura total para as setas ficarem na mesma distância da borda da Hero */}
      <div className="relative w-full z-10">
        {/* Setas laterais na mesma distância da borda da tela (left-5 lg:left-10) e centralizadas na altura do card */}
        <button
          type="button"
          onClick={prev}
          aria-label="Serviço anterior"
          className="hidden md:flex absolute left-5 lg:left-10 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full items-center justify-center bg-white/[0.04] hover:bg-[#C4550A]/20 border border-white/15 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Próximo serviço"
          className="hidden md:flex absolute right-5 lg:right-10 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full items-center justify-center bg-white/[0.04] hover:bg-[#C4550A]/20 border border-white/15 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.8} />
        </button>

        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className="relative h-[470px] sm:h-[400px] flex items-center justify-center overflow-visible"
            style={{ perspective: "1400px" }}
          >
            <AnimatePresence initial={false}>
              {visibleOffsets.map((offset) => {
                const service = getAt(activeIndex + offset);
                const isCenter = offset === 0;
                const slot = getSlotProps(offset);

                return (
                  <motion.div
                    key={service.id}
                    initial={getSlotProps(offset > 0 ? 2 : -2)}
                    animate={slot}
                    exit={getSlotProps(offset < 0 ? -2 : 2)}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 28,
                      mass: 0.9,
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      zIndex: slot.zIndex,
                    }}
                    className={`absolute w-full max-w-[860px] ${
                      !isCenter ? "hidden lg:block hover:!opacity-70 transition-opacity duration-300" : ""
                    }`}
                  >
                    <CoverflowCard
                      service={service}
                      isCenter={isCenter}
                      onSideClick={offset < 0 ? prev : next}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Setas no mobile */}
      <div className="mt-6 flex md:hidden items-center justify-center gap-3 px-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Serviço anterior"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-[#C4550A]/20 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Próximo serviço"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-[#C4550A]/20 hover:border-[#C4550A] text-white/70 hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>
    </section>
  );
};

const CoverflowCard = ({
  service,
  isCenter,
  onSideClick,
}: {
  service: CarouselServiceItem;
  isCenter: boolean;
  onSideClick: () => void;
}) => {
  const Icon = service.icon;

  // Cards de trás: só a foto, escurecida. Nenhum texto fica atrás do card central.
  if (!isCenter) {
    return (
      <button
        type="button"
        onClick={onSideClick}
        aria-label={`Ver ${service.name}`}
        tabIndex={-1}
        className="block w-full cursor-pointer focus:outline-none"
      >
        <div className="relative w-full h-[350px] rounded-[30px] overflow-hidden border border-white/[0.08] bg-[#141414]">
          {service.image && (
            <img
              src={service.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover grayscale-[35%]"
            />
          )}
          <div aria-hidden="true" className="absolute inset-0 bg-[#0D0D0D]/55" />
        </div>
      </button>
    );
  }

  return (
    <Link
      to={service.to}
      className="group relative grid w-full grid-rows-[170px_1fr] sm:grid-rows-none sm:grid-cols-[42%_1fr] sm:h-[350px] rounded-[30px] overflow-hidden border border-[#C4550A]/85 bg-gradient-to-b from-[#25150D] via-[#151210] to-[#101010] shadow-[0_28px_75px_rgba(196,85,10,0.3)] hover:border-[#FF8A3D] transition-colors duration-500"
    >
      {/* Barra luminosa superior */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-[#C4550A] via-[#FF8A3D] to-[#C4550A]"
      />

      {/* Foto da solução */}
      <div className="relative overflow-hidden bg-[#141414]">
        {service.image && (
          <img
            src={service.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120d0a]/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#160f0b]/90"
        />
        <span className="absolute left-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4550A] text-white shadow-[0_12px_30px_rgba(196,85,10,0.55)] ring-1 ring-white/20">
          <Icon className="h-5 w-5" strokeWidth={2.1} />
        </span>
      </div>

      {/* Texto */}
      <div className="relative flex flex-col items-start justify-center gap-4 p-6 sm:p-9 lg:p-10 text-left">
        <span className="inline-flex items-center rounded-full bg-[#C4550A]/20 border border-[#C4550A]/45 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#FF9B54]">
          {service.eyebrow}
        </span>
        <h3 className="font-display text-[26px] sm:text-[32px] lg:text-[34px] font-[900] text-white leading-[1.05] tracking-[-0.03em]">
          {service.name}
        </h3>
        <p className="text-white/75 text-[15px] sm:text-[16px] leading-relaxed font-light text-pretty">
          {service.tagline}
        </p>
        <span className="mt-1 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#FF9B54] group-hover:text-white transition-colors">
          <span>Conhecer solução</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default PortfolioSection;
