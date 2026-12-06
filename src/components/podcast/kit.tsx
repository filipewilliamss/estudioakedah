import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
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
import { ArrowUpRight, Instagram, Menu, X, Youtube } from "lucide-react";
import { MASTER_WIDTH, blobBack, blobHero, blobMid, ribbon } from "./flowPaths";
import { usePodcastMotion } from "./motion";
import { ART_SIZE, INSTAGRAM, YOUTUBE, artSrc, scrollToId } from "./util";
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
/* The infinite flow background                                        */
/* ------------------------------------------------------------------ */

export type Segment = { from: number; to: number; mirror?: boolean };
const FlowContext = createContext<Segment[]>([{ from: 0, to: 6113 }]);

export function FlowCanvas({ segments, children }: { segments: Segment[]; children: ReactNode }) {
  return <FlowContext.Provider value={segments}>{children}</FlowContext.Provider>;
}

function FlowBg({ y0, y1 }: { y0: number; y1: number }) {
  const segments = useContext(FlowContext);
  const uid = useId().replace(/:/g, "");
  const placed = useMemo(() => {
    let at = 0;
    return segments.map((segment, index) => {
      const item = { ...segment, at, index };
      at += segment.to - segment.from;
      return item;
    });
  }, [segments]);
  const visible = placed.filter((s) => s.at < y1 && s.at + (s.to - s.from) > y0);
  return (
    <svg
      className="ak-flow-bg"
      viewBox={`0 ${y0} ${MASTER_WIDTH} ${y1 - y0}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}r`} gradientUnits="userSpaceOnUse" x1="720" y1="0" x2="0" y2="960">
          <stop offset="0" stopColor="#f17122" />
          <stop offset="0.38" stopColor="#f98028" />
          <stop offset="0.68" stopColor="#e9621c" />
          <stop offset="1" stopColor="#fa7a25" />
        </linearGradient>
        {visible.map((s) => (
          <clipPath id={`${uid}c${s.index}`} key={s.index}>
            <rect x="0" y={s.from} width={MASTER_WIDTH} height={s.to - s.from} />
          </clipPath>
        ))}
      </defs>
      {visible.map((s) => (
        <g key={s.index} transform={`translate(0 ${s.at - s.from})`}>
          <g clipPath={`url(#${uid}c${s.index})`}>
            <g transform={s.mirror ? `translate(${MASTER_WIDTH} 0) scale(-1 1)` : undefined}>
              <path className="ak-flow-brown" d={blobHero} />
              <path fill={`url(#${uid}r)`} d={ribbon} />
              <path className="ak-flow-brown" d={blobMid} />
              <path className="ak-flow-brown" d={blobBack} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

type Tone = "light" | "dark";

/**
 * A section of the illustrated canvas. On desktop it is a slice [y0, y1]
 * of the page's flow background, so neighbouring sections continue each
 * other's shapes. On smaller screens it falls back to a solid tone with a
 * curved seam into the next section.
 */
export function FlowSection({
  id,
  y,
  tone,
  next,
  label,
  className = "",
  children,
}: {
  id?: string;
  y: [number, number];
  tone: Tone;
  next?: Tone | "footer";
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const [y0, y1] = y;
  return (
    <section
      id={id}
      className={`ak-sec ak-tone-${tone} ${className}`}
      style={{ "--sh": y1 - y0 } as CSSProperties}
      data-scene
      aria-label={label}
    >
      <FlowBg y0={y0} y1={y1} />
      {children}
      {next && next !== tone && <Seam to={next} ribbon={tone === "dark" && next === "light"} />}
    </section>
  );
}

function Seam({ to, ribbon: withRibbon }: { to: Tone | "footer"; ribbon?: boolean }) {
  return (
    <svg className={`ak-seam ak-seam--${to}`} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
      {withRibbon && <path className="ak-seam-ribbon" d="M0 22C70 4 140 44 220 30S340 6 400 20V60H0Z" />}
      <path className="ak-seam-fill" d="M0 34C80 14 150 54 230 40S350 18 400 32V60H0Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Header, menu and footer                                             */
/* ------------------------------------------------------------------ */

type NavItem = { label: string; hash?: string; to?: string };
const NAV: NavItem[] = [
  { label: "Ao vivo", hash: "destaque" },
  { label: "Agenda", hash: "calendario" },
  { label: "Cortes", hash: "cortes" },
  { label: "Bastidores", hash: "bastidores" },
  { label: "Nossa história", to: "/podcast/sobre" },
  { label: "Patrocinadores", to: "/podcast/patrocinadores" },
  { label: "Contato", to: "/podcast/contato" },
];


function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === "/podcast" || pathname === "/podcast/";
  const [open, setOpen] = useState(false);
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
      <header className={`ak-top${scrolled ? " is-scrolled" : ""}`}>
        <div className="ak-pill">
          <Link to="/podcast" className="ak-pill-logo" aria-label="Akedah Podcast — início">
            <img src={artSrc("logo-cream")} alt="Akedah Podcast" width={520} height={184} />
          </Link>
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
            href={YOUTUBE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Canal do Akedah Podcast no YouTube"
          >
            <Youtube aria-hidden="true" />
          </a>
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
      </header>
      <div id="ak-menu-panel" ref={panelRef} className={`ak-panel${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label="Menu do podcast">{NAV.map((item) => renderLink(item, true))}</nav>
        <div className="ak-panel-social">
          <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
            <Youtube aria-hidden="true" /> YouTube
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <Instagram aria-hidden="true" /> Instagram
          </a>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="ak-foot">
      <svg className="ak-foot-wave" viewBox="0 0 1342 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C180 8 330 58 520 36S880 0 1060 22 1270 44 1342 24V70H0Z" />
      </svg>
      <div className="ak-foot-inner">
        <div className="ak-foot-row">
          <Link to="/podcast" className="ak-foot-logo" aria-label="Akedah Podcast — início">
            <img src={artSrc("logo-cream")} alt="Akedah Podcast" width={520} height={184} loading="lazy" />
          </Link>
          <p className="ak-foot-tagline">Boas conversas conectam.</p>
          <div className="ak-foot-social">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Akedah">
              <Instagram aria-hidden="true" />
            </a>
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="YouTube do Akedah">
              <Youtube aria-hidden="true" />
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

export function PodcastShell({ children, segments }: { children: ReactNode; segments: Segment[] }) {
  const { pathname, hash } = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  usePodcastMotion(rootRef, pathname);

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
      <FlowCanvas segments={segments}>
        <main id="ak-main" className="ak-main" tabIndex={-1}>
          {children}
        </main>
      </FlowCanvas>
      <Footer />
    </div>
  );
}
