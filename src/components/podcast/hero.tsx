import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays, Pause, Play } from "lucide-react";
import { Art, Button, Line, Wrap } from "./kit";
import { LiveBadge } from "./live";
import { when, type Interview } from "./schedule";
import { Stage } from "./stage";
import { GUEST_FORM } from "./util";

/*
 * The home's opening: four boards that take turns every few seconds, one for
 * each kind of visitor (welcome, watch live, be a guest, be a sponsor). The
 * "Ao vivo aqui no site" badge stays on top of all of them.
 *
 * The first board enters with the page's own entrance (motion.ts); after
 * that, boards slide out to the left and in from the right (podcast.css,
 * .ak-slides[data-moved]). The turn pauses under the pointer or keyboard
 * focus, with the pause button, and with reduced motion.
 */

const SLIDE_MS = 4000;
const LEAVE_MS = 520;

type Slide = {
  key: string;
  /** the dot's name for people using a screen reader */
  name: string;
  title: ReactNode;
  lead: string;
  copy: string;
  actions: ReactNode;
  art: ReactNode;
};

function reducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The next guest on the screen of the vintage TV. */
function TvWithGuest({ guest }: { guest: Interview }) {
  return (
    <div className="ak-hero-tv">
      <div className="ak-tv-screen">
        <img src={guest.photo} alt="" width={640} height={800} decoding="async" />
      </div>
      <Art name="tv-classica" className="ak-tv-body" alt={`TV antiga mostrando ${guest.guest}, a próxima entrevistada`} />
    </div>
  );
}

