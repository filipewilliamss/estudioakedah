import { useState, useEffect, useRef } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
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
import akedahLogo from "@/assets/akedah-logo.png";
import { DanielSignature } from "./daniel/DanielBrandSignature";
import { DanielAnimatedSignature } from "./daniel/DanielAnimatedSignature";
import { pagerGoTo } from "@/lib/pager";

type NavItem = { label: string; hash?: string; to?: string };

interface SolutionDropdownItem {
  label: string;
  eyebrow: string;
  to: string;
  icon: LucideIcon;
}

const solutionsDropdownItems: SolutionDropdownItem[] = [
  { label: "Consultorias", eyebrow: "Diagnóstico & Estratégia", to: "/servicos/consultorias", icon: Compass },
  { label: "Identidade Visual", eyebrow: "Posicionamento de Marca", to: "/servicos/identidade-visual", icon: Palette },
  { label: "Personal Branding", eyebrow: "Autoridade Pessoal", to: "/servicos/personal-branding", icon: Sparkles },
  { label: "Manual de Logo Marca", eyebrow: "Diretrizes de Marca", to: "/servicos/manual-logo-marca", icon: BookOpen },
  { label: "Apresentações Comerciais", eyebrow: "Conversão B2B", to: "/servicos/apresentacoes-comerciais", icon: Presentation },
  { label: "Sistemas e Sites", eyebrow: "Desenvolvimento Digital", to: "/servicos/sistemas-e-sites", icon: Code2 },
  { label: "Gestão de Redes Sociais", eyebrow: "Social Media Comercial", to: "/servicos/social-media", icon: Share2 },
  { label: "Sessão de Vídeos", eyebrow: "Vídeos em Lote", to: "/servicos/videos-em-lote", icon: Video },
  { label: "Gestão de Tráfego Pago", eyebrow: "Meta Ads + Google Ads", to: "/servicos/trafego-pago", icon: TrendingUp },
  { label: "Produção de Cursos", eyebrow: "Infoprodutos & Aulas", to: "/servicos/cursos-e-treinamentos", icon: GraduationCap },
  { label: "Treinamentos", eyebrow: "Autonomia Comercial", to: "/servicos/treinamentos", icon: Users },
  { label: "Locação de Infraestrutura", eyebrow: "Estúdio & Estrutura", to: "/servicos/locacao-infraestrutura", icon: Building2 },
  { label: "Curso de Sonoplastia", eyebrow: "Educação Técnica", to: "/servicos/curso-sonoplastia", icon: Headphones },
];

const defaultNavLinks: NavItem[] = [
  { label: "Nossa história", to: "/sobre" },
  { label: "Método", hash: "processo" },
  { label: "Soluções", hash: "portfolio" },
  { label: "Podcast", to: "/podcast" },
  { label: "Contato", to: "/contato" },
];

const podcastNavLinks: NavItem[] = [
  { label: "Nossa história", to: "/podcast/sobre" },
  { label: "Último Episódio", hash: "destaque", to: "/podcast#destaque" },
  { label: "Programação", hash: "calendario", to: "/podcast#calendario" },
  { label: "Patrocinadores", to: "/podcast/patrocinadores" },
  { label: "Contato", to: "/podcast/contato" },
];

const danielSilvaNavLinks: NavItem[] = [
  { label: "Agenda", hash: "agenda", to: "/daniel-silva#agenda" },
  { label: "Fé", hash: "fe", to: "/daniel-silva#fe" },
  { label: "Música", hash: "musica", to: "/daniel-silva#musica" },
  { label: "Empreendedorismo", hash: "empreendedorismo", to: "/daniel-silva#empreendedorismo" },
  { label: "Patrocinadores", hash: "patrocinadores", to: "/daniel-silva#patrocinadores" },
  { label: "Contato", hash: "contato", to: "/daniel-silva#contato" },
];

const ecosystemProjects = [
  {
    id: "estudio",
    name: "Estúdio Akedah",
    description: "Produção Audiovisual & Estratégia Comercial",
    to: "/",
    badge: "Principal",
    color: "#C4550A",
    tag: "Audiovisual & Vendas",
  },
  {
    id: "podcast",
    name: "Akedah Podcast",
    description: "Canal de Conteúdo, Entrevistas & Negócios",
    to: "/podcast",
    badge: "Canal Oficial",
    color: "#C4550A",
    tag: "Podcast & Bastidores",
  },
  {
    id: "daniel",
    name: "Daniel Silva",
    description: "Posicionamento Estratégico, Mentoria & Autoridade",
    to: "/daniel-silva",
    badge: "Marca Pessoal",
    color: "#3B82F6",
    tag: "Mentoria & Advisory",
  },
];

interface NavbarProps {
  forceBlack?: boolean;
  isPodcastPage?: boolean;
  isDanielSilvaPage?: boolean;
}

