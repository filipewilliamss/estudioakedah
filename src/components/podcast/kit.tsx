import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ProjectSwitcherModal } from "@/components/ProjectSwitcher";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/figtree";
import { Deco, type Piece } from "./deco";
import { usePodcastMotion } from "./motion";
import { useBoards } from "./boards";
import { SocialIcon } from "./social";
import { ART_SIZE, PODCAST_CHANNEL, SOCIAL, artSrc, scrollToId } from "./util";
import "./podcast.css";

/* ------------------------------------------------------------------ */
/* Art                                                                 */
/* ------------------------------------------------------------------ */

type ArtProps = Omit<HTMLAttributes<HTMLImageElement>, "children"> & {
  name: string;
  alt?: string;
  eager?: boolean;
  className?: string;
  [data: `data-${string}`]: string | number | undefined;
};

export function Art({ name, alt = "", eager = false, className = "", ...rest }: ArtProps) {
  const [w, h] = ART_SIZE[name] ?? [100, 100];
  return (
    <img
      src={artSrc(name)}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`ak-art ${className}`}
      {...rest}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Positioned element: absolute on the illustrated canvas (desktop),   */
/* normal flow on tablet and phone.                                    */
/* ------------------------------------------------------------------ */

type AtProps = HTMLAttributes<HTMLElement> & {
  x: number;
  y: number;
  w: number;
  h?: number;
  z?: number;
  as?: "div" | "aside" | "figure" | "nav" | "article" | "span";
  [data: `data-${string}`]: string | number | undefined;
};

export function At({ x, y, w, h, z, as: Tag = "div", className = "", style, children, ...rest }: AtProps) {
  const vars = {
    "--x": x,
    "--y": y,
    "--w": w,
    ...(h !== undefined ? { "--hh": h } : {}),
    ...(z !== undefined ? { "--z": z } : {}),
    ...style,
  } as CSSProperties;
  return (
    <Tag className={`ak-at${h !== undefined ? " has-h" : ""} ${className}`} style={vars} {...rest}>
      {children}
    </Tag>
  );
}

/** Small illustrated props (stars, keys, trophies). Hidden on phones. */
export function Decor({
  name,
  x,
  y,
  w,
  rot = -20,
  depth = 0.4,
  delay = 0.35,
}: {
  name: string;
  x: number;
  y: number;
  w: number;
  rot?: number;
  depth?: number;
  delay?: number;
}) {
  return (
    <At x={x} y={y} w={w} z={1} className="ak-decor" aria-hidden="true" data-depth={depth}>
      <Art name={name} data-reveal="pop" data-rot={rot} data-at={delay} />
    </At>
  );
}

/* ------------------------------------------------------------------ */
/* Type helpers                                                        */
/* ------------------------------------------------------------------ */

/** A heading line that can be revealed from a mask. */
export function Line({ children }: { children: ReactNode }) {
  return (
    <span className="ak-line">
      <span>{children}</span>
    </span>
  );
}

export function Tag({ children, dot = false, className = "" }: { children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={`ak-tag ${className}`}>
      {dot && <i aria-hidden="true" />}
      {children}
    </span>
  );
}

type ButtonTone = "orange" | "brown" | "ghost" | "cream";

export function Button({
  href,
  children,
  tone = "orange",
  size,
  onClick,
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  tone?: ButtonTone;
  size?: "sm";
  onClick?: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  [data: `data-${string}`]: string | number | undefined;
}) {
  const cls = `ak-btn ak-btn--${tone}${size ? " ak-btn--sm" : ""} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link className={cls} to={href} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      className={cls}
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Sections: stacked sheets                                            */
/* ------------------------------------------------------------------ */

export type Tone = "cream" | "paper" | "sand" | "peach" | "studio" | "brown";

/** The centred column of a flow section. */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ak-wrap ${className}`}>{children}</div>;
}

/** A section heading block: title, then an optional line under it. */
export function Heading({
  title,
  lead,
  level = 2,
  id,
  center = false,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  level?: 1 | 2;
  id?: string;
  center?: boolean;
  children?: ReactNode;
}) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <div className={`ak-head${center ? " ak-head--center" : ""}`}>
      <H className="ak-display" id={id} data-reveal="lines" data-at="0">
        {typeof title === "string" ? <Line>{title}</Line> : title}
      </H>
      {lead && (
        <p className="ak-copy ak-head-lead" data-reveal="rise" data-at="0.2">
          {lead}
        </p>
      )}
      {children}
    </div>
  );
}