export function HeroSlider({
  now,
  live,
  next,
  onWatch,
}: {
  now: number;
  live?: Interview;
  next: Interview;
  onWatch: () => void;
}) {
  const slides: Slide[] = [
    {
      key: "boas-vindas",
      name: "Boas-vindas",
      title: (
        <>
          <Line>Seja bem‑vindo ao</Line> <Line>Akedah Podcast</Line>
        </>
      ),
      lead: "O lugar onde vozes vencedoras se conectam.",
      copy: "Entrevistas ao vivo com empresários, líderes e pessoas que transformaram a própria história. Apresentação de Daniel Silva.",
      actions: (
        <>
          <Button href="#ao-vivo" onClick={live ? onWatch : undefined}>
            <Play fill="currentColor" aria-hidden="true" /> Assistir ao vivo aqui
          </Button>
          <Button href="#agenda" tone="ghost">
            <CalendarDays aria-hidden="true" /> Ver agenda
          </Button>
        </>
      ),
      art: (
        <div className="ak-hero-art ak-hero-host">
          <Stage art="host-photo" at={0.35} />
          <Art
            name="host-photo"
            eager
            alt="Daniel Silva, apresentador do Akedah Podcast, sorrindo e falando ao microfone"
            data-reveal="art"
            data-at="0.2"
          />
        </div>
      ),
    },
    {
      key: "ao-vivo",
      name: "Assista ao vivo",
      title: (
        <>
          <Line>Assista ao vivo</Line> <Line>aqui no site</Line>
        </>
      ),
      lead: live ? `Ao vivo agora com ${live.guest}.` : `Próxima entrevista: ${next.guest}.`,
      copy: live
        ? "A transmissão já começou. Aperte o play na TV Akedah, sem precisar abrir o YouTube."
        : `${when(next)}. A transmissão passa na TV Akedah, aqui mesmo, sem precisar abrir o YouTube.`,
      actions: (
        <>
          <Button href="#ao-vivo" onClick={live ? onWatch : undefined}>
            <Play fill="currentColor" aria-hidden="true" /> Ir para a TV Akedah
          </Button>
          <Button href="#agenda" tone="ghost">
            <CalendarDays aria-hidden="true" /> Ver agenda
          </Button>
        </>
      ),
      art: (
        <div className="ak-hero-art ak-hero-art--tv">
          <TvWithGuest guest={live ?? next} />
        </div>
      ),
    },
    {
      key: "convidado",
      name: "Seja o próximo convidado",
      title: (
        <>
          <Line>Sua história pode</Line> <Line>ser a próxima</Line>
        </>
      ),
      lead: "O Akedah é aberto a novas histórias.",
      copy: "Conte quem você é e o que quer compartilhar. A equipe lê cada inscrição e responde pelo WhatsApp.",
      actions: (
        <>
          <Button href={GUEST_FORM}>
            Quero ser convidado <ArrowRight aria-hidden="true" />
          </Button>
          <Button href="/podcast/sobre" tone="ghost">
            Conhecer o podcast
          </Button>
        </>
      ),
      art: (
        <div className="ak-hero-art ak-hero-art--scene">
          <Stage art="hosts-hero" at={0} />
          <Art name="hosts-hero" alt="O apresentador do Akedah Podcast falando ao microfone, de fones laranja" />
        </div>
      ),
    },
    {
      key: "patrocinio",
      name: "Seja um patrocinador",
      title: (
        <>
          <Line>Divulgue sua marca</Line> <Line>no Akedah Podcast</Line>
        </>
      ),
      lead: "No site, na transmissão ao vivo e no Instagram.",
      copy: "Patrocinadores aparecem para quem assiste e oferecem cupons de desconto exclusivos.",
      actions: (
        <>
          <Button href="/podcast/patrocinadores#seja-patrocinador">
            Seja um patrocinador <ArrowRight aria-hidden="true" />
          </Button>
          <Button href="/podcast/patrocinadores" tone="ghost">
            Ver patrocinadores
          </Button>
        </>
      ),
      art: (
        <div className="ak-hero-art ak-hero-art--scene">
          <Stage art="hosts-sponsors" at={0} />
          <Art name="hosts-sponsors" alt="O apresentador do Akedah Podcast estendendo a mão para um novo parceiro" />
        </div>
      ),
    },
  ];

  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [moved, setMoved] = useState(false);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const timer = useRef<number>();

  const go = (target: number) => {
    if (target === index) return;
    window.clearTimeout(timer.current);
    setMoved(true);
    setLeaving(index);
    setIndex(target);
    timer.current = window.setTimeout(() => setLeaving(null), LEAVE_MS);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const running = !paused && !held && !reducedMotion();
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => go((index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  });

  return (
    <Wrap className="ak-hero ak-hero--slider">
      <div className="ak-hero-badge" data-reveal="rise" data-at="0">
        <LiveBadge now={now} />
      </div>
      <div
        className="ak-slides"
        data-moved={moved || undefined}
        aria-roledescription="carrossel"
        aria-label="Destaques do Akedah Podcast"
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
      >
        {slides.map((slide, i) => {
          const active = i === index;
          const state = active ? " is-active" : i === leaving ? " is-leaving" : "";
          const Title = i === 0 ? "h1" : "h2";
          // Only the first board takes part in the page's entrance.
          const reveal = (kind: string, at: number) => (i === 0 ? { "data-reveal": kind, "data-at": at } : {});
          return (
            <div
              key={slide.key}
              className={`ak-slide${state}`}
              role="group"
              aria-roledescription="destaque"
              aria-label={`${i + 1} de ${slides.length}: ${slide.name}`}
              aria-hidden={!active || undefined}
              {...(!active ? { inert: "" } : {})}
            >
              <div className="ak-hero-copy">
                <Title className="ak-display ak-hero-title" {...reveal("lines", 0.08)}>
                  {slide.title}
                </Title>
                <p className="ak-hero-lead" {...reveal("rise", 0.4)}>
                  {slide.lead}
                </p>
                <p className="ak-copy" {...reveal("rise", 0.5)}>
                  {slide.copy}
                </p>
                <div className="ak-actions" {...reveal("rise", 0.6)}>
                  {slide.actions}
                </div>
              </div>
              {slide.art}
            </div>
          );
        })}
      </div>
      <div className="ak-slider-nav" data-reveal="rise" data-at="0.75" data-running={running || undefined}>
        {slides.map((slide, i) => (
          <button
            key={slide.key}
            type="button"
            className="ak-slider-dot"
            aria-label={`Mostrar destaque ${i + 1}: ${slide.name}`}
            aria-current={i === index || undefined}
            onClick={() => go(i)}
          >
            <span key={i === index ? `on-${index}` : "off"} />
          </button>
        ))}
        <button
          type="button"
          className="ak-slider-pause"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Continuar a troca automática dos destaques" : "Pausar a troca automática dos destaques"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
    </Wrap>
  );
}
