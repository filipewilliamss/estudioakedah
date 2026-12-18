import type { CSSProperties } from "react";
import { MessageCircle } from "lucide-react";
import SEO from "@/components/SEO";
import { WHATSAPP_URL } from "@/data/services";
import { Art, At, Button, Heading, Line, PodcastShell, Section, Wrap } from "@/components/podcast/kit";
import { GuestForm } from "@/components/podcast/forms";
import { SocialLinks } from "@/components/podcast/social";
import { Stage } from "@/components/podcast/stage";

const whats = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

/*
 * The equipment, named on the studio drawing. On desktop each note sits at
 * x, y (percent of the drawing) with a dashed line (740 x 438 units) to what
 * it names; on smaller screens the notes are a list under the drawing.
 */
const STUDIO_NOTES = [
  { title: "Câmeras 4K", text: "Em vários ângulos", x: 0, y: 4, line: "M62 64C62 80 70 90 86 98" },
  { title: "Microfones profissionais", text: "Voz limpa e encorpada", x: 27, y: -12, line: "M312 -4C320 50 310 110 317 160" },
  { title: "Iluminação de cinema", text: "Montada para cada gravação", x: 71, y: -12, line: "M624 -4C626 4 622 10 612 16" },
];

export default function PodcastContact() {
  return (
    <PodcastShell>
      <SEO
        title="Contato | Akedah Podcast"
        description="Siga o Akedah Podcast, fale com a equipe, inscreva-se para ser convidado ou agende uma gravação no estúdio."
      />
      {/* The page opens on the channels (client request, 2026-12-18) */}
      <Section
        id="redes"
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 760, y: 90, w: 600, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -190, y: -210, w: 320, b: true, r: 20, drift: 70, spin: 24 },
          { s: "star", side: "right", x: 1262, y: 180, w: 60, r: 10, drift: 80, spin: 14, lg: true },
        ]}
      >
        <Wrap className="ak-hero ak-follow">
          <div className="ak-hero-copy">
            <h1 className="ak-display ak-hero-title" data-reveal="lines" data-at="0.05">
              <Line>Siga o</Line> <Line>Akedah Podcast</Line>
            </h1>
            <p className="ak-copy" data-reveal="rise" data-at="0.3">
              Assista, ouça ou fale com a equipe no canal que você já usa.
            </p>
            <div className="ak-follow-links" data-reveal="rise" data-at="0.4">
              <SocialLinks />
            </div>
          </div>
          <div className="ak-hero-art" data-depth="0.12">
            <Stage art="hosts-tchau" at={0.45} />
            <Art
              name="hosts-tchau"
              eager
              alt="O apresentador do Akedah Podcast acenando ao lado do microfone"
              data-reveal="art"
              data-at="0.2"
            />
          </div>
        </Wrap>
      </Section>

      <Section
        id="seja-convidado"
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 700, y: -40, w: 720, drift: 40, spin: 6 },
          { s: "star", side: "right", x: 1262, y: 150, w: 62, r: 10, drift: 80, spin: 14, lg: true },
          { s: "trophy", x: 40, y: 130, w: 54, b: true, r: -10, drift: 70, spin: 10 },
          { s: "key", x: 400, y: 160, w: 76, b: true, r: -25, drift: 70, spin: 12, lg: true },
        ]}
      >
        <Wrap className="ak-signup">
          <div>
            <Heading
              title={
                <>
                  <Line>Quer ser o próximo</Line> <Line>convidado?</Line>
                </>
              }
              lead="O Akedah é aberto a novas histórias. Conte quem você é e o que quer compartilhar."
            />
            <ol className="ak-signup-steps" data-reveal="rise" data-at="0.3" aria-label="Como funciona a inscrição">
              <li>
                <b>1</b>
                <span>Você preenche a inscrição ao lado.</span>
              </li>
              <li>
                <b>2</b>
                <span>A equipe lê sua história e responde pelo WhatsApp.</span>
              </li>
              <li>
                <b>3</b>
                <span>Se combinar com o programa, vocês marcam a data da entrevista.</span>
              </li>
            </ol>
          </div>
          <div className="ak-card ak-contact-form" data-reveal="rise" data-at="0.2">
            <h3 className="ak-form-title">Inscrição para convidado</h3>
            <GuestForm />
          </div>
        </Wrap>
      </Section>

      {/* The studio waiting for its guests, with the equipment named on it */}
      <Section
        id="estudio"
        h={640}
        tone="sand"
        deco={[
          { s: "bean", c: "cream", x: 420, y: 40, w: 980, drift: 50, spin: 5 },
          { s: "key", side: "left", x: 20, y: 480, w: 60, r: -20, drift: 80, spin: 12, lg: true },
          { s: "star", side: "right", x: 1262, y: 330, w: 58, r: 10, drift: 80, spin: 14, lg: true },
        ]}
      >
        <At x={82} y={158} w={400} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Estúdio</Line> <Line>de gravação</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.25">
            O mesmo cenário do podcast, em São Paulo, pronto para gravar o seu programa, uma entrevista ou um vídeo da sua empresa.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.45">
            <Button href={whats("Olá, gostaria de agendar uma gravação no estúdio do Akedah Podcast.")}>
              <MessageCircle aria-hidden="true" /> Agendar uma gravação
            </Button>
            <p className="ak-small">Gravações com horário marcado.</p>
          </div>
        </At>
        <At x={530} y={146} w={740} className="ak-studio-set">
          <Art
            name="estudio-set"
            alt="O estúdio ilustrado: duas poltronas, mesa com microfones, câmera no tripé e luz de estúdio"
            data-reveal="art"
            data-at="0.15"
          />
          <svg className="ak-studio-lines" viewBox="0 0 740 438" aria-hidden="true" focusable="false" data-reveal="wipe" data-at="0.8">
            {STUDIO_NOTES.map((note) => (
              <path key={note.title} d={note.line} />
            ))}
          </svg>
          <ul className="ak-studio-notes" data-reveal="stagger" data-at="0.6" aria-label="Equipamentos do estúdio">
            {STUDIO_NOTES.map((note) => (
              <li key={note.title} style={{ "--nx": note.x, "--ny": note.y } as CSSProperties}>
                <strong>{note.title}</strong>
                <span>{note.text}</span>
              </li>
            ))}
          </ul>
        </At>
      </Section>
    </PodcastShell>
  );
}