const Navbar = ({ forceBlack = true, isPodcastPage = false, isDanielSilvaPage = false }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const solutionsCloseTimer = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const openSolutions = () => {
    if (solutionsCloseTimer.current) {
      window.clearTimeout(solutionsCloseTimer.current);
      solutionsCloseTimer.current = null;
    }
    setSolutionsOpen(true);
  };

  const closeSolutionsDelayed = () => {
    if (solutionsCloseTimer.current) {
      window.clearTimeout(solutionsCloseTimer.current);
    }
    solutionsCloseTimer.current = window.setTimeout(() => {
      setSolutionsOpen(false);
    }, 140);
  };

  const isCurrentDanielSilva = isDanielSilvaPage || location.pathname.startsWith("/daniel-silva");
  const isCurrentPodcast = isPodcastPage || location.pathname.startsWith("/podcast");
  const isHome = location.pathname === "/";
  const isPodcastHome = location.pathname === "/podcast";
  const isDanielSilvaHome = location.pathname === "/daniel-silva";

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);

      if (currentY <= 15) {
        setVisible(true);
      } else if (currentY > lastY && currentY > 100) {
        setVisible(false);
        setSwitcherOpen(false);
        setSolutionsOpen(false);
      } else if (currentY < lastY) {
        setVisible(true);
      }

      lastY = currentY > 0 ? currentY : 0;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fechar switcher ao pressionar ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSwitcherOpen(false);
        setSolutionsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  let bgClass = "bg-transparent py-6 md:py-8";
  if (isCurrentPodcast) {
    bgClass = (scrolled || menuOpen)
      ? "bg-[#1C0F0A]/95 backdrop-blur-[20px] border-b border-white/10 shadow-lg py-3 md:py-4"
      : "bg-transparent py-5 md:py-6";
  } else if (isCurrentDanielSilva) {
    bgClass = (scrolled || menuOpen)
      ? "bg-[#07132B]/95 backdrop-blur-[20px] border-b border-white/10 shadow-lg py-3 md:py-4"
      : "bg-transparent py-5 md:py-6";
  } else {
    bgClass = (scrolled || menuOpen)
      ? (forceBlack ? "bg-black/70 border-white/[0.08]" : "bg-white/75 border-black/[0.05]") + " backdrop-blur-[20px] border-b py-3 md:py-4"
      : "bg-transparent py-6 md:py-8";
  }

  const textClass = isCurrentPodcast
    ? "link-magnetic whitespace-nowrap text-white/80 hover:text-[#C4550A] font-corporate font-bold text-[12px] tracking-[0.2em] uppercase transition-colors duration-300"
    : `link-magnetic whitespace-nowrap ${forceBlack ? 'text-white/75' : 'text-black/75'} hover:text-white font-bold text-[12px] uppercase tracking-[0.22em] font-display transition-colors duration-300`;

  const navLinks = isCurrentDanielSilva 
    ? danielSilvaNavLinks 
    : (isCurrentPodcast ? podcastNavLinks : defaultNavLinks);

  const resolveTo = (link: NavItem) => {
    if (link.to) return link.to;
    if (isCurrentDanielSilva) return `/daniel-silva#${link.hash}`;
    if (isCurrentPodcast) return `/podcast#${link.hash}`;
    return `/#${link.hash}`;
  };

  const handleClick = (link: NavItem) => (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (link.hash) {
      if (isCurrentDanielSilva && isDanielSilvaHome) {
        e.preventDefault();
        const target = document.getElementById(link.hash);
        if (target && !pagerGoTo(target)) target.scrollIntoView({ behavior: "smooth" });
      } else if (isCurrentPodcast && isPodcastHome) {
        e.preventDefault();
        document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" });
      } else if (!isCurrentDanielSilva && !isCurrentPodcast && isHome) {
        e.preventDefault();
        const target = document.getElementById(link.hash);
        if (target && !pagerGoTo(target)) target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const currentProjectId = isCurrentDanielSilva ? "daniel" : (isCurrentPodcast ? "podcast" : "estudio");
  const currentProject = ecosystemProjects.find(p => p.id === currentProjectId) || ecosystemProjects[0];

  return (
    <>
      <motion.nav
        initial={{ y: 0, opacity: 1 }}
        animate={{ 
          y: visible || menuOpen ? 0 : -100, 
          opacity: visible || menuOpen ? 1 : 0 
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[80] transition-colors duration-500 ${bgClass}`}
      >
        <div className={`${(isCurrentPodcast || isCurrentDanielSilva) ? "w-full px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 2xl:px-24" : "max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12"} flex items-center justify-between gap-6 h-[72px] md:h-[84px]`}>
          {/* Logo */}
          <Link 
            to={isCurrentDanielSilva ? "/daniel-silva" : (isCurrentPodcast ? "/podcast" : "/")} 
            state={!isCurrentDanielSilva && !isCurrentPodcast ? { skipPreloader: true } : undefined}
            onClick={(e) => {
              setMenuOpen(false);
              setSwitcherOpen(false);
              if (
                (!isCurrentDanielSilva && !isCurrentPodcast && isHome) ||
                (isCurrentPodcast && isPodcastHome) ||
                (isCurrentDanielSilva && isDanielSilvaHome)
              ) {
                e.preventDefault();
                const lenis = (window as any).lenis;
                if (lenis?.scrollTo) {
                  lenis.scrollTo(0);
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }
            }}
            className="flex items-center gap-2 group flex-shrink-0" 
            aria-label="Página Inicial"
          >
            {isCurrentDanielSilva ? (
              <div className="flex items-center">
                <DanielAnimatedSignature
                  className="h-[28px] md:h-[36px] w-auto max-w-[130px] md:max-w-[165px]"
                  replayOnClick={true}
                />
              </div>
            ) : (
              <img
                src={isCurrentPodcast ? "https://wqxuprmlsapiucjxleih.supabase.co/storage/v1/object/public/files/9708035d-187a-4a8c-bdf4-3f7fce313c0b-Ativo_7.png" : akedahLogo}
                alt="Akedah"
                className={`${isCurrentPodcast ? "h-[52.78px] md:h-[63.34px]" : "h-6 md:h-[26px]"} w-auto transition-transform duration-300 group-hover:scale-105`}
              />
            )}
          </Link>

          {/* Desktop Links & Switcher */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) =>
              link.label === "Soluções" ? (
                <div
                  key={link.label}
                  className="relative flex items-center"
                  onMouseEnter={openSolutions}
                  onMouseLeave={closeSolutionsDelayed}
                >
                  <Link
                    to={resolveTo(link)}
                    className={`${textClass} !inline-flex flex-row flex-nowrap items-center gap-1.5 whitespace-nowrap`}
                    onClick={(e) => {
                      setSolutionsOpen(false);
                      handleClick(link)(e);
                    }}
                    aria-expanded={solutionsOpen}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${
                        solutionsOpen ? "rotate-180 text-[#C4550A]" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {solutionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[580px] z-[90]"
                      >
                        <div className="relative rounded-2xl bg-[#121212]/95 backdrop-blur-2xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C4550A] to-transparent" />
                          <div className="p-4">
                            <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-white/[0.07]">
                              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C4550A]">
                                Soluções Akedah
                              </span>
                              <span className="text-[10px] text-white/40 uppercase tracking-[0.18em]">
                                {solutionsDropdownItems.length} serviços
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-1.5">
                              {solutionsDropdownItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.label}
                                    to={item.to}
                                    onClick={() => {
                                      setSolutionsOpen(false);
                                      setMenuOpen(false);
                                    }}
                                    className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.05] border border-transparent hover:border-[#C4550A]/25 transition-all duration-200"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-[#C4550A]/15 border border-[#C4550A]/25 flex items-center justify-center text-[#FF8A3D] group-hover:bg-[#C4550A] group-hover:text-white transition-colors shrink-0">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-[12.5px] font-semibold text-white/90 group-hover:text-white truncate">
                                        {item.label}
                                      </div>
                                      <div className="text-[10px] text-white/40 truncate">
                                        {item.eyebrow}
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between px-2">
                              <span className="text-[11px] text-white/40">
                                Estratégia comercial &amp; produção audiovisual
                              </span>
                              <Link
                                to={resolveTo(link)}
                                onClick={(e) => {
                                  setSolutionsOpen(false);
                                  handleClick(link)(e);
                                }}
                                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF8A3D] hover:text-white transition-colors"
                              >
                                <span>Ver todas</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={link.label} to={resolveTo(link)} className={textClass} onClick={handleClick(link)}>
                  {link.label}
                </Link>
              )
            )}

            {/* Botão de 3 Linhas que abre o Seletor dos 3 Projetos */}
            <button
              onClick={() => setSwitcherOpen(!switcherOpen)}
              title="Alternar entre Estúdio Akedah, Podcast e Daniel Silva"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[12px] bg-white/[0.08] hover:bg-white/[0.18] border border-white/20 hover:border-white/40 text-white transition-all duration-300 group ml-2 flex-shrink-0 whitespace-nowrap active:scale-95"
              aria-expanded={switcherOpen}
            >
              <div className="flex flex-col gap-1 w-4 flex-shrink-0">
                <span className="h-[2px] w-full bg-white rounded-full transition-all" />
                <span className="h-[2px] w-2/3 bg-[#C4550A] group-hover:w-full rounded-full transition-all" />
                <span className="h-[2px] w-full bg-white rounded-full transition-all" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] font-mono whitespace-nowrap">
                {currentProject.name}
              </span>
              <svg 
                className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300 ${switcherOpen ? "rotate-180" : ""}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Mobile Switcher & Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setSwitcherOpen(!switcherOpen)}
              title="Alternar Projetos"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-white/10 border border-white/20 text-white text-[9px] font-mono uppercase tracking-wider active:scale-95"
            >
              <div className="flex flex-col gap-0.5 w-3">
                <span className="h-[1.5px] w-full bg-white rounded-full" />
                <span className="h-[1.5px] w-2/3 bg-[#C4550A] rounded-full" />
                <span className="h-[1.5px] w-full bg-white rounded-full" />
              </div>
              <span>{currentProject.name.split(' ')[0]}</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${forceBlack ? 'text-white' : 'text-black'} hover:text-[#C4550A] transition-colors p-2`}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`lg:hidden border-b ${
              isCurrentDanielSilva
                ? "bg-[#07132B]/98 backdrop-blur-md border-white/10"
                : isCurrentPodcast 
                  ? "bg-[#1C0F0A]/98 backdrop-blur-md border-white/10" 
                  : (forceBlack ? "bg-black/95 backdrop-blur-md border-white/10" : "bg-background/95 backdrop-blur-md border-border")
            }`}
          >
            <div className="container-editorial py-6 flex flex-col gap-4">
              {navLinks.map((link) =>
                link.label === "Soluções" ? (
                  <div key={link.label} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Link
                        to={resolveTo(link)}
                        onClick={handleClick(link)}
                        className={`text-sm transition-colors uppercase tracking-wide ${textClass}`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                        className="p-1.5 text-white/70 hover:text-[#C4550A] transition-colors"
                        aria-label="Expandir soluções"
                        aria-expanded={mobileSolutionsOpen}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            mobileSolutionsOpen ? "rotate-180 text-[#C4550A]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileSolutionsOpen && (
                      <div className="pl-3 border-l border-[#C4550A]/30 grid grid-cols-1 gap-2 py-1">
                        {solutionsDropdownItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              to={item.to}
                              onClick={() => {
                                setMenuOpen(false);
                                setMobileSolutionsOpen(false);
                              }}
                              className="flex items-center gap-2.5 py-1 text-xs text-white/75 hover:text-[#FF8A3D] transition-colors"
                            >
                              <Icon className="w-3.5 h-3.5 text-[#C4550A] shrink-0" />
                              <span>{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={resolveTo(link)}
                    onClick={handleClick(link)}
                    className={`text-sm transition-colors uppercase tracking-wide ${textClass}`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* MODAL / SELETOR DOS 3 PROJETOS */}
      <AnimatePresence>
        {switcherOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSwitcherOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl bg-[#111111] border border-white/15 rounded-[28px] p-6 sm:p-10 shadow-2xl overflow-hidden"
            >
              {/* Header do Modal */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                <div>
                  <span className="text-[#C4550A] text-[10px] font-mono uppercase tracking-[0.3em] font-bold block mb-1">
                    Ecossistema Akedah
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Selecione o Projeto
                  </h2>
                </div>
                <button
                  onClick={() => setSwitcherOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Lista dos 3 Projetos */}
              <div className="space-y-4">
                {ecosystemProjects.map((project) => {
                  const isActive = project.id === currentProjectId;
                  return (
                    <button
                      key={project.id}
                      onClick={() => {
                        setSwitcherOpen(false);
                        navigate(project.to);
                      }}
                      className={`w-full text-left p-5 sm:p-6 rounded-[20px] border transition-all duration-300 flex items-center justify-between group ${
                        isActive
                          ? "bg-white/[0.08] border-[#C4550A] shadow-lg shadow-[#C4550A]/10"
                          : "bg-white/[0.02] border-white/10 hover:bg-white/[0.06] hover:border-white/30"
                      }`}
                    >
                      <div className="space-y-1 max-w-[80%]">
                        <div className="flex items-center gap-3">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#C4550A] transition-colors">
                            {project.name}
                          </h3>
                          <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isActive ? "bg-[#C4550A] text-white font-bold" : "bg-white/10 text-white/60"
                          }`}>
                            {project.badge}
                          </span>
                        </div>
                        <p className="text-white/50 text-xs sm:text-sm line-clamp-1">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {isActive ? (
                          <span className="text-[#C4550A] text-xs font-mono font-bold uppercase tracking-wider">
                            Ativo ✓
                          </span>
                        ) : (
                          <span className="text-white/40 group-hover:text-white text-xs font-mono uppercase tracking-wider transition-colors">
                            Acessar →
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <p className="text-white/40 text-xs font-mono">
                  Alterne a qualquer momento entre as estruturas do ecossistema.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
