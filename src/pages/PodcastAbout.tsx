import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Art, At, Button, Decor, Line, PodcastShell, Section, Tag } from "@/components/podcast/kit";
import { Stage } from "@/components/podcast/stage";

const steps = [
  ["O primeiro episódio", "O Akedah Podcast nasce com o propósito de levar conversas comerciais sem rodeios para o ecossistema empresarial."],
  ["Evolução técnica & 4K", "Implementação de setup multicâmera 4K HDR, microfones Shure SM7B broadcast e acústica de isolamento profissional."],
  ["Grandes líderes", "Entrevistas com executivos, empresários e especialistas que geram resultados concretos no mercado."],
  ["Ecossistema de cortes", "Produção de cortes verticais para YouTube, Instagram, TikTok e Spotify."],
  ["Autoridade consolidada", "Uma trajetória de gravações transformando conhecimento em autoridade e novos negócios para convidados e marcas."],
];

const specs = [
  ["Shure SM7B", "Áudio broadcast"],
  ["4K HDR", "Multicâmera"],
  ["Cortes ágeis", "Reels & Shorts"],
  ["Ao vivo", "Transmissão"],
];

/* The story page opens with the illustration on the left and the text on the
   right, the mirror of the home page. */
export default function PodcastAbout() {
  return (
    <PodcastShell>
      <SEO title="Nossa história | Akedah Podcast" description="Conheça a história, o estúdio e a apresentação do Akedah Podcast." />

      <Section
        h={840}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: -40, y: 90, w: 640, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: 1190, y: -160, w: 320, b: true, r: -20, drift: 70, spin: 24 },
          { s: "stripes", c: "orange", x: 600, y: 640, w: 90, drift: 90, spin: 40, lg: true },
          { s: "dots", c: "flame", x: 1180, y: 130, w: 110, drift: 60 },
        ]}
      >
        <At x={700} y={188} w={560} className="ak-stack ak-hero-copy">
          <span data-reveal="rise" data-at="0">
            <Tag>Akedah Podcast</Tag>
          </span>
          <h1 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Nossa</Line> <Line>história.</Line>
          </h1>
          <p className="ak-copy" data-reveal="rise" data-at="0.4">
            Um encontro de histórias, ideias e novas perspectivas. Conversas profundas com grandes realizadores, em um
            espaço feito para ouvir e compartilhar.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.55">
            <Button href="/podcast#destaque">
              Conhecer os episódios <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </At>
        <At x={40} y={190} w={620} data-depth="0.12">
          <Stage art="hosts-words" flip tail={false} at={0.35} />
          <Art
            name="hosts-words"
            eager
            alt="Apresentadora e apresentador do Akedah Podcast conversando diante de um microfone"
            data-reveal="art"
            data-at="0.2"
          />
        </At>
        <Decor name="star" x={80} y={640} w={70} delay={0.9} />
        <Decor name="trophy" x={420} y={640} w={44} rot={15} delay={1} />
      </Section>

      <Section
        id="estrutura"
        h={830}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 620, y: 60, w: 760, drift: 40, spin: 6 },
          { s: "ribbon", x: -260, y: 120, w: 760, b: true, r: 6, drift: 50 },
          { s: "ring", c: "orange", x: 1240, y: 40, w: 84, drift: 80, spin: 30 },
        ]}
      >
        <At x={112} y={90} w={530} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Infraestrutura de gravação</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Estrutura</Line> <Line>do podcast.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            Nossa mesa de gravação conta com microfones Shure SM7B broadcast com processamento dinâmico em tempo real,
            garantindo voz limpa, encorpada e presença para o ouvinte.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.4">
            Sistema multicâmera 4K HDR, iluminação cinematográfica sob medida e ilhas dedicadas à extração de cortes para
            redes sociais.
          </p>
        </At>
        <At x={700} y={170} w={560} data-depth="0.1">
          <Stage art="backstage" at={0.3} />
          <Art
            name="backstage"
            alt="Bastidores ilustrados do estúdio: câmera, luz e a mesa de som"
            data-reveal="art-right"
            data-at="0.15"
          />
        </At>
        <At x={80} y={610} w={1182} className="ak-wide" data-reveal="stagger" data-at="0.5">
          <ul className="ak-tiles" aria-label="Equipamentos do estúdio">
            {specs.map(([title, text]) => (
              <li className="ak-card ak-tile ak-spec" key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </At>
      </Section>

      <Section
        id="manifesto"
        h={640}
        tone="peach"
        deco={[
          { s: "blob", c: "peach", x: 40, y: 20, w: 460, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: 1200, y: -30, w: 240, r: 30, drift: 70, spin: 24 },
          { s: "stripes", c: "orange", x: 400, y: 470, w: 100, drift: 90, spin: 40, lg: true },
        ]}
      >
        <At x={110} y={80} w={330} className="ak-prop" data-depth="0.15">
          <Art name="icon-chat" alt="" data-reveal="drop" data-at="0.1" />
        </At>
        <At x={560} y={130} w={690} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>O que representa</Line> <Line>o podcast?</Line>
          </h2>
          <blockquote className="ak-quote" data-reveal="rise" data-at="0.35">
            O Akedah Podcast é o ponto de encontro entre o campo de batalha empresarial e a autoridade em vídeo. Aqui não há
            teorias vazias: apenas quem vive o negócio e entrega valor real.
          </blockquote>
        </At>
        <Decor name="key" x={150} y={460} w={70} rot={20} delay={0.7} />
        <Decor name="star" x={330} y={340} w={56} delay={0.8} />
      </Section>

      <Section
        id="linha-do-tempo"
        h={860}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 60, y: -60, w: 520, drift: 50, spin: 8 },
          { s: "ribbon", x: 640, y: 40, w: 760, r: -4, drift: 40, lg: true },
          { s: "dots", c: "flame", x: 1180, y: 300, w: 110, drift: 60, lg: true },
        ]}
      >
        <At x={120} y={50} w={330} className="ak-prop" data-depth="0.15">
          <Art name="calendar" alt="" data-reveal="drop" data-at="0.15" />
        </At>
        <At x={700} y={150} w={560} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Da primeira bancada</Line> <Line>à grande audiência.</Line>
          </h2>
        </At>
        <At x={80} y={440} w={1182} className="ak-wide" data-reveal="stagger" data-at="0.35">
          <ol className="ak-tiles ak-timeline" aria-label="Linha do tempo do podcast">
            {steps.map(([title, text], i) => (
              <li className="ak-card ak-tile" key={title}>
                <span className="ak-tile-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </At>
      </Section>

      <Section
        id="apresentacao"
        h={640}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 110, y: 40, w: 460, drift: 50, spin: 8 },
          { s: "pebble", c: "brown", x: -110, y: -60, w: 260, b: true, r: 20, drift: 70, spin: 24 },
          { s: "ring", c: "orange", x: 1240, y: 80, w: 84, drift: 80, spin: 30 },
        ]}
      >
        <At x={170} y={70} w={330} className="ak-prop" data-depth="0.1">
          <Art name="clip-guest" alt="Daniel Silva ilustrado ao microfone" data-reveal="art-left" data-at="0.15" />
        </At>
        <Decor name="star" x={520} y={90} w={60} delay={0.8} />
        <At x={700} y={80} w={560} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Apresentação</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Daniel Silva.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.25">
            Com vivência no centro das decisões comerciais e estratégicas de negócios, Daniel Silva conduz cada episódio
            extraindo insights práticos, desafios superados e metodologias que funcionam.
          </p>
          <p className="ak-copy" data-reveal="rise" data-at="0.35">
            Mais do que um podcast de entrevistas, um espaço de mentoria aberta para líderes que buscam escalar suas
            operações com clareza.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href="/daniel-silva" tone="brown">
              Conhecer Daniel <ArrowRight aria-hidden="true" />
            </Button>
          </span>
        </At>
      </Section>
    </PodcastShell>
  );
}
