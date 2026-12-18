import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Pause, Play, Youtube } from "lucide-react";
import SEO from "@/components/SEO";
import { Art, At, Button, Decor, Heading, Line, PodcastShell, Section, Tag, Wrap } from "@/components/podcast/kit";
import { ContactSection } from "@/components/podcast/ContactSection";
import { ClipFan, YoutubeCounter, type FanCard } from "@/components/podcast/media";
import { Television } from "@/components/podcast/live";
import { HeroSlider } from "@/components/podcast/hero";
import { dayLabel, interviews, liveNow, nextInterview, timeLabel, useNow, weekLabel, when } from "@/components/podcast/schedule";
import { SponsorMarquee } from "@/components/podcast/sponsors";
import { CUTS, CUTS_CHANNEL, FEATURED, GUEST_FORM, PODCAST_CHANNEL, YOUTUBE, ytWatch } from "@/components/podcast/util";
import { Stage } from "@/components/podcast/stage";

const WORDS_PLAYLIST = `${PODCAST_CHANNEL.url}/search?query=${encodeURIComponent("em poucas palavras")}`;

/** "Em poucas palavras": stills of the guests laughing at the quick questions. */
const WORDS_CARDS: FanCard[] = CUTS.slice(0, 3).map((cut, i) => ({
  id: cut.videoId,
  n: 3,
  pos: [56, 47, 45][i],
  guest: cut.guest,
  href: ytWatch(cut.videoId),
}));

/** Canal de cortes: other moments, so no still repeats the one above. */
const CUT_CARDS: FanCard[] = [
  { id: FEATURED.videoId, n: 3, pos: 38, guest: FEATURED.guest.name, href: CUTS_CHANNEL },
  { id: CUTS[1].videoId, n: 1, pos: 58, guest: CUTS[1].guest, href: CUTS_CHANNEL },
  { id: CUTS[2].videoId, n: 2, pos: 45, guest: CUTS[2].guest, href: CUTS_CHANNEL },
];

/** The three doors under the next interview, each with its own illustration. */
const DOORS = [
  {
    art: "door-about",
    title: "O que é o Akedah Podcast?",
    text: "Um programa de entrevistas ao vivo com quem constrói negócios e histórias de superação.",
    cta: "Conhecer nossa história",
    href: "/podcast/sobre",
    accent: false,
  },
  {
    art: "door-guest",
    title: "Quer contar sua história no Akedah?",
    text: "O programa é aberto a novas histórias. Faça sua inscrição e a equipe fala com você.",
    cta: "Quero ser convidado",
    href: GUEST_FORM,
    accent: true,
  },
  {
    art: "door-sponsor",
    title: "Divulgue sua marca no Akedah",
    text: "Sua marca no site, na transmissão ao vivo e no Instagram do podcast.",
    cta: "Seja um patrocinador",
    href: "/podcast/patrocinadores#seja-patrocinador",
    accent: false,
  },
];

const ROTATE_MS = 6500;
const LEAVE_MS = 420;

function reducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The four interviews, two at a time: this week's pair, then next week's.
 * The pair slides out and the other slides in on its own; the week buttons
 * switch by hand and the pause button stops the turn.
 */
