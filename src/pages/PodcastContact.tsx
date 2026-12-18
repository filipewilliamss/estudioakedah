import { MessageCircle } from "lucide-react";
import SEO from "@/components/SEO";
import { WHATSAPP_URL } from "@/data/services";
import { Art, At, Button, Decor, Heading, Line, PodcastShell, Section, Wrap } from "@/components/podcast/kit";
import { ContactSection } from "@/components/podcast/ContactSection";
import { GuestForm } from "@/components/podcast/forms";
import { SocialLinks } from "@/components/podcast/social";
import { Stage } from "@/components/podcast/stage";

const whats = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

export default function PodcastContact() {
  return (
    <PodcastShell>
      <SEO
        title="Contato | Akedah Podcast"
        description="Fale com a equipe do Akedah Podcast, inscreva-se para ser convidado ou converse sobre patrocínio."
      />
      <ContactSection page />

      <Section
        id="redes"
        tone="sand"
        className="ak-sec--band"
        deco={[{ s: "dots", c: "flame", x: 1200, y: 40, w: 90, b: true, drift: 60, lg: true }]}
      >
        <Wrap>
          <h2 className="ak-band-title" data-reveal="rise" data-at="0">
            Siga o Akedah Podcast
          </h2>
          <div data-reveal="rise" data-at="0.15">
            <SocialLinks />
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

      <Section
        id="estudio"
        h={1000}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: -60, y: 380, w: 720, drift: 50, spin: 8 },
          { s: "pebble", c: "brown", x: 1190, y: 330, w: 260, r: 20, drift: 70, spin: 26 },
          { s: "dots", c: "flame", x: 640, y: 120, w: 100, drift: 60, lg: true },
        ]}
      >
        <At x={96} y={150} w={600} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Estúdio</Line> <Line>de gravação</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.25">
            São Paulo, SP. Câmeras 4K, iluminação de cinema e microfones profissionais.
          </p>
          <p className="ak-lead" data-reveal="rise" data-at="0.35">
            Gravações com horário marcado.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href={whats("Olá, gostaria de agendar uma gravação no estúdio do Akedah Podcast.")}>
              <MessageCircle aria-hidden="true" /> Agendar uma gravação
            </Button>
          </span>
        </At>
        <At x={820} y={150} w={300} className="ak-prop" data-depth="0.15">
          <Art name="calendar-play" alt="" data-reveal="drop" data-at="0.15" />
        </At>
        <At x={90} y={560} w={540} data-depth="0.08">
          <Stage art="backstage" flip at={0.45} />
          <Art
            name="backstage"
            alt="O estúdio ilustrado: câmera no tripé, luz, uma convidada ao microfone e o apresentador na mesa de som"
            data-reveal="art"
            data-at="0.3"
          />
        </At>
        <Decor name="star" x={1000} y={600} w={70} delay={0.8} />
        <Decor name="trophy" x={860} y={720} w={50} rot={-12} delay={0.9} />
      </Section>
    </PodcastShell>
  );
}
