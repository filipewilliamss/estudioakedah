import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import akedahLogo from "@/assets/akedah-logo.png";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";

const PODCAST_LOGO = "https://wqxuprmlsapiucjxleih.supabase.co/storage/v1/object/public/files/9708035d-187a-4a8c-bdf4-3f7fce313c0b-Ativo_7.png";

interface FooterProps {
  isPodcastPage?: boolean;
  isDanielSilvaPage?: boolean;
}

const Footer = ({ isPodcastPage, isDanielSilvaPage }: FooterProps) => {
  const location = useLocation();
  const isPodcast = isPodcastPage ?? location.pathname.startsWith("/podcast");
  const isDanielSilva = isDanielSilvaPage ?? location.pathname.startsWith("/daniel-silva");

  const footerBg = isDanielSilva
    ? "bg-[#07132B] border-t border-white/10"
    : (isPodcast ? "bg-[#160C08] border-t border-white/[0.08]" : "bg-black");

  if (!isPodcast && !isDanielSilva) {
    return (
      <footer className="bg-black border-t border-white/[0.08] py-10 md:py-12 px-6 relative z-[20]">
        <div className="container-editorial">
          {/* Top Row: Logo + Tagline + Social Icons */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
            <Link
              to="/"
              state={{ skipPreloader: true }}
              className="inline-block transition-transform hover:scale-105 duration-300 shrink-0"
              aria-label="Estúdio Akedah"
            >
              <img src={akedahLogo} alt="Akedah" className="h-7 w-auto" />
            </Link>

            <div className="flex items-center justify-center gap-4 text-center">
              <span className="hidden sm:block w-8 h-[1px] bg-[#C4550A]" />
              <p className="text-[13px] text-white/75 font-medium tracking-wide">
                Estratégia comercial e produção audiovisual para crescer com inteligência.
              </p>
              <span className="hidden sm:block w-8 h-[1px] bg-[#C4550A]" />
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://instagram.com/estudioakedah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4550A] hover:text-[#C4550A] text-white/75 flex items-center justify-center transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/estudioakedah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4550A] hover:text-[#C4550A] text-white/75 flex items-center justify-center transition-colors duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4550A] hover:text-[#C4550A] text-white/75 flex items-center justify-center transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${AKEDAH_EMAIL}`}
                aria-label="E-mail"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4550A] hover:text-[#C4550A] text-white/75 flex items-center justify-center transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom Row: Links + Copyright */}
          <div className="pt-6 flex flex-col gap-5">
            <nav className="flex flex-wrap items-center justify-center md:justify-start gap-x-7 gap-y-2 text-[13px]">
              <Link
                to="/"
                state={{ skipPreloader: true }}
                className="text-white/65 hover:text-[#C4550A] transition-colors"
              >
                Início
              </Link>
              <Link to="/sobre" className="text-white/65 hover:text-[#C4550A] transition-colors">
                Nossa história
              </Link>
              <Link to="/#processo" className="text-white/65 hover:text-[#C4550A] transition-colors">
                Método
              </Link>
              <Link to="/contato" className="text-white/65 hover:text-[#C4550A] transition-colors">
                Contato
              </Link>
              <Link
                to="/podcast"
                className="inline-flex items-center gap-1 text-white/65 hover:text-[#C4550A] transition-colors"
              >
                <span>Akedah Podcast</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C4550A]" />
              </Link>
              <Link
                to="/daniel-silva"
                className="inline-flex items-center gap-1 text-white/65 hover:text-[#C4550A] transition-colors"
              >
                <span>Daniel Silva</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C4550A]" />
              </Link>
            </nav>

            <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center md:text-left">
              <p className="text-[11px] text-white/35 uppercase tracking-[0.18em] font-mono">
                © 2026 Akedah — Estúdio de Soluções Comerciais. Todos os direitos reservados.
              </p>
              <span className="text-[10px] text-white/25 uppercase tracking-[0.28em] font-mono">
                Atendendo em todo o Brasil
              </span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={`${footerBg} py-20 px-6 relative z-[20]`}>
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">

          {/* Brand Col */}
          <div className="md:col-span-2">
            <Link 
              to={isDanielSilva ? "/daniel-silva" : (isPodcast ? "/podcast" : "/")} 
              className="inline-block transition-transform hover:scale-105 duration-300"
              aria-label={isDanielSilva ? "Daniel Silva" : (isPodcast ? "Akedah Podcast" : "Estúdio Akedah")}
            >
              {isDanielSilva ? (
                <img 
                  src="/daniel-silva-assinatura-white.svg" 
                  alt="Daniel Silva" 
                  className="h-[36px] md:h-[46px] w-auto object-contain" 
                />
              ) : (
                <img 
                  src={isPodcast ? PODCAST_LOGO : akedahLogo} 
                  alt={isPodcast ? "Akedah Podcast" : "Akedah"} 
                  className={isPodcast ? "h-[50px] md:h-[60px] w-auto object-contain" : "h-8 w-auto"} 
                />
              )}
            </Link>
            <p className="mt-6 text-[14px] text-white/50 max-w-sm leading-relaxed">
              {isDanielSilva
                ? "Daniel Silva — Estrategista de negócios, mentor executivo, compositor e palestrante. Posicionamento de alto valor, governança comercial e liderança de mercado."
                : isPodcast
                  ? "Akedah Podcast — O canal de autoridade executiva onde empresários e líderes do mercado debatem estratégia comercial, expansão de negócios e governança."
                  : "Estúdio Akedah de Soluções e Estratégias Comerciais para empresas consolidadas que querem crescer com inteligência."}
            </p>
          </div>

          {/* Services / Navegação Col */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.3em] font-mono">
              {isDanielSilva ? "Navegação" : (isPodcast ? "Podcast" : "Soluções")}
            </h4>
            <ul className="flex flex-col gap-4">
              {isDanielSilva ? (
                <>
                  <li>
                    <a href="/daniel-silva#agenda" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Agenda
                    </a>
                  </li>
                  <li>
                    <a href="/daniel-silva#fe" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Fé
                    </a>
                  </li>
                  <li>
                    <a href="/daniel-silva#musica" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Música
                    </a>
                  </li>
                  <li>
                    <a href="/daniel-silva#empreendedorismo" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Empreendedorismo
                    </a>
                  </li>
                  <li>
                    <a href="/daniel-silva#patrocinadores" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Patrocinadores
                    </a>
                  </li>
                  <li>
                    <a href="/daniel-silva#contato" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      Contato
                    </a>
                  </li>
                  <li>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors duration-300">
                      WhatsApp
                    </a>
                  </li>
                </>
              ) : isPodcast ? (
                <>
                  <li>
                    <Link
                      to="/podcast/sobre"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Nossa história
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/podcast#destaque"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Último Episódio
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/podcast#calendario"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Programação & Convidados
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/podcast/patrocinadores"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Patrocinadores
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/podcast/contato"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Contato
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/"
                      className="text-[13px] text-[#C4550A] hover:text-white transition-colors duration-300 font-medium"
                    >
                      ← Estúdio Akedah
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/servicos/${service.slug}`}
                        className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                      >
                        {service.name.replace('\n', ' ')}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/podcast"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Akedah Podcast
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Contact / Plataformas Col */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.3em] font-mono">
              {isDanielSilva ? "Assessoria & Contato" : (isPodcast ? "Canais & Contato" : "Contato")}
            </h4>
            <ul className="flex flex-col gap-4">
              {isDanielSilva ? (
                <>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-white transition-colors duration-300"
                    >
                      WhatsApp Oficial
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${AKEDAH_EMAIL}`}
                      className="text-[13px] text-white/50 hover:text-white transition-colors duration-300"
                    >
                      Enviar E-mail
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://open.spotify.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-white transition-colors duration-300"
                    >
                      Spotify Artista
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/estudioakedah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-white transition-colors duration-300"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <Link
                      to="/"
                      className="text-[13px] text-[#C4550A] hover:text-white transition-colors duration-300 font-medium"
                    >
                      ← Estúdio Akedah
                    </Link>
                  </li>
                </>
              ) : isPodcast ? (
                <>
                  <li>
                    <a
                      href="https://www.youtube.com/@EstudioAkedah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      YouTube Oficial
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://open.spotify.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Spotify
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/estudioakedah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Instagram (@estudioakedah)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.tiktok.com/@estudioakedah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      TikTok (@estudioakedah)
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      WhatsApp Comercial
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a
                      href={`mailto:${AKEDAH_EMAIL}`}
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      {AKEDAH_EMAIL}
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com/company/estudioakedah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/50 hover:text-[#C4550A] transition-colors duration-300"
                    >
                      LinkedIn
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/30 uppercase tracking-[0.2em] font-mono">
            {isDanielSilva
              ? "© 2026 Daniel Silva — Todos os direitos reservados."
              : isPodcast
                ? "© 2026 Akedah Podcast — Todos os direitos reservados."
                : "© 2026 Akedah — Estúdio de Soluções Comerciais. Todos os direitos reservados."}
          </p>
          <div className="flex gap-8">
            <span className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-mono">
              {isDanielSilva
                ? "Estrategista de Negócios & Mentor Executivo"
                : (isPodcast ? "Canal Audiovisual do Estúdio Akedah" : "Atendendo em todo o Brasil")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
