import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  Clock,
  Mic,
  Play,
  X,
  Youtube,
} from "lucide-react";
import SEO from "@/components/SEO";
import { agendaPodcastCards } from "@/data/podcast-agenda";
import { Art, At, Button, Decor, Line, PodcastShell, Section, Tag } from "@/components/podcast/kit";
import { FEATURED, YOUTUBE, titleCase, ytWatch } from "@/components/podcast/util";
import { ContactSection } from "@/components/podcast/ContactSection";
import { ClipFan, YoutubeCounter } from "@/components/podcast/media";
import { Stage } from "@/components/podcast/stage";

function Television({ playing, onPlay, onStop }: { playing: boolean; onPlay: () => void; onStop: () => void }) {
  return (
    <At x={93} y={72} w={707} className="ak-tv" data-reveal="tv" data-at="0.15">
      <Art name="tv" className="ak-tv-body" />
      <div className="ak-tv-screen">
        {playing ? (
          <>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${FEATURED.videoId}?autoplay=1&rel=0`}
              title={FEATURED.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <button type="button" className="ak-tv-close" onClick={onStop} aria-label="Fechar episódio">
              <X aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="ak-tv-poster"
              onClick={onPlay}
              aria-label={`Reproduzir episódio com ${FEATURED.guest.name}`}
            >
              <img src={FEATURED.poster} alt="" width={1280} height={720} loading="lazy" decoding="async" />
              <span className="ak-tv-play" aria-hidden="true">
                <Play fill="currentColor" />
              </span>
            </button>
            <div className="ak-tv-bar">
              <span className="ak-live">
                <i aria-hidden="true" /> Último episódio
              </span>
              <span className="ak-tv-title">com {FEATURED.guest.name}</span>
              <a href={ytWatch(FEATURED.videoId)} target="_blank" rel="noopener noreferrer">
                Abrir no YouTube <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </div>
    </At>
  );
}

function Agenda() {
  const agenda = agendaPodcastCards.flat();
  const pages = Math.ceil(agenda.length / 3);
  const [page, setPage] = useState(0);
  const visible = agenda.slice(page * 3, page * 3 + 3);
  return (
    <>
      <At x={86} y={430} w={1170} className="ak-wide" data-reveal="rise" data-at="0.4">
        <div className="ak-agenda-head">
          <p>Programação ilustrativa do site. Confirme datas e convidados com a equipe.</p>
          <div className="ak-pager">
            <button type="button" aria-label="Convidados anteriores" onClick={() => setPage((page - 1 + pages) % pages)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <span aria-live="polite">
              {page + 1} / {pages}
            </span>
            <button type="button" aria-label="Próximos convidados" onClick={() => setPage((page + 1) % pages)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </At>
      <At x={86} y={496} w={1170} className="ak-wide" data-reveal="stagger" data-at="0.5">
        <div className="ak-agenda-grid" key={page}>
          {visible.map((guest) => {
            const name = titleCase(guest.guestName);
            return (
              <article className="ak-card ak-agenda-card" key={guest.episode}>
                <div className="ak-agenda-photo">
                  <img src={guest.image} alt={`Foto de ${name}`} loading="lazy" decoding="async" />
                </div>
                <div className="ak-agenda-body">
                  <span className="ak-chip">
                    {guest.date.replace(".", " ").toLowerCase()} · {guest.time}
                  </span>
                  <h3>{name}</h3>
                  <p className="ak-agenda-topic">{guest.topic}</p>
                  <p className="ak-agenda-meta">
                    <Mic aria-hidden="true" /> {guest.episode.replace("EP.", "Episódio")}
                    <Clock aria-hidden="true" /> {guest.time}
                  </p>
                  <Button href={guest.link} tone="brown" size="sm">
                    Perguntar no WhatsApp
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </At>
    </>
  );
}

export default function Podcast() {
  const [playing, setPlaying] = useState(false);
  return (
    <PodcastShell>
      <SEO
        title="Akedah Podcast | Boas conversas. Novas perspectivas."
        description="Histórias e ideias que conectam. Assista ao Akedah Podcast, acompanhe a agenda, os cortes e os bastidores."
      />

      <Section
        id="hero"
        h={840}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 770, y: 60, w: 600, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -150, y: -150, w: 360, b: true, r: 20, drift: 70, spin: 24 },
          { s: "stripes", c: "orange", x: 640, y: 118, w: 84, drift: 90, spin: 40, lg: true },
          { s: "dots", c: "flame", x: 1150, y: 120, w: 110, b: true, drift: 60 },
          { s: "blob", c: "orange", x: 1290, y: 470, w: 130, drift: 110, spin: 30 },
        ]}
      >
        <At x={78} y={176} w={600} className="ak-stack ak-hero-copy">
          <h1 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Boas conversas.</Line> <Line>Novas</Line> <Line>perspectivas.</Line>
          </h1>
          <p className="ak-copy" data-reveal="rise" data-at="0.45">
            Histórias e ideias que conectam.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.6">
            <Button href="#destaque" onClick={() => setPlaying(true)}>
              <Play fill="currentColor" aria-hidden="true" /> Assistir ao vivo
            </Button>
            <Button href="#calendario" tone="ghost">
              <CalendarDays aria-hidden="true" /> Ver agenda
            </Button>
          </div>
        </At>
        <At x={730} y={160} w={598} data-depth="0.12">
          <Stage art="hosts-hero" tail={false} at={0.35} />
          <Art
            name="hosts-hero"
            eager
            alt="O apresentador do Akedah Podcast falando ao microfone, envolvido por uma fita laranja"
            data-reveal="art"
            data-at="0.2"
          />
        </At>
        <At x={648} y={662} w={260} className="ak-cue-wrap">
          <a href="#destaque" className="ak-cue" data-reveal="fade" data-at="1.1">
            A conversa começa aqui
            <ChevronsDown aria-hidden="true" />
          </a>
        </At>
        <Decor name="key" x={540} y={650} w={62} rot={-35} delay={0.7} />
      </Section>

      <Section
        id="destaque"
        h={730}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 760, y: 10, w: 660, drift: 40, spin: 6 },
          { s: "ring", c: "orange", x: 30, y: 46, w: 84, drift: 80, spin: 30 },
          { s: "blob", c: "orange", x: -70, y: -40, w: 210, b: true, drift: 70, spin: 20 },
          { s: "stripes", c: "orange", x: 1252, y: 470, w: 110, drift: 90, spin: 40, lg: true },
        ]}
      >
        <At x={842} y={72} w={420} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag dot>Último episódio</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Ao vivo,</Line> <Line>com você.</Line>
          </h2>
        </At>
        <Television playing={playing} onPlay={() => setPlaying(true)} onStop={() => setPlaying(false)} />
        <At x={93} y={548} w={707} className="ak-wide" data-reveal="rise" data-at="0.6" aria-label="Números do canal no YouTube">
          <YoutubeCounter />
        </At>
        <At x={842} y={272} w={420} as="aside" className="ak-card ak-guest" data-reveal="rise" data-at="0.45" aria-labelledby="ak-guest-name">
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
        </At>
      </Section>

      <Section
        id="calendario"
        h={880}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 740, y: -110, w: 600, drift: 50, spin: 8 },
          { s: "ribbon", x: 610, y: 190, w: 760, r: -6, drift: 40, lg: true },
          { s: "pebble", c: "brown", x: 1170, y: -170, w: 280, b: true, r: -30, drift: 70, spin: 28 },
          { s: "dots", c: "flame", x: 40, y: 70, w: 110, drift: 60 },
        ]}
      >
        <At x={96} y={150} w={620} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Agenda</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Marque esse</Line> <Line>encontro.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            As próximas conversas passam por aqui.
          </p>
        </At>
        <At x={860} y={44} w={380} className="ak-prop" data-depth="0.15">
          <Art name="calendar" alt="Calendário ilustrado de 2027 com fones de ouvido" data-reveal="drop" data-at="0.15" />
        </At>
        <Agenda />
      </Section>

      <Section
        id="cortes"
        h={790}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 600, y: 40, w: 700, drift: 50, spin: 8 },
          { s: "ribbon", x: -260, y: 20, w: 820, b: true, r: 4, drift: 50 },
          { s: "stripes", c: "orange", x: 520, y: 80, w: 96, drift: 90, spin: 40, lg: true },
        ]}
      >
        <At x={85} y={150} w={500} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Cortes</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Cortes do</Line> <Line>canal</Line>
          </h2>
          <p className="ak-lead" data-reveal="rise" data-at="0.25">
            Grandes momentos. Direto ao ponto.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.35">
            Os trechos que merecem mais um play.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href={YOUTUBE} tone="brown">
              <Youtube aria-hidden="true" /> Ver cortes no YouTube <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <ClipFan x={610} y={96} />
      </Section>

      <Section
        id="em-poucas-palavras"
        h={640}
        tone="peach"
        deco={[
          { s: "blob", c: "peach", x: 640, y: 30, w: 640, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -130, y: -170, w: 330, b: true, r: 40, drift: 70, spin: 24 },
          { s: "stripes", c: "orange", x: 500, y: 420, w: 120, drift: 90, spin: 40, lg: true },
          { s: "ring", c: "flame", x: 1220, y: 60, w: 90, drift: 80, spin: 30 },
        ]}
      >
        <At x={92} y={110} w={520} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Quadro especial</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Em poucas</Line> <Line>palavras.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            Poucas palavras. Novas perspectivas.
          </p>
          <span data-reveal="rise" data-at="0.4">
            <Button href={YOUTUBE} tone="brown">
              <Youtube aria-hidden="true" /> Assistir no YouTube <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <At x={650} y={130} w={620} data-depth="0.1">
          <Stage art="hosts-words" at={0.3} />
          <Art
            name="hosts-words"
            alt="O apresentador do Akedah Podcast explicando uma ideia ao microfone"
            data-reveal="art"
            data-at="0.15"
          />
        </At>
      </Section>

      <Section
        id="bastidores"
        h={820}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 600, y: 300, w: 780, drift: 40, spin: 6 },
          { s: "ribbon", x: -200, y: -60, w: 860, b: true, r: -2, drift: 50 },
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

      <Section
        id="patrocinadores"
        h={620}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 650, y: 0, w: 640, drift: 50, spin: 8 },
          { s: "pebble", c: "brown", x: -120, y: -180, w: 320, b: true, r: 10, drift: 70, spin: 24 },
          { s: "dots", c: "flame", x: 560, y: 70, w: 100, drift: 60, lg: true },
          { s: "ring", c: "orange", x: 1250, y: 400, w: 90, drift: 80, spin: 30 },
        ]}
      >
        <At x={116} y={120} w={520} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Parcerias</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Conheça nossos</Line> <Line>patrocinadores</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.25">
            Descubra as marcas que fazem parte dessa conversa.
          </p>
          <span data-reveal="rise" data-at="0.35">
            <Button href="/podcast/patrocinadores">
              Conhecer patrocinadores <ArrowRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <At x={690} y={96} w={590} data-depth="0.1">
          <Stage art="hosts-sponsors" at={0.4} />
          <Art
            name="hosts-sponsors"
            alt="O apresentador do Akedah Podcast estendendo a mão para um novo parceiro"
            data-reveal="art"
            data-at="0.15"
          />
        </At>
      </Section>

      <ContactSection />
    </PodcastShell>
  );
}
