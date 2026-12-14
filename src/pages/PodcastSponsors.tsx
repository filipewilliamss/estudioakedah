import { ArrowRight, Instagram, Mail, MonitorPlay, Plus, Radio } from "lucide-react";
import SEO from "@/components/SEO";
import { sponsorsData } from "@/data/podcast-sponsors";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, Button, Heading, Line, PodcastShell, Section, Wrap } from "@/components/podcast/kit";
import { SponsorCard, SponsorMarquee } from "@/components/podcast/sponsors";
import { Stage } from "@/components/podcast/stage";

const SPONSOR_WHATSAPP = `${WHATSAPP_URL}?text=${encodeURIComponent("Olá, tenho interesse em patrocinar o Akedah Podcast.")}`;

const OFFER = [
  { icon: MonitorPlay, title: "No site", text: "Sua marca na faixa de patrocinadores e um cartão com cupom nesta página." },
  { icon: Radio, title: "Na transmissão ao vivo", text: "Seu logo na faixa de apoio, logo abaixo do player da TV Akedah." },
  { icon: Instagram, title: "No Instagram", text: "Menções e conteúdos com a sua marca no perfil do podcast." },
];

export default function PodcastSponsors() {
  return (
    <PodcastShell>
      <SEO
        title="Patrocinadores | Akedah Podcast"
        description="Conheça as marcas que apoiam o Akedah Podcast, pegue os cupons de desconto e saiba como divulgar a sua marca."
      />

      <Section
        id="vitrine"
        tone="cream"
        deco={[
          { s: "blob", c: "sand", x: 730, y: 110, w: 620, drift: 50, spin: 10 },
          { s: "pebble", c: "brown", x: -150, y: -150, w: 360, b: true, r: 20, drift: 70, spin: 24 },
          { s: "dots", c: "flame", x: 1160, y: 130, w: 110, b: true, drift: 60, lg: true },
        ]}
      >
        <Wrap className="ak-hero">
          <div className="ak-hero-copy">
            <h1 className="ak-display ak-hero-title" data-reveal="lines" data-at="0.05">
              <Line>Patrocinadores do</Line> <Line>Akedah Podcast</Line>
            </h1>
            <p className="ak-hero-lead" data-reveal="rise" data-at="0.35">
              Marcas que apoiam o podcast e têm condições especiais para quem assiste.
            </p>
            <div className="ak-actions" data-reveal="rise" data-at="0.5">
              <Button href="#marcas">
                Ver marcas e cupons <ArrowRight aria-hidden="true" />
              </Button>
              <Button href="#seja-patrocinador" tone="ghost">
                Seja um patrocinador
              </Button>
            </div>
          </div>
          <div className="ak-hero-art" data-depth="0.12">
            <Stage art="hosts-sponsors" at={0.45} />
            <Art
              name="hosts-sponsors"
              eager
              alt="O apresentador do Akedah Podcast estendendo a mão para um novo parceiro"
              data-reveal="art"
              data-at="0.2"
            />
          </div>
        </Wrap>
      </Section>

      <Section
        id="apoio"
        tone="studio"
        className="ak-sec--band"
        deco={[{ s: "blob", c: "brown", x: 1080, y: -60, w: 320, drift: 50, spin: 12 }]}
      >
        <Wrap>
          <h2 className="ak-band-title" data-reveal="rise" data-at="0">
            Quem já apoia o Akedah
          </h2>
          <div className="ak-marquee-row" data-reveal="rise" data-at="0.15">
            <SponsorMarquee />
            <Button href="#seja-patrocinador">
              Seja um patrocinador <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </Wrap>
      </Section>

      <Section
        id="marcas"
        tone="paper"
        deco={[
          { s: "bean", c: "cream", x: 700, y: -60, w: 700, drift: 40, spin: 6 },
          { s: "ring", c: "orange", x: 1220, y: 60, w: 84, drift: 80, spin: 30, lg: true },
        ]}
      >
        <Wrap>
          <Heading
            title="Marcas e cupons"
            lead="Copie o cupom e use direto com a marca. Os links levam ao Instagram e ao WhatsApp de cada uma."
          />
          <div className="ak-sponsor-grid" data-reveal="stagger" data-at="0.25">
            {sponsorsData.map((sponsor) => (
              <SponsorCard key={sponsor.id} sponsor={sponsor} />
            ))}
            <a className="ak-sponsor ak-sponsor--cta" href="#seja-patrocinador">
              <span className="ak-sponsor-cta-plus" aria-hidden="true">
                <Plus />
              </span>
              <strong>Sua marca pode estar aqui</strong>
              <span>Apareça no site, na transmissão ao vivo e no Instagram do podcast.</span>
              <span className="ak-btn ak-btn--orange ak-btn--sm">
                Seja um patrocinador <ArrowRight aria-hidden="true" />
              </span>
            </a>
          </div>
        </Wrap>
      </Section>

      <Section
        id="seja-patrocinador"
        tone="sand"
        deco={[
          { s: "blob", c: "cream", x: 600, y: 40, w: 700, drift: 50, spin: 8 },
          { s: "stripes", c: "orange", x: 520, y: 80, w: 96, drift: 90, spin: 40, lg: true },
        ]}
      >
        <Wrap>
          <div className="ak-offer">
            <div>
              <Heading
                title={
                  <>
                    <Line>Divulgue sua marca</Line> <Line>no Akedah Podcast</Line>
                  </>
                }
                lead="Seja um patrocinador e apareça para quem assiste no site, na transmissão ao vivo e no Instagram."
              />
              <div className="ak-actions" data-reveal="rise" data-at="0.35">
                <Button href={SPONSOR_WHATSAPP} tone="brown">
                  Quero patrocinar <ArrowRight aria-hidden="true" />
                </Button>
                <Button href={`mailto:${AKEDAH_EMAIL}?subject=Mídia%20Kit%20Akedah`} tone="ghost">
                  <Mail aria-hidden="true" /> Pedir o mídia kit
                </Button>
              </div>
            </div>
            <ul className="ak-offer-list" data-reveal="stagger" data-at="0.3" aria-label="Onde sua marca aparece">
              {OFFER.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Section>


    </PodcastShell>
  );
}