/**
 * A section of the page: a sheet in one of the beige tones (or the dark
 * studio tone) that slides over the previous one with rounded top corners,
 * so every section reads as its own block. Its shapes (deco) sit behind the
 * content and move with the scroll.
 *
 * Two layouts: with `h`, the section is h design units tall on desktop and
 * its content is placed with At (illustrated scenes); without it, the
 * section grows with its content, laid out in a centred Wrap.
 */
export function Section({
  id,
  h,
  tone,
  deco = [],
  backdrop,
  label,
  className = "",
  children,
}: {
  id?: string;
  h?: number;
  tone: Tone;
  deco?: Piece[];
  /** Painted behind the shapes, over the whole sheet (it does not scale with the artboard). */
  backdrop?: ReactNode;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const flow = h === undefined;
  return (
    <section
      id={id}
      className={`ak-sec ak-tone-${tone}${flow ? " ak-sec--flow" : ""} ${className}`}
      style={flow ? undefined : ({ "--sh": h } as CSSProperties)}
      data-scene
      aria-label={label}
    >
      {backdrop}
      {deco.length > 0 && <Deco pieces={deco} />}
      {/* The artboard: on desktop it is scaled to fit the screen (boards.ts);
          on smaller screens it has no box of its own (display: contents). */}
      <div className="ak-artboard">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Header, menu and footer                                             */
/* ------------------------------------------------------------------ */

type NavItem = { label: string; hash?: string; to?: string };
const NAV: NavItem[] = [
  { label: "Ao vivo", hash: "ao-vivo" },
  { label: "Agenda", hash: "agenda" },
  { label: "Cortes", hash: "cortes" },
  { label: "Nossa história", to: "/podcast/sobre" },
  { label: "Patrocinadores", to: "/podcast/patrocinadores" },
  { label: "Contato", to: "/podcast/contato" },
];


function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === "/podcast" || pathname === "/podcast/";
  const [open, setOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const navRef = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const hrefFor = (item: NavItem) => (item.to ? item.to : onHome ? `#${item.hash}` : `/podcast#${item.hash}`);
  const isActive = (item: NavItem) => (item.to ? pathname.startsWith(item.to) : onHome && active === item.hash);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy for the home sections.
  useEffect(() => {
    if (!onHome || typeof IntersectionObserver === "undefined") return;
    // Every home section is watched, so sections without a menu item (the
    // hero, "Em poucas palavras") clear the highlight instead of leaving the
    // last one lit.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".ak-main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome]);

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen((wasOpen) => {
          if (wasOpen) menuBtn.current?.focus();
          return false;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("ak-menu-open", open);
    if (open) panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.documentElement.classList.remove("ak-menu-open");
  }, [open]);

  // The hover bubble that follows the pointer along the links.
  const moveBubble = useCallback((target: HTMLElement | null) => {
    const nav = navRef.current;
    if (!nav) return;
    if (!target) {
      nav.style.setProperty("--bubble-o", "0");
      return;
    }
    nav.style.setProperty("--bubble-x", `${target.offsetLeft}px`);
    nav.style.setProperty("--bubble-w", `${target.offsetWidth}px`);
    nav.style.setProperty("--bubble-o", "1");
  }, []);

  const onNavClick = (event: ReactMouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (item.hash && onHome) {
      event.preventDefault();
      setOpen(false);
      scrollToId(item.hash);
      window.history.replaceState(null, "", `#${item.hash}`);
    } else {
      setOpen(false);
    }
  };

  const renderLink = (item: NavItem, inPanel = false) => {
    const href = hrefFor(item);
    const props = {
      className: `${inPanel ? "ak-panel-link" : "ak-nav-link"}${isActive(item) ? " is-active" : ""}`,
      "aria-current": isActive(item) ? ("page" as const) : undefined,
      onClick: (e: ReactMouseEvent<HTMLAnchorElement>) => onNavClick(e, item),
      onPointerEnter: inPanel ? undefined : (e: ReactPointerEvent<HTMLAnchorElement>) => moveBubble(e.currentTarget),
      onFocus: inPanel ? undefined : (e: ReactFocusEvent<HTMLAnchorElement>) => moveBubble(e.currentTarget),
    };
    return href.startsWith("#") ? (
      <a key={item.label} href={href} {...props}>
        <span>{item.label}</span>
      </a>
    ) : (
      <Link key={item.label} to={href} {...props}>
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* The logo sits on the page's top-left corner and scrolls away with
          the opening section; only the navigation pill stays pinned. */}
      <header className={`ak-top${scrolled ? " is-scrolled" : ""}`}>
        <Link to="/podcast" className="ak-brand" aria-label="Akedah Podcast — início">
          <img className="ak-brand-dark" src={artSrc("logo-brown")} alt="Akedah Podcast" width={520} height={184} />
          <img className="ak-brand-light" src={artSrc("logo-cream")} alt="" width={520} height={184} />
        </Link>
        <div className="ak-bar">
          <div className="ak-pill">
            <nav
              ref={navRef}
              className="ak-nav"
              aria-label="Navegação do podcast"
              onPointerLeave={() => moveBubble(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) moveBubble(null);
              }}
            >
              <span className="ak-nav-bubble" aria-hidden="true" />
              {NAV.map((item) => renderLink(item))}
            </nav>
            <a
              className="ak-pill-yt"
              href={PODCAST_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Canal do Akedah Podcast no YouTube"
            >
              <SocialIcon name="youtube" />
            </a>
            {/* The same switcher as the other two sites: Estúdio Akedah, Podcast, Daniel Silva. */}
            <button
              type="button"
              className="ak-pill-switch"
              aria-haspopup="dialog"
              aria-expanded={switcherOpen}
              aria-label="Alternar entre Estúdio Akedah, Akedah Podcast e Daniel Silva"
              title="Alternar entre Estúdio Akedah, Akedah Podcast e Daniel Silva"
              onClick={() => {
                setOpen(false);
                setSwitcherOpen(true);
              }}
            >
              <span className="ak-pill-switch-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ak-pill-switch-label">Podcast</span>
              <ChevronDown aria-hidden="true" />
            </button>
            <button
              ref={menuBtn}
              type="button"
              className="ak-menu-btn"
              aria-expanded={open}
              aria-controls="ak-menu-panel"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="ak-menu-panel" ref={panelRef} className={`ak-panel${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label="Menu do podcast">{NAV.map((item) => renderLink(item, true))}</nav>
        <div className="ak-panel-social">
          <a href={SOCIAL.youtube.url} target="_blank" rel="noopener noreferrer">
            <SocialIcon name="youtube" /> YouTube
          </a>
          <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer">
            <SocialIcon name="instagram" /> Instagram
          </a>
          <a href={SOCIAL.spotify.url} target="_blank" rel="noopener noreferrer">
            <SocialIcon name="spotify" /> Spotify
          </a>
        </div>
      </div>
      <ProjectSwitcherModal open={switcherOpen} onClose={() => setSwitcherOpen(false)} current="podcast" />
    </>
  );
}

function Footer() {
  return (
    <footer className="ak-foot">
      <div className="ak-foot-inner">
        <div className="ak-foot-row">
          <Link to="/podcast" className="ak-foot-logo" aria-label="Akedah Podcast — início">
            <img src={artSrc("logo-cream")} alt="Akedah Podcast" width={520} height={184} loading="lazy" />
          </Link>
          <p className="ak-foot-tagline">O lugar onde vozes vencedoras se conectam.</p>
          <div className="ak-foot-social">
            <a href={SOCIAL.youtube.url} target="_blank" rel="noopener noreferrer" aria-label="YouTube do Akedah Podcast">
              <SocialIcon name="youtube" />
            </a>
            <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Akedah Podcast">
              <SocialIcon name="instagram" />
            </a>
            <a href={SOCIAL.spotify.url} target="_blank" rel="noopener noreferrer" aria-label="Akedah Podcast no Spotify">
              <SocialIcon name="spotify" />
            </a>
          </div>
        </div>
        <nav className="ak-foot-nav" aria-label="Outras páginas">
          <Link to="/podcast">Início</Link>
          <Link to="/podcast/sobre">Nossa história</Link>
          <Link to="/podcast/patrocinadores">Patrocinadores</Link>
          <Link to="/podcast/contato">Contato</Link>
          <Link to="/">
            Estúdio Akedah <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link to="/daniel-silva">
            Daniel Silva <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
        <p className="ak-foot-legal">© {new Date().getFullYear()} Akedah Podcast, uma produção do Estúdio Akedah.</p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */

export function PodcastShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  usePodcastMotion(rootRef, pathname);
  useBoards(rootRef, pathname);

  useEffect(() => {
    document.body.classList.add("ak-podcast-body");
    return () => document.body.classList.remove("ak-podcast-body");
  }, []);

  // Arriving from another page with a hash (/podcast#calendario).
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToId(hash.slice(1)), 260);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  // In-page anchors glide with the page's smooth scroll.
  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as HTMLElement).closest("a");
    const href = anchor?.getAttribute("href");
    if (!anchor || !href || !href.startsWith("#") || href.length < 2) return;
    if (!document.getElementById(href.slice(1))) return;
    event.preventDefault();
    scrollToId(href.slice(1));
    window.history.replaceState(null, "", href);
  };

  return (
    <div className="ak-site" ref={rootRef} onClickCapture={onClickCapture}>
      <a className="ak-skip" href="#ak-main">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="ak-main" className="ak-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
