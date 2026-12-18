import { ArrowRight, Instagram, Mail, MonitorPlay, Radio } from "lucide-react";
import SEO from "@/components/SEO";
import { sponsorAnchor, sponsorsData } from "@/data/podcast-sponsors";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, Button, Heading, Line, PodcastShell, Section, Wrap } from "@/components/podcast/kit";
import { CouponList, SponsorBoard, SponsorMarquee } from "@/components/podcast/sponsors";
import { Stage } from "@/components/podcast/stage";

const SPONSOR_WHATSAPP = `${WHATSAPP_URL}?text=${encodeURIComponent("Olá, tenho interesse em patrocinar o Akedah Podcast.")}`;

const OFFER = [
  { icon: MonitorPlay, title: "No site", text: "Uma seção só da sua marca nesta página, com link e cupom." },
  { icon: Radio, title: "Na transmissão ao vivo", text: "Seu logo na faixa de patrocinadores, logo abaixo da TV Akedah." },
  { icon: Instagram, title: "No Instagram", text: "Menções e conteúdos com a sua marca no perfil do podcast." },
];

/* Every sheet of this page is brown (client request, 2026-12-18). */
export default function PodcastSponsors() {
  return (
    <PodcastShell>
      <SEO
        title="Patrocinadores | Akedah Podcast"
        description="Conheça cada marca que apoia o Akedah Podcast, pegue os cupons de desconto e saiba como divulgar a sua marca."
      />

      <Section
        id="vitrine"
        tone="brown"
        deco={[
          { s: "blob", c: "brown", x: 730, y: 110, w: 620, drift: 50, spin: 10 },
          { s: "key", side: "left", x: 20, y: 470, w: 60, r: -25, drift: 90, spin: 12, lg: true },
          { s: "dots", c: "flame", side: "right", x: 1260, y: 150, w: 60, drift: 60, lg: true },
        ]}
      >
        <Wrap className="ak-hero">
          <div className="ak-hero-copy">
            <h1 className="ak-display ak-hero-title ak-hero-title--fit" data-reveal="lines" data-at="0.05">
              <Line>Patrocinadores</Line> <Line>do Akedah Podcast</Line>
            </h1>
            <p className="ak-hero-lead" data-reveal="rise" data-at="0.35">
              Marcas que apoiam o podcast e têm condições especiais para quem assiste.
            </p>
            <div className="ak-actions" data-reveal="rise" data-at="0.5">
              <Button href={`#${sponsorAnchor(sponsorsData[0])}`}>
                Conhecer as marcas <ArrowRight aria-hidden="true" />
              </Button>
              <Button href="#cupons" tone="ghost">
                Ver cupons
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
        tone="brown"
        className="ak-sec--band"
        deco={[
          { s: "blob", c: "brown", x: -160, y: 250, w: 460, drift: 50, spin: 8 },
          { s: "blob", c: "brown", x: 1080, y: -190, w: 420, drift: 60, spin: -8 },
          { s: "trophy", side: "right", x: 1260, y: 430, w: 54, r: 12, drift: 80, spin: 10, lg: true },
        ]}
      >
        <Wrap>
          <h2 className="ak-band-title" data-reveal="rise" data-at="0">
            Quem já apoia o Akedah
          </h2>
          <div className="ak-marquee-row" data-reveal="rise" data-at="0.15">
            <SponsorMarquee linked />
            <Button href="#seja-patrocinador">
              Seja um patrocinador <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </Wrap>
      </Section>

      {/* One board for each sponsor */}
      {sponsorsData.map((sponsor, i) => (
        <SponsorBoard key={sponsor.id} sponsor={sponsor} index={i} />
      ))}

      <Section
        id="cupons"
        tone="brown"
        deco={[
          { s: "blob", c: "brown", x: -60, y: 60, w: 560, drift: 40, spin: 8 },
          { s: "star", side: "right", x: 1262, y: 440, w: 58, r: 10, drift: 80, spin: 14, lg: true },
        ]}
      >
        <Wrap className="ak-coupons-wrap">
          <div className="ak-coupons-head">
            <Heading
              title={
                <>
                  <Line>Cupons para</Line> <Line>quem assiste</Line>
                </>
              }
              lead="Toque no cupom para copiar o código e use direto com a marca."
            />
            <div className="ak-coupons-art" data-depth="0.12">
              <Art name="cupons" data-reveal="pop" data-rot="-14" data-at="0.35" />
            </div>
          </div>
          <CouponList />
        </Wrap>
      </Section>

      <Section
        id="seja-patrocinador"
        tone="brown"
        deco={[
          { s: "blob", c: "brown", x: 1060, y: -170, w: 460, drift: 50, spin: 8 },
          { s: "key", side: "left", x: 20, y: 150, w: 60, r: 20, drift: 90, spin: 14, lg: true },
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
                <Button href={SPONSOR_WHATSAPP}>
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
