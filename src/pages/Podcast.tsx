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
import { Art, At, Button, Decor, Line, PodcastShell, FlowSection, Tag } from "@/components/podcast/kit";
import { EPISODE_ID, YOUTUBE, titleCase } from "@/components/podcast/util";
import { ContactSection } from "@/components/podcast/ContactSection";
import { Stage } from "@/components/podcast/stage";

const EPISODE_TITLE = "Akedah Podcast — episódio com Daniel Silva";

function Television({ playing, onPlay, onStop }: { playing: boolean; onPlay: () => void; onStop: () => void }) {
  return (
    <At x={93} y={36} w={707} className="ak-tv" data-reveal="tv" data-at="0.15">
      <Art name="tv" className="ak-tv-body" />
      <div className="ak-tv-screen">
        {playing ? (
          <>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${EPISODE_ID}?autoplay=1&rel=0`}
              title={EPISODE_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <button type="button" className="ak-tv-close" onClick={onStop} aria-label="Fechar episódio">
              <X aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <button type="button" className="ak-tv-poster" onClick={onPlay} aria-label="Reproduzir episódio com Daniel Silva">
              <img src="/akedah/art/tv-poster.webp" alt="" width={772} height={396} loading="lazy" decoding="async" />
              <span className="ak-tv-play" aria-hidden="true">
                <Play fill="currentColor" />
              </span>
            </button>
            <div className="ak-tv-bar">
              <span className="ak-live">
                <i aria-hidden="true" /> Último episódio
              </span>
              <span className="ak-tv-title">com Daniel Silva</span>
              <a href={`https://www.youtube.com/watch?v=${EPISODE_ID}`} target="_blank" rel="noopener noreferrer">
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
      <At x={86} y={418} w={1170} className="ak-wide" data-reveal="rise" data-at="0.4">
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
      <At x={86} y={484} w={1170} className="ak-wide" data-reveal="stagger" data-at="0.5">
        <div className="ak-agenda-grid" key={page}>
          {visible.map((guest, i) => {
            const index = page * 3 + i;
            const portrait = index % 2 === 0 ? "portrait-b" : index % 4 === 1 ? "portrait-a" : "portrait-c";
            return (
              <article className="ak-card ak-agenda-card" key={guest.episode}>
                <Art name={portrait} />
                <div className="ak-agenda-body">
                  <span className="ak-chip">
                    {guest.date.replace(".", " ").toLowerCase()} · {guest.time}
                  </span>
                  <h3>{titleCase(guest.guestName)}</h3>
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
    <PodcastShell segments={[{ from: 0, to: 6000 }]}>
      <SEO
        title="Akedah Podcast | Boas conversas. Novas perspectivas."
        description="Histórias e ideias que conectam. Assista ao Akedah Podcast, acompanhe a agenda, os cortes e os bastidores."
      />

      <FlowSection id="hero" y={[0, 840]} tone="dark" next="light">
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
            alt="Apresentadores do Akedah Podcast conversando ao microfone, envolvidos por uma fita laranja"
            data-reveal="art"
            data-at="0.2"
          />
        </At>
        <At x={648} y={676} w={260} className="ak-cue-wrap ak-on-cream">
          <a href="#destaque" className="ak-cue" data-reveal="fade" data-at="1.1">
            A conversa começa aqui
            <ChevronsDown aria-hidden="true" />
          </a>
        </At>
        <Decor name="key" x={560} y={760} w={62} rot={-35} delay={0.7} />
        <Decor name="trophy" x={952} y={640} w={44} rot={18} delay={0.9} />
        <Decor name="star" x={1218} y={616} w={80} delay={1} depth={0.3} />
      </FlowSection>

      <FlowSection id="destaque" y={[840, 1440]} tone="light" next="dark">
        <At x={842} y={36} w={420} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag dot>Último episódio</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Ao vivo,</Line> <Line>com você.</Line>
          </h2>
        </At>
        <Television playing={playing} onPlay={() => setPlaying(true)} onStop={() => setPlaying(false)} />
        <At x={842} y={236} w={420} as="aside" className="ak-card ak-guest" data-reveal="rise" data-at="0.45" aria-labelledby="ak-guest-name">
          <p className="ak-guest-head">Neste episódio</p>
          <div className="ak-guest-body">
            <div className="ak-avatar">
              <Art name="guest-avatar" alt="Retrato ilustrado de Daniel Silva" />
            </div>
            <div>
              <h3 id="ak-guest-name">Daniel Silva</h3>
              <p>Estrategista de negócios e mentor executivo. Uma conversa sobre posicionamento, governança e construção de autoridade.</p>
            </div>
          </div>
          <Button href="/daniel-silva" size="sm">
            Conhecer o convidado <ArrowRight aria-hidden="true" />
          </Button>
        </At>
        <Decor name="key" x={690} y={530} w={64} rot={25} delay={0.9} />
        <Decor name="star-cut" x={0} y={362} w={150} rot={0} delay={0.6} depth={0.2} />
      </FlowSection>

      <FlowSection id="calendario" y={[1440, 2250]} tone="dark" next="light">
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
        <At x={836} y={-18} w={418} className="ak-prop" data-depth="0.15">
          <Art name="calendar" alt="Calendário ilustrado de 2027 com fones de ouvido" data-reveal="drop" data-at="0.15" />
        </At>
        <Agenda />
        <Decor name="trophy" x={20} y={724} w={36} rot={-20} delay={1} />
        <Decor name="star" x={1250} y={724} w={58} delay={1.1} />
      </FlowSection>

      <FlowSection id="cortes" y={[2250, 2990]} tone="light" next="light">
        <At x={85} y={140} w={520} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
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
        <At x={597} y={123} w={660} h={571} className="ak-clips" data-reveal="fan" data-at="0.1">
          <At x={0} y={289} w={577} className="ak-clip-slot ak-clip-slot--wide" data-fx="0" data-fy="-80" data-fr="6">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Assistir aos cortes com os dois apresentadores">
              <Art name="clip-duo" />
            </a>
          </At>
          <At x={9} y={37} w={278} className="ak-clip-slot" data-fx="150" data-fy="140" data-fr="14">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Assistir aos cortes com a apresentadora">
              <Art name="clip-host" />
            </a>
          </At>
          <At x={360} y={0} w={300} className="ak-clip-slot" data-fx="-170" data-fy="160" data-fr="-14">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Assistir aos cortes com o apresentador">
              <Art name="clip-guest" />
            </a>
          </At>
        </At>
      </FlowSection>

      <FlowSection id="em-poucas-palavras" y={[2990, 3560]} tone="light" next="dark">
        <At x={92} y={66} w={520} className="ak-stack">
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
            <Button href={YOUTUBE}>
              <Youtube aria-hidden="true" /> Assistir no YouTube <ArrowUpRight aria-hidden="true" />
            </Button>
          </span>
        </At>
        <At x={640} y={110} w={640} data-depth="0.1">
          <Stage art="hosts-words" at={0.3} />
          <Art
            name="hosts-words"
            alt="Apresentadora e apresentador conversando diante de um microfone"
            data-reveal="art"
            data-at="0.15"
          />
        </At>
      </FlowSection>

      <FlowSection id="bastidores" y={[3560, 4700]} tone="dark" next="light">
        <At x={110} y={340} w={520} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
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
        <At x={680} y={300} w={570} h={200} className="ak-steps" data-reveal="seq" data-at="0.3" aria-hidden="true">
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
        <At x={770} y={610} w={540} data-depth="0.08">
          <Stage art="backstage" at={0.35} />
          <Art
            name="backstage"
            alt="Bastidores ilustrados: câmera no tripé, luz de estúdio e os apresentadores na mesa de som"
            data-reveal="art-right"
            data-at="0.2"
          />
        </At>
        <Decor name="key-tilt" x={38} y={96} w={94} rot={30} delay={0.6} />
        <Decor name="star" x={1236} y={248} w={86} delay={0.8} />
        <Decor name="trophy" x={24} y={880} w={56} rot={-15} delay={0.9} />
      </FlowSection>

      <FlowSection id="patrocinadores" y={[4700, 5260]} tone="light" next="light">
        <At x={116} y={110} w={520} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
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
        <At x={660} y={96} w={640} className="ak-meet" data-reveal="meet" data-at="0.15">
          <Stage art="hosts-sponsors" at={0.4} />
          <Art name="hosts-sponsors" data-half="l" alt="Apresentadores do Akedah Podcast fechando uma parceria com um aperto de mão" />
          <Art name="hosts-sponsors" data-half="r" />
        </At>
      </FlowSection>

      <ContactSection />
    </PodcastShell>
  );
}
