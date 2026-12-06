import { useState } from "react";
import { ArrowRight, Instagram, Mail, Plus } from "lucide-react";
import SEO from "@/components/SEO";
import { sponsorsData } from "@/data/podcast-sponsors";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, At, Button, Decor, FlowSection, Line, PodcastShell, Tag } from "@/components/podcast/kit";
import { YOUTUBE } from "@/components/podcast/util";
import { Stage } from "@/components/podcast/stage";

const SPONSOR_WHATSAPP = `${WHATSAPP_URL}?text=${encodeURIComponent("Olá, tenho interesse em patrocinar o Akedah Podcast.")}`;

export default function PodcastSponsors() {
  const [active, setActive] = useState(0);
  const sponsor = sponsorsData[active];

  return (
    <PodcastShell segments={[{ from: 0, to: 3100 }]}>
      <SEO
        title="Patrocinadores | Akedah Podcast"
        description="Conheça as marcas que apoiam as conversas do Akedah Podcast e descubra como ser um patrocinador."
      />

      <FlowSection id="vitrine" y={[0, 840]} tone="dark" next="light">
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
      </FlowSection>

      <FlowSection id="marcas" y={[840, 1440]} tone="light" next="dark">
        <At x={93} y={40} w={760} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Marcas parceiras.</Line>
          </h2>
          <p className="ak-copy" data-reveal="rise" data-at="0.2">
            Escolha uma marca para ver o que ela faz e como chega até você.
          </p>
        </At>
        <At x={93} y={200} w={1160} className="ak-wide" data-reveal="stagger" data-at="0.3">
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
      </FlowSection>

      <FlowSection id="detalhes" y={[1440, 2400]} tone="dark" next="light">
        <At x={96} y={236} w={620} className="ak-stack">
          <h2 className="ak-display" data-reveal="lines" data-at="0">
            <Line>Cada marca,</Line> <Line>uma história.</Line>
          </h2>
        </At>
        <At x={96} y={400} w={1150} className="ak-wide" data-reveal="rise" data-at="0.25">
          <nav className="ak-tabs" aria-label="Selecionar patrocinador">
            {sponsorsData.map((item, i) => (
              <button key={item.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                {item.titleLine1}
              </button>
            ))}
          </nav>
        </At>
        <At x={96} y={480} w={1150} className="ak-wide" data-reveal="rise" data-at="0.35">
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
        <At x={930} y={120} w={300} className="ak-prop" data-depth="0.15">
          <Art name="icon-youtube" alt="" data-reveal="drop" data-at="0.1" />
        </At>
        <Decor name="star" x={1250} y={330} w={58} delay={0.8} />
      </FlowSection>

      <FlowSection id="seja-patrocinador" y={[2400, 3100]} tone="light" next="footer">
        <At x={85} y={110} w={520} className="ak-stack">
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
        <At x={597} y={60} w={660} h={571} className="ak-clips" data-reveal="fan" data-at="0.1">
          <At x={0} y={289} w={577} className="ak-clip-slot ak-clip-slot--wide" data-fx="0" data-fy="-80" data-fr="6">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Ver onde as marcas aparecem: cortes no YouTube">
              <Art name="clip-duo" />
            </a>
          </At>
          <At x={9} y={37} w={278} className="ak-clip-slot" data-fx="150" data-fy="140" data-fr="14">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Cortes com a apresentadora no YouTube">
              <Art name="clip-host" />
            </a>
          </At>
          <At x={360} y={0} w={300} className="ak-clip-slot" data-fx="-170" data-fy="160" data-fr="-14">
            <a className="ak-clip" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Cortes com o apresentador no YouTube">
              <Art name="clip-guest" />
            </a>
          </At>
        </At>
      </FlowSection>
    </PodcastShell>
  );
}