function Agenda({ now }: { now: number }) {
  const weeks = interviews.slice(0, 4).reduce<{ label: string; items: typeof interviews }[]>((all, item) => {
    const label = weekLabel(item, now);
    const group = all.find((g) => g.label === label);
    if (group) group.items.push(item);
    else all.push({ label, items: [item] });
    return all;
  }, []);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  const go = (next: number) => {
    if (next === index || leaving) return;
    if (reducedMotion()) {
      setIndex(next);
      return;
    }
    setLeaving(true);
    window.setTimeout(() => {
      setIndex(next);
      setLeaving(false);
    }, LEAVE_MS);
  };

  useEffect(() => {
    if (paused || held || weeks.length < 2 || reducedMotion()) return;
    const id = window.setTimeout(() => go((index + 1) % weeks.length), ROTATE_MS);
    return () => window.clearTimeout(id);
  });

  const week = weeks[Math.min(index, weeks.length - 1)];
  return (
    <div
      className="ak-agenda"
      data-reveal="rise"
      data-at="0.3"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
    >
      <div className="ak-agenda-switch">
        {weeks.map((w, i) => (
          <button key={w.label} type="button" aria-pressed={i === index} onClick={() => go(i)}>
            {w.label}
          </button>
        ))}
        <button
          type="button"
          className="ak-agenda-pause"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Continuar a troca automática da agenda" : "Pausar a troca automática da agenda"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
      <ul className={`ak-agenda-pair${leaving ? " is-leaving" : ""}`} key={week.label} aria-label={week.label} aria-live="polite">
        {week.items.map((item) => (
          <li className="ak-card ak-agenda-card" key={item.start}>
            <div className="ak-agenda-photo">
              <img src={item.photo} alt={`Foto de ${item.guest}`} width={640} height={800} loading="lazy" decoding="async" />
            </div>
            <div className="ak-agenda-body">
              <span className="ak-chip">
                <CalendarDays aria-hidden="true" /> {dayLabel(item)}, às {timeLabel(item)}
              </span>
              <h3>{item.guest}</h3>
              <p className="ak-agenda-topic">{item.topic}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Podcast() {
  const [playing, setPlaying] = useState(false);
  const now = useNow();
  const next = nextInterview(now);
  const live = liveNow(now);
  const watch = () => setPlaying(true);

  return (
    <PodcastShell>
      <SEO
        title="Akedah Podcast | Entrevistas ao vivo com vozes vencedoras"
        description="Seja bem-vindo ao Akedah Podcast: entrevistas ao vivo, transmitidas aqui no site. Veja a agenda, assista aos cortes e conheça os patrocinadores."
      />

      {/* Boas-vindas */}
      <Section
        id="inicio"
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 770, y: 60, w: 600, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -190, y: -230, w: 360, b: true, r: 20, drift: 70, spin: 24 },
          { s: "star", x: 645, y: 122, w: 70, r: -8, drift: 90, spin: 14, lg: true },
          { s: "dots", c: "flame", x: 1180, y: 120, w: 110, b: true, drift: 60 },
          { s: "trophy", x: 1265, y: 470, w: 56, r: 12, drift: 110, spin: 10 },
        ]}
      >
        <HeroSlider now={now} live={live} next={next} onWatch={watch} />
        <Decor name="key" x={540} y={650} w={62} rot={-35} delay={0.7} />
      </Section>

      {/* TV Akedah Podcast */}
      <Section
        id="ao-vivo"
        h={905}
        tone="brown"
        deco={[
          { s: "bean", c: "brown", x: 760, y: 10, w: 660, drift: 40, spin: 6 },
          { s: "key", x: 24, y: 44, w: 84, r: -30, drift: 80, spin: 12, lg: true },
          { s: "trophy", x: 30, y: 430, w: 52, r: -10, drift: 70, spin: 10 },
          { s: "star", x: 1262, y: 520, w: 70, r: 10, drift: 90, spin: 14, lg: true },
        ]}
      >
        {/* Right column: the title on the TV's top line, the episode's guest on its bottom line. */}
        <At x={760} y={110} w={500} h={460} className="ak-tv-col">
          <div className="ak-stack">
            <h2 className="ak-display ak-display--sm" data-reveal="lines" data-at="0">
              <Line>TV Akedah Podcast:</Line> <Line>assista ao vivo</Line>
            </h2>
            <p className="ak-copy" data-reveal="rise" data-at="0.25">
              A transmissão acontece aqui mesmo, no site. Aperte o play: não precisa abrir o YouTube.
            </p>
          </div>
          {live ? (
            <aside className="ak-card ak-guest" data-reveal="rise" data-at="0.45" aria-labelledby="ak-guest-name">
              <p className="ak-guest-head">No ar agora</p>
              <div className="ak-guest-body">
                <div className="ak-avatar">
                  <img src={live.photo} alt={`Foto de ${live.guest}`} width={640} height={800} loading="lazy" />
                </div>
                <div>
                  <h3 id="ak-guest-name">{live.guest}</h3>
                  <p>{live.topic}</p>
                </div>
              </div>
              <Button href="#ao-vivo" size="sm" onClick={watch}>
                <Play fill="currentColor" aria-hidden="true" /> Assistir agora
              </Button>
            </aside>
          ) : (
            <aside className="ak-card ak-guest" data-reveal="rise" data-at="0.45" aria-labelledby="ak-guest-name">
              <p className="ak-guest-head">Neste episódio</p>
              <div className="ak-guest-body">
                <div className="ak-avatar">
                  <img src={FEATURED.guest.photo} alt={`Foto de ${FEATURED.guest.name}`} width={360} height={360} loading="lazy" />
                </div>
                <div>
                  <h3 id="ak-guest-name">{FEATURED.guest.name}</h3>
                  <p>{FEATURED.guest.bio}</p>
                </div>
              </div>
              <Button href={FEATURED.guest.link} size="sm">
                {FEATURED.guest.cta} <ArrowUpRight aria-hidden="true" />
              </Button>
            </aside>
          )}
        </At>
        {/* The TV: 690 wide (736 tall), so its legs run from y≈671 to y≈748. */}
        <At x={-80} y={12} w={690} className="ak-tv-wrap ak-at--bleed-left" data-reveal="tv" data-at="0.15">
          <Television now={now} playing={playing} onPlay={watch} onStop={() => setPlaying(false)} />
        </At>
        {/* "Patrocinadores:" centred between the TV's legs */}
        <At x={-80} y={709} w={690} className="ak-tv-legs-label ak-at--bleed-left" data-reveal="rise" data-at="0.5">
          <p className="ak-tv-sponsors-title">Patrocinadores:</p>
        </At>
        {/* the logo strip and the subscriber counter share one row */}
        <At x={-29} y={752} w={660} h={84} className="ak-wide ak-tv-row ak-at--bleed-left" data-reveal="rise" data-at="0.55">
          <div className="ak-tv-sponsors">
            <SponsorMarquee label="Patrocinadores da transmissão" compact bare />
          </div>
        </At>
        <At x={760} y={752} w={500} h={84} className="ak-wide ak-tv-counter ak-tv-row" data-reveal="rise" data-at="0.6" role="group" aria-label="Números do canal no YouTube">
          <YoutubeCounter />
        </At>
      </Section>

      {/* As quatro portas de entrada */}
      <Section
        id="comece"
        h={960}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 600, y: 20, w: 760, drift: 40, spin: 6 },
          { s: "pebble", c: "brown", x: -140, y: -160, w: 320, b: true, r: 18, drift: 70, spin: 24 },
          { s: "dots", c: "flame", side: "left", x: 20, y: 120, w: 80, drift: 60, lg: true },
          { s: "trophy", side: "left", x: 20, y: 380, w: 56, r: -10, drift: 80, spin: 10, lg: true },
          { s: "star", side: "right", x: 1262, y: 400, w: 66, r: 10, drift: 80, spin: 14, lg: true },
        ]}
      >
        <At x={85} y={120} w={500} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Comece por aqui</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Por onde</Line> <Line>começar?</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            Assista, conheça a história, conte a sua ou divulgue sua marca. Escolha o seu caminho.
          </p>
        </At>

        <At x={640} y={80} w={620} as="article" className="ak-card ak-poster" data-reveal="rise" data-at="0.2" aria-labelledby="ak-next-name">
          <div className="ak-poster-photo">
            <img src={next.photo} alt={`Foto de ${next.guest}`} width={640} height={800} loading="lazy" decoding="async" />
          </div>
          <div className="ak-poster-body">
            <Tag dot className="ak-poster-tag">
              {live ? "Ao vivo agora" : "Próxima entrevista"}
            </Tag>
            <h3 id="ak-next-name">{next.guest}</h3>
            <p className="ak-poster-topic">{next.topic}</p>
            <p className="ak-poster-when">
              <span>
                <CalendarDays aria-hidden="true" /> {dayLabel(next)}
              </span>
              <span>
                <Clock aria-hidden="true" /> {timeLabel(next)}, de Brasília
              </span>
            </p>
            <div className="ak-actions">
              <Button href="#ao-vivo" size="sm" onClick={live ? watch : undefined}>
                <Play fill="currentColor" aria-hidden="true" /> {live ? "Assistir agora" : "Assistir aqui no site"}
              </Button>
              <Button href="#agenda" size="sm" tone="ghost">
                Ver agenda
              </Button>
            </div>
          </div>
        </At>
        <Decor name="key" x={480} y={440} w={62} rot={-30} delay={0.9} />

        <At x={85} y={552} w={1175} className="ak-wide ak-doors-row" data-reveal="seq" data-at="0.35">
          {DOORS.map((door) => (
            <article className={`ak-card ak-door2${door.accent ? " ak-door2--accent" : ""}`} key={door.title} data-seq="">
              <span className="ak-door2-art" aria-hidden="true">
                <Art name={door.art} />
              </span>
              <h3>{door.title}</h3>
              <p>{door.text}</p>
              <Button href={door.href} tone="brown" size="sm">
                {door.cta} <ArrowRight aria-hidden="true" />
              </Button>
            </article>
          ))}
        </At>
      </Section>
      {/* Agenda */}
      <Section
        id="agenda"
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 760, y: -110, w: 600, drift: 50, spin: 8 },
          { s: "pebble", c: "brown", x: 1170, y: -170, w: 280, b: true, r: -30, drift: 70, spin: 28 },
          { s: "dots", c: "flame", x: 40, y: 70, w: 110, drift: 60, lg: true },
        ]}
      >
        <Wrap className="ak-wrap--narrow">
          <Heading title="Agenda de entrevistas" lead="As próximas conversas ao vivo, transmitidas aqui no site." center />
          <Agenda now={now} />
        </Wrap>
        {/* above the guest cards (they start ~195u down the board), never behind them */}
        <Decor name="calendar-play" x={1068} y={-78} w={262} rot={8} depth={0.15} delay={0.3} />
      </Section>

      {/* Em poucas palavras: the fan on the left, the words on the right */}
      <Section
        id="em-poucas-palavras"
        h={790}
        tone="peach"
        deco={[
          { s: "blob", c: "peach", x: 40, y: 40, w: 680, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: 1200, y: -170, w: 330, b: true, r: 40, drift: 70, spin: 24 },
          { s: "star", side: "left", x: 10, y: 530, w: 60, r: -8, drift: 90, spin: 14, lg: true },
          { s: "key", x: 1205, y: 120, w: 84, r: 30, drift: 80, spin: 12 },
        ]}
      >
        <At x={800} y={150} w={470} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Quadro especial</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Em poucas</Line> <Line>palavras</Line>
          </h2>
          <p className="ak-lead" data-reveal="rise" data-at="0.25">
            Perguntas rápidas, respostas sem filtro e bom humor.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.35">
            O convidado responde na hora, em uma palavra ou uma frase. Tem resposta séria, tem polêmica e tem muita risada.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href={WORDS_PLAYLIST} tone="brown">
              <Play fill="currentColor" aria-hidden="true" /> Assistir ao quadro <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <ClipFan x={70} y={96} cards={WORDS_CARDS} label="Em poucas palavras" linkLabel="Assistir no YouTube: Em poucas palavras" />
      </Section>

      {/* Canal de cortes: the words on the left, the fan on the right */}
      <Section
        id="cortes"
        h={790}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 600, y: 40, w: 700, drift: 50, spin: 8 },
          { s: "star", x: 525, y: 85, w: 70, r: 8, drift: 90, spin: 14, lg: true },
          { s: "dots", c: "flame", x: 40, y: 90, w: 100, b: true, drift: 60, lg: true },
        ]}
      >
        <At x={85} y={150} w={500} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Canal de cortes</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Cortes do</Line> <Line>canal</Line>
          </h2>
          <p className="ak-lead" data-reveal="rise" data-at="0.25">
            Os melhores momentos, em vídeos curtos.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.35">
            Trechos rápidos das entrevistas. Os episódios completos ficam na TV Akedah, aqui no site.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href={CUTS_CHANNEL} tone="brown">
              Ir para o canal de cortes <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <ClipFan x={610} y={96} cards={CUT_CARDS} label="Canal de cortes" linkLabel="Assistir no canal de cortes" />
      </Section>

      {/* Bastidores: brought back on 2026-12-17, as it was before the 14/12 review */}
      <Section
        id="bastidores"
        h={820}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 600, y: 300, w: 780, drift: 40, spin: 6 },
          { s: "blob", c: "brown", x: 1230, y: -50, w: 200, r: 10, drift: 70, spin: 26 },
          { s: "dots", c: "flame", x: 520, y: 90, w: 100, drift: 60, lg: true },
        ]}
      >
        <At x={110} y={190} w={500} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Bastidores</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Bastidores</Line>
          </h2>
          <p className="ak-lead" data-reveal="rise" data-at="0.2">
            A conversa começa antes do play.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            Entre câmeras, ajustes e boas risadas.
          </p>
          <span data-reveal="rise" data-at="0.4">
            <Button href={YOUTUBE}>
              <Youtube aria-hidden="true" /> Ver bastidores no YouTube <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <At x={690} y={70} w={570} h={200} className="ak-steps" data-reveal="seq" data-at="0.3" aria-hidden="true">
          <At x={0} y={0} w={570} h={200} className="ak-dashes-wrap" data-reveal="wipe" data-at="0.6">
            <svg className="ak-dashes" viewBox="0 0 570 200" width="100%" height="100%">
              <path d="M128 58C140 18 172 8 200 34" />
              <path d="M368 40C410 14 442 30 452 82" />
            </svg>
          </At>
          <At x={3} y={54} w={168} data-seq="">
            <Art name="icon-stopwatch" className="ak-step" />
          </At>
          <At x={191} y={12} w={176} data-seq="">
            <Art name="icon-chat" className="ak-step" />
          </At>
          <At x={390} y={77} w={173} data-seq="">
            <Art name="icon-youtube" className="ak-step" />
          </At>
        </At>
        <At x={680} y={370} w={590} data-depth="0.08">
          <Stage art="backstage" at={0.35} />
          <Art
            name="backstage"
            alt="Bastidores ilustrados: câmera no tripé, luz de estúdio, uma convidada ao microfone e o apresentador na mesa de som"
            data-reveal="art-right"
            data-at="0.2"
          />
        </At>
        <Decor name="key-tilt" x={40} y={96} w={94} rot={30} delay={0.6} />
        <Decor name="trophy" x={560} y={560} w={50} rot={-15} delay={0.9} />
      </Section>

      {/* Patrocinadores */}
      <Section
        id="patrocinadores"
        tone="brown"
        deco={[
          { s: "blob", c: "brown", x: 900, y: -60, w: 520, drift: 50, spin: 8 },
          { s: "key", x: 1240, y: 300, w: 84, r: -30, drift: 80, spin: 12, lg: true },
          { s: "dots", c: "flame", x: 40, y: 60, w: 100, b: true, drift: 60, lg: true },
        ]}
      >
        <Wrap>
          <div className="ak-sponsors-head ak-sponsors-head--scene">
            <div className="ak-sponsors-intro">
              <Heading
                title="Patrocinadores do Akedah Podcast"
                lead="Marcas que apoiam o podcast. Várias têm cupom de desconto para quem assiste."
              />
              <div data-reveal="rise" data-at="0.3">
                <Button href="/podcast/patrocinadores" tone="ghost">
                  Ver patrocinadores e cupons
                </Button>
              </div>
            </div>
            <div className="ak-sponsors-scene" data-depth="0.1">
              <Stage art="hosts-sponsors" at={0.3} />
              <Art
                name="hosts-sponsors"
                alt="O apresentador do Akedah Podcast estendendo a mão para um novo parceiro"
                data-reveal="art-right"
                data-at="0.2"
              />
            </div>
          </div>
          <div className="ak-marquee-row" data-reveal="rise" data-at="0.35">
            <SponsorMarquee bare />
            <Button href="/podcast/patrocinadores#seja-patrocinador">
              Seja um patrocinador <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </Wrap>
      </Section>

      <ContactSection />
    </PodcastShell>
  );
}
