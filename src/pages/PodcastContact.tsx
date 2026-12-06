import { ArrowUpRight, Mail, MessageCircle, Mic, Music2, Youtube, Instagram, BadgeDollarSign } from "lucide-react";
import SEO from "@/components/SEO";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, At, Button, Decor, FlowSection, Line, PodcastShell } from "@/components/podcast/kit";
import { INSTAGRAM, YOUTUBE } from "@/components/podcast/util";
import { ContactSection } from "@/components/podcast/ContactSection";
import { Stage } from "@/components/podcast/stage";

const whats = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

const channels = [
  {
    icon: BadgeDollarSign,
    name: "Comercial & patrocínios",
    text: "Converse sobre parcerias, inserções publicitárias e formatos para sua marca.",
    href: whats("Olá, tenho interesse em patrocinar o Akedah Podcast."),
    cta: "Falar sobre patrocínio",
  },
  {
    icon: Mic,
    name: "Pautas & convidados",
    text: "Tem uma história para compartilhar ou uma sugestão de convidado? Vamos conversar.",
    href: whats("Olá, gostaria de sugerir uma pauta ou convidado para o Akedah Podcast."),
    cta: "Sugerir convidado",
  },
  {
    icon: Mail,
    name: "Mídia kit & propostas",
    text: AKEDAH_EMAIL,
    href: `mailto:${AKEDAH_EMAIL}?subject=Mídia%20Kit%20Akedah`,
    cta: "Solicitar mídia kit",
  },
  {
    icon: Youtube,
    name: "YouTube",
    text: "Episódios completos, cortes e transmissões do Akedah Podcast.",
    href: YOUTUBE,
    cta: "Acessar canal",
  },
  {
    icon: Instagram,
    name: "Instagram",
    text: "Bastidores, novidades do estúdio e os próximos encontros.",
    href: INSTAGRAM,
    cta: "Acessar perfil",
  },
  {
    icon: Music2,
    name: "Spotify & áudio",
    text: "Encontre o Akedah Podcast na sua plataforma de áudio.",
    href: "https://open.spotify.com",
    cta: "Abrir Spotify",
  },
];

/* Contact runs on the closing slice of the master flow, then continues into
   the big brown wave of the master's middle. */
export default function PodcastContact() {
  return (
    <PodcastShell segments={[{ from: 5260, to: 6000 }, { from: 970, to: 2820 }]}>
      <SEO
        title="Contato | Akedah Podcast"
        description="Entre em contato para sugerir pautas, participar do Akedah Podcast ou conversar sobre patrocínios."
      />
      <ContactSection page y={[0, 800]} />

      <FlowSection id="canais" y={[800, 1600]} tone="light" next="dark">
        <At x={90} y={70} w={700} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Fale direto</Line> <Line>com a equipe.</Line>
          </h2>
        </At>
        <At x={86} y={250} w={1170} className="ak-wide" data-reveal="stagger" data-at="0.2">
          <ul className="ak-tiles ak-channels">
            {channels.map(({ icon: Icon, ...item }) => (
              <li className="ak-card ak-tile" key={item.name}>
                <span className="ak-tile-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <Button href={item.href} tone="brown" size="sm">
                  {item.cta} <ArrowUpRight aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </At>
        <Decor name="key" x={900} y={120} w={70} rot={-25} delay={0.5} />
      </FlowSection>

      <FlowSection id="estudio" y={[1600, 2590]} tone="dark" next="footer">
        <At x={96} y={36} w={600} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Estúdio</Line> <Line>de gravação.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.25">
            São Paulo, SP. Setup multicâmera 4K HDR, iluminação cinematográfica e microfones broadcast.
          </p>
          <p className="ak-lead" data-reveal="rise" data-at="0.35">
            Gravações com agendamento prévio.
          </p>
          <span data-reveal="rise" data-at="0.45">
            <Button href={whats("Olá, gostaria de agendar uma gravação no estúdio do Akedah Podcast.")}>
              <MessageCircle aria-hidden="true" /> Agendar uma gravação
            </Button>
          </span>
        </At>
        <At x={800} y={30} w={400} className="ak-prop" data-depth="0.15">
          <Art name="calendar" alt="Calendário ilustrado com fones de ouvido" data-reveal="drop" data-at="0.15" />
        </At>
        <At x={80} y={500} w={520} data-depth="0.08">
          <Stage art="backstage" flip at={0.45} />
          <Art
            name="backstage"
            alt="O estúdio ilustrado: câmera no tripé, luz e os apresentadores na mesa de som"
            data-reveal="art"
            data-at="0.3"
          />
        </At>
        <Decor name="star" x={1180} y={560} w={70} delay={0.8} />
        <Decor name="trophy" x={980} y={700} w={50} rot={-12} delay={0.9} />
      </FlowSection>
    </PodcastShell>
  );
}
