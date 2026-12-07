import { useState } from "react";
import { ArrowRight, Instagram, Mail, Plus } from "lucide-react";
import SEO from "@/components/SEO";
import { sponsorsData } from "@/data/podcast-sponsors";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, At, Button, Decor, Line, PodcastShell, Section, Tag } from "@/components/podcast/kit";
import { ClipFan } from "@/components/podcast/media";
import { Stage } from "@/components/podcast/stage";

const SPONSOR_WHATSAPP = `${WHATSAPP_URL}?text=${encodeURIComponent("Olá, tenho interesse em patrocinar o Akedah Podcast.")}`;

export default function PodcastSponsors() {
  const [active, setActive] = useState(0);
  const sponsor = sponsorsData[active];

  return (
    <PodcastShell>
      <SEO
        title="Patrocinadores | Akedah Podcast"
        description="Conheça as marcas que apoiam as conversas do Akedah Podcast e descubra como ser um patrocinador."
      />

      <Section
        id="vitrine"
        h={840}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 730, y: 110, w: 620, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -150, y: -150, w: 360, b: true, r: 20, drift: 70, spin: 24 },
          { s: "stripes", c: "orange", x: 640, y: 130, w: 84, drift: 90, spin: 40, lg: true },
          { s: "dots", c: "flame", x: 1160, y: 130, w: 110, b: true, drift: 60 },
        ]}
      >
        <At x={78} y={176} w={600} className="ak-stack ak-hero-copy">
          <span data-reveal="rise" data-at="0">
            <Tag>Patrocinadores</Tag>
          </span>
          <h1 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Quem dá força</Line> <Line>à conversa.</Line>
          </h1>
          <p className="ak-copy" data-reveal="rise" data-at="0.4">
            Marcas que se conectam com boas histórias.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.55">
            <Button href="#seja-patrocinador">
              Seja um patrocinador <ArrowRight aria-hidden="true" />
            </Button>
            <Button href="#marcas" tone="ghost">
              Ver as marcas
            </Button>
          </div>
        </At>
        <At x={690} y={190} w={630} className="ak-meet" data-reveal="meet" data-at="0.2">
          <Stage art="hosts-sponsors" tail={false} at={0.45} />
          <Art name="hosts-sponsors" eager data-half="l" alt="Apresentadores do Akedah Podcast fechando uma parceria com um aperto de mão" />
          <Art name="hosts-sponsors" eager data-half="r" />
        </At>
        <Decor name="trophy" x={940} y={640} w={46} rot={18} delay={0.9} />
        <Decor name="star" x={1220} y={630} w={78} delay={1} />
      </Section>

      <Section
        id="marcas"
        h={720}
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 700, y: -60, w: 700, drift: 40, spin: 6 },
          { s: "ring", c: "orange", x: 1220, y: 60, w: 84, drift: 80, spin: 30 },
          { s: "blob", c: "orange", x: -60, y: -40, w: 190, b: true, drift: 70, spin: 20 },
        ]}
      >
        <At x={93} y={80} w={760} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Marcas parceiras.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.2">
            Escolha uma marca para ver o que ela faz e como chega até você.
          </p>
        </At>
        <At x={93} y={240} w={1160} className="ak-wide" data-reveal="stagger" data-at="0.3">
          <div className="ak-tiles ak-brand-grid">
            {sponsorsData.map((item, i) => (
              <a
                className="ak-card ak-brand-tile"
                key={item.id}
                href="#detalhes"
                aria-current={active === i ? "true" : undefined}
                onClick={() => setActive(i)}
              >
                <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                <span>{item.titleLine1}</span>
              </a>
            ))}
            <a className="ak-card ak-brand-tile ak-brand-tile--cta" href="#seja-patrocinador">
              <Plus aria-hidden="true" />
              <span>Sua marca pode estar aqui</span>
            </a>
          </div>
        </At>
      </Section>

      <Section
        id="detalhes"
        h={1110}
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 760, y: 20, w: 560, drift: 50, spin: 8 },
          { s: "ribbon", x: -240, y: -70, w: 820, r: 4, drift: 40, lg: true },
          { s: "pebble", c: "brown", x: 1180, y: -150, w: 280, b: true, r: -30, drift: 70, spin: 28 },
        ]}
      >
        <At x={96} y={250} w={620} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Cada marca,</Line> <Line>uma história.</Line>
          </h2>
        </At>
        <At x={96} y={420} w={1150} className="ak-wide" data-reveal="rise" data-at="0.25">
          <nav className="ak-tabs" aria-label="Selecionar patrocinador">
            {sponsorsData.map((item, i) => (
              <button key={item.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                {item.titleLine1}
              </button>
            ))}
          </nav>
        </At>
        <At x={96} y={500} w={1150} className="ak-wide" data-reveal="rise" data-at="0.35">
          <div className="ak-detail ak-detail-card" key={sponsor.id} aria-live="polite">
            <div className="ak-board">
              <img src={sponsor.logo} alt={sponsor.logoAlt} />
            </div>
            <div>
              <h3>{sponsor.titleLine1}</h3>
              <h4>{sponsor.titleLine2}</h4>
              <p className="ak-copy" style={{ marginTop: 14 }}>
                {sponsor.description}
              </p>
              <ul>
                {sponsor.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button href={sponsor.instagramUrl}>
                <Instagram aria-hidden="true" /> Conhecer a marca
              </Button>
            </div>
          </div>
        </At>
        <At x={930} y={130} w={300} className="ak-prop" data-depth="0.15">
          <Art name="icon-youtube" alt="" data-reveal="drop" data-at="0.1" />
        </At>
        <Decor name="star" x={1250} y={340} w={58} delay={0.8} />
      </Section>

      <Section
        id="seja-patrocinador"
        h={760}
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 600, y: 40, w: 700, drift: 50, spin: 8 },
          { s: "ribbon", x: -260, y: 30, w: 820, b: true, r: 4, drift: 50 },
          { s: "stripes", c: "orange", x: 520, y: 80, w: 96, drift: 90, spin: 40, lg: true },
        ]}
      >
        <At x={85} y={130} w={520} className="ak-stack">
          <span data-reveal="rise" data-at="0">
            <Tag>Faça parte</Tag>
          </span>
          <h2 className="ak-display" data-reveal="lines" data-at="0.05">
            <Line>Sua marca.</Line> <Line>Nossa conversa.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.3">
            Conecte sua empresa ao Akedah Podcast. Conheça os formatos de patrocínio, as inserções e as possibilidades de
            parceria.
          </p>
          <div className="ak-actions" data-reveal="rise" data-at="0.4">
            <Button href={SPONSOR_WHATSAPP} tone="brown">
              Falar sobre patrocínio <ArrowRight aria-hidden="true" />
            </Button>
            <Button href={`mailto:${AKEDAH_EMAIL}?subject=Mídia%20Kit%20Akedah`} tone="ghost">
              <Mail aria-hidden="true" /> Solicitar mídia kit
            </Button>
          </div>
        </At>
        <ClipFan x={610} y={90} />
      </Section>
    </PodcastShell>
  );
}
