import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Art, At, Button, Decor, Heading, Line, PodcastShell, Section, Tag, Wrap } from "@/components/podcast/kit";
import { Stage } from "@/components/podcast/stage";
import danielPortrait from "@/assets/daniel/daniel-hero-youtube.jpg";

/* What each symbol means, from the identity manual (page "Símbolos"). */
const SYMBOLS = [
  {
    art: "trophy",
    name: "O troféu",
    text: "Reflete a vitória, a superação e as conquistas, pessoais e coletivas, que o podcast quer incentivar em quem ouve e em quem participa.",
  },
  {
    art: "star",
    name: "A estrela",
    text: "Evoca inspiração, propósito e destaque. Simboliza a relevância do projeto e sua contribuição positiva para os debates e as reflexões.",
  },
  {
    art: "key",
    name: "A chave",
    text: "Representa a virada de chave que as conversas e reflexões do podcast provocam: novas perspectivas e mudanças reais para convidados e público.",
  },
];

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
          { s: "key", x: 600, y: 650, w: 84, r: -25, drift: 90, spin: 12, lg: true },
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
            O Akedah Podcast é um programa de entrevistas transmitido ao vivo aqui no site. Daniel Silva conversa com
            empresários, líderes e pessoas que venceram desafios, para que essas histórias inspirem quem assiste.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.55">
            <Button href="/podcast#ao-vivo">
              Assistir ao vivo <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </At>
        <At x={40} y={190} w={620} data-depth="0.12">
          <Stage art="hosts-words" flip at={0.35} />
          <Art
            name="hosts-words"
            eager
            alt="O apresentador do Akedah Podcast explicando uma ideia ao microfone"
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
          { s: "star", x: 1225, y: 80, w: 66, r: 10, drift: 80, spin: 14 },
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
          { s: "trophy", x: 420, y: 470, w: 54, r: 12, drift: 90, spin: 10, lg: true },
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

      {/* The identity's three symbols and what they stand for (identity manual, "Símbolos") */}
      <Section
        id="simbolos"
        tone="brown"
        deco={[
          { s: "blob", c: "brown", x: 980, y: -80, w: 460, drift: 50, spin: 8 },
          { s: "dots", c: "flame", x: 60, y: 130, w: 100, drift: 60, lg: true },
        ]}
      >
        <Wrap>
          <Heading
            title="Os símbolos do Akedah"
            lead="O troféu, a estrela e a chave aparecem em tudo o que o podcast publica. Eles não substituem o logotipo: reforçam os valores do projeto."
            center
          />
          <ul className="ak-symbols" data-reveal="stagger" data-at="0.25" aria-label="Os três símbolos do Akedah Podcast">
            {SYMBOLS.map((symbol) => (
              <li className="ak-card ak-symbol" key={symbol.art}>
                <span className="ak-symbol-art">
                  <Art name={symbol.art} />
                </span>
                <h3>{symbol.name}</h3>
                <p>{symbol.text}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>

      <Section
        id="linha-do-tempo"
        h={860}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 60, y: -60, w: 520, drift: 50, spin: 8 },
          { s: "dots", c: "flame", x: 1180, y: 300, w: 110, drift: 60, lg: true },
        ]}
      >
        <At x={120} y={50} w={330} className="ak-prop" data-depth="0.15">
          <Art name="calendar-play" alt="" data-reveal="drop" data-at="0.15" />
        </At>
        {/* two lines at every width: the title needs 718 units at full size */}
        <At x={530} y={128} w={732} className="ak-stack">
          <h2 className="ak-display ak-display--two-lines" data-reveal="lines" data-at="0">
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
          { s: "trophy", side: "right", x: 1245, y: 130, w: 54, r: -10, drift: 80, spin: 10 },
        ]}
      >
        <At x={170} y={70} w={360} className="ak-prop" data-depth="0.1">
          <div className="ak-portrait" data-reveal="photo" data-at="0.15">
            <img src={danielPortrait} alt="Daniel Silva, apresentador do Akedah Podcast" width={768} height={1376} loading="lazy" decoding="async" />
          </div>
        </At>
        {/* The illustrated Daniel, back as a sticker on the photo's corner (2026-12-17) */}
        <At x={420} y={330} w={230} z={3} className="ak-prop ak-sticker-art" data-depth="0.2">
          <Art name="clip-guest" alt="Daniel Silva ilustrado ao microfone" data-reveal="pop" data-rot={6} data-at="0.5" />
        </At>
        <Decor name="star" x={586} y={90} w={60} delay={0.8} />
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
