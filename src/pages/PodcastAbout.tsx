import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Art, At, Button, Decor, FlowSection, Line, PodcastShell, Tag } from "@/components/podcast/kit";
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

/* The story page runs on the master flow mirrored: the brown arrives from
   the right, so text and illustrations swap sides compared with home. */
export default function PodcastAbout() {
  return (
    <PodcastShell segments={[{ from: 0, to: 3530, mirror: true }]}>
      <SEO title="Nossa história | Akedah Podcast" description="Conheça a história, o estúdio e a apresentação do Akedah Podcast." />

      <FlowSection y={[0, 840]} tone="dark" next="light">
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
        <At x={30} y={170} w={630} data-depth="0.12">
          <Stage art="hosts-words" flip tail={false} at={0.35} />
          <Art
            name="hosts-words"
            eager
            alt="Apresentadora e apresentador do Akedah Podcast conversando diante de um microfone"
            data-reveal="art"
            data-at="0.2"
          />
        </At>
        <Decor name="star" x={70} y={640} w={70} delay={0.9} />
        <Decor name="trophy" x={392} y={620} w={44} rot={15} delay={1} />
      </FlowSection>

      <FlowSection id="estrutura" y={[840, 1640]} tone="light" next="dark">
        <At x={112} y={44} w={530} className="ak-stack">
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
        <At x={700} y={150} w={560} data-depth="0.1">
          <Stage art="backstage" at={0.3} />
          <Art
            name="backstage"
            alt="Bastidores ilustrados do estúdio: câmera, luz e a mesa de som"
            data-reveal="art-right"
            data-at="0.15"
          />
        </At>
        <At x={80} y={612} w={1182} className="ak-wide" data-reveal="stagger" data-at="0.5">
          <ul className="ak-tiles" aria-label="Equipamentos do estúdio">
            {specs.map(([title, text]) => (
              <li className="ak-card ak-tile ak-spec" key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </At>
      </FlowSection>

      <FlowSection id="manifesto" y={[1640, 2250]} tone="dark" next="light">
        <At x={110} y={40} w={330} className="ak-prop" data-depth="0.15">
          <Art name="icon-chat" alt="" data-reveal="drop" data-at="0.1" />
        </At>
        <At x={560} y={110} w={690} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>O que representa</Line> <Line>o podcast?</Line>
          </h2>
          <blockquote className="ak-quote" data-reveal="rise" data-at="0.35">
            O Akedah Podcast é o ponto de encontro entre o campo de batalha empresarial e a autoridade em vídeo. Aqui não há
            teorias vazias: apenas quem vive o negócio e entrega valor real.
          </blockquote>
        </At>
        <Decor name="key" x={150} y={420} w={70} rot={20} delay={0.7} />
        <Decor name="star" x={330} y={300} w={56} delay={0.8} />
      </FlowSection>

      <FlowSection id="linha-do-tempo" y={[2250, 2990]} tone="light" next="light">
        <At x={120} y={24} w={330} className="ak-prop" data-depth="0.15">
          <Art name="calendar" alt="" data-reveal="drop" data-at="0.15" />
        </At>
        <At x={700} y={120} w={560} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Da primeira bancada</Line> <Line>à grande audiência.</Line>
          </h2>
        </At>
        <At x={80} y={420} w={1182} className="ak-wide" data-reveal="stagger" data-at="0.35">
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
      </FlowSection>

      <FlowSection id="apresentacao" y={[2990, 3530]} tone="light" next="footer">
        <At x={170} y={20} w={330} className="ak-prop" data-depth="0.1">
          <Art name="clip-guest" alt="Daniel Silva ilustrado ao microfone" data-reveal="art-left" data-at="0.15" />
        </At>
        <Decor name="star" x={520} y={50} w={60} delay={0.8} />
        <At x={700} y={24} w={560} className="ak-stack">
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
      </FlowSection>
    </PodcastShell>
  );
}
