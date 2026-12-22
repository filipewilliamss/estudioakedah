import { useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Pause, Play } from "lucide-react";
import { hasBoard, sponsorAnchor, sponsorsData, sponsorStrip, type Sponsor } from "@/data/podcast-sponsors";
import type { Piece } from "./deco";
import { Art, Button, Section, Wrap } from "./kit";
import { SocialIcon } from "./social";

/*
 * Sponsors keep their own colours: the logos are drawn for a dark ground and
 * run whole, without a frame, on the brown sheets.
 */

/**
 * A moving strip of sponsor logos, like the name plate on a TV desk. It
 * pauses under the pointer and has its own pause button; with reduced motion
 * it stands still.
 *
 * linked: each logo leads to its sponsor's board (on the sponsors page); a
 * sponsor that has no board yet shows its logo without a link.
 */
export function SponsorMarquee({
  label = "Patrocinadores do Akedah Podcast",
  compact = false,
  linked = false,
}: {
  label?: string;
  compact?: boolean;
  linked?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const list = (copy: number) =>
    sponsorStrip.map((sponsor) => {
      const logo = (
        <img
          className="ak-logo"
          src={sponsor.logo}
          alt={sponsor.name}
          loading="eager"
          decoding="async"
        />
      );
      return (
        <li key={`${copy}-${sponsor.id}`} aria-hidden={copy > 0 || undefined}>
          {linked && hasBoard(sponsor) ? (
            <a href={`#${sponsorAnchor(sponsor)}`} tabIndex={copy > 0 ? -1 : undefined}>
              {logo}
            </a>
          ) : (
            logo
          )}
        </li>
      );
    });
  return (
    <div className={`ak-marquee${compact ? " ak-marquee--compact" : ""}`} data-paused={paused || undefined}>
      <div className="ak-marquee-window">
        <ul className="ak-marquee-track" aria-label={label}>
          {list(0)}
          {list(1)}
        </ul>
      </div>
      <button
        type="button"
        className="ak-marquee-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Continuar a faixa de patrocinadores" : "Pausar a faixa de patrocinadores"}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
}

/*
 * The light shape behind each sponsor's illustration: the drawings have dark
 * outlines, so on the brown sheet they need a pale ground. Each board gets
 * its own shape and tone.
 */
const GROUNDS = [
  { tone: "peach", d: "M54 3C79 5 97 25 96 50C95 77 74 97 47 96C21 95 3 74 4 48C5 22 28 1 54 3Z" },
  { tone: "cream", d: "M30 8C50-2 72 10 84 24C98 40 98 64 84 80C70 96 46 100 28 90C10 80 2 60 8 42C12 28 16 15 30 8Z" },
  { tone: "sand", d: "M46 4C70 0 94 14 97 40C100 66 86 92 60 96C34 100 8 88 4 62C0 36 20 8 46 4Z" },
];

/**
 * One sponsor, one board: the logo as the title, what the brand is, what
 * people find there and the way to its site or social profile. Every other
 * board is mirrored (flip).
 */
export function SponsorBoard({ sponsor, index }: { sponsor: Sponsor; index: number }) {
  const flip = index % 2 === 1;
  const ground = GROUNDS[index % GROUNDS.length];
  const { site, social } = sponsor;
  const deco: Piece[] = [
    { s: "blob", c: "brown", x: flip ? 1170 : -270, y: 330, w: 440, drift: 50, spin: 8 },
    { s: (["star", "key", "trophy"] as const)[index % 3], side: flip ? "right" : "left", x: 20, y: 150, w: 58, r: -10, drift: 80, spin: 14, lg: true },
  ];
  return (
    <Section id={sponsorAnchor(sponsor)} tone="brown" className="ak-sec--sponsor" deco={deco}>
      <Wrap>
        <article className={`ak-brand-board${flip ? " ak-brand-board--flip" : ""}`} aria-labelledby={`ak-sp-${sponsor.id}`}>
          <div className="ak-brand-copy">
            <h2 id={`ak-sp-${sponsor.id}`} data-reveal="rise" data-at="0">
              <img
                className="ak-brand-logo"
                src={sponsor.logo}
                alt={sponsor.name}
                decoding="async"
                style={{ "--logo-w": sponsor.logoWidth } as CSSProperties}
              />
            </h2>
            <p className="ak-brand-line" data-reveal="rise" data-at="0.12">
              {sponsor.headline}
            </p>
            <p className="ak-copy" data-reveal="rise" data-at="0.22">
              {sponsor.about}
            </p>
            <ul className="ak-brand-offers" data-reveal="stagger" data-at="0.32" aria-label={`O que você encontra: ${sponsor.name}`}>
              {sponsor.offers.map((offer) => (
                <li key={offer}>{offer}</li>
              ))}
            </ul>
            <div className="ak-actions ak-brand-actions" data-reveal="rise" data-at="0.5">
              {site && (
                <Button href={site.url}>
                  {site.label} {site.url.startsWith("/") ? <ArrowRight aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
                </Button>
              )}
              {social && (
                <Button href={social.url} tone={site ? "ghost" : "orange"}>
                  <SocialIcon name={social.name} /> {social.label}
                </Button>
              )}
              {sponsor.coupon && (
                <a className="ak-brand-coupon" href="#cupons">
                  Ver cupom
                </a>
              )}
            </div>
          </div>
          <div className="ak-brand-scene" data-depth="0.1">
            <svg className={`ak-brand-ground ak-brand-ground--${ground.tone}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false" data-reveal="pop" data-rot="-8" data-at="0.05">
              <path d={ground.d} />
            </svg>
            <Art name={sponsor.art} data-reveal="art" data-at="0.2" />
            {sponsor.owner && (
              <div className="ak-owner" data-reveal="rise" data-at="0.6">
                <img src={sponsor.owner.photo} alt={`Foto de ${sponsor.owner.name}`} loading="lazy" decoding="async" />
                <span>
                  <strong>{sponsor.owner.name}</strong>
                  <small>{sponsor.owner.role}</small>
                </span>
              </div>
            )}
          </div>
        </article>
      </Wrap>
    </Section>
  );
}

/** A coupon is a ticket: press it and its code is copied. */
function Ticket({ code, sponsor }: { code: string; sponsor: string }) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Without clipboard access, select the code so it can be copied by hand.
      const range = document.createRange();
      if (codeRef.current) range.selectNodeContents(codeRef.current);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };
  return (
    <>
      <button type="button" className="ak-ticket" onClick={copy} data-copied={copied || undefined} aria-label={`Copiar o cupom ${code}, ${sponsor}`}>
        <code ref={codeRef}>{code}</code>
        <span className="ak-ticket-stub" aria-hidden="true">
          {copied ? <Check /> : <Copy />}
          {copied ? "Copiado" : "Copiar"}
        </span>
      </button>
      <span className="ak-sr" role="status">
        {copied ? `Cupom ${code} copiado` : ""}
      </span>
    </>
  );
}

/** The coupons, one line each: who gives it, what it gives, the ticket. */
export function CouponList() {
  return (
    <ul className="ak-coupons" data-reveal="stagger" data-at="0.2" aria-label="Cupons dos patrocinadores">
      {sponsorsData.map(
        (sponsor) =>
          sponsor.coupon && (
            <li key={sponsor.id}>
              <img
                className="ak-coupon-logo"
                src={sponsor.logo}
                alt={sponsor.name}
                loading="lazy"
                decoding="async"
              />
              <p>{sponsor.coupon.benefit}</p>
              <Ticket code={sponsor.coupon.code} sponsor={sponsor.name} />
            </li>
          ),
      )}
    </ul>
  );
}
