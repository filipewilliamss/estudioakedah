import { useRef, useState, type CSSProperties } from "react";
import { Check, Copy, Pause, Play } from "lucide-react";
import { sponsorsData, type Sponsor } from "@/data/podcast-sponsors";
import { SocialIcon } from "./social";

/*
 * Sponsors keep their own colours: every logo sits on a plate dark or light
 * enough for it (see `plate` in the data), never recoloured to match the
 * site.
 */

export function Plate({ sponsor, className = "", eager = false }: { sponsor: Sponsor; className?: string; eager?: boolean }) {
  return (
    <span className={`ak-plate ak-plate--${sponsor.plate} ${className}`}>
      <img src={sponsor.logo} alt={sponsor.name} loading={eager ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}

/**
 * A moving strip of sponsor logos, like the name plate on a TV desk. It
 * pauses under the pointer and has its own pause button; with reduced motion
 * it stands still.
 *
 * bare: on a dark ground the logos run on their own, whole, without plates
 * (every logo is drawn for a dark background).
 */
export function SponsorMarquee({
  label = "Patrocinadores do Akedah Podcast",
  compact = false,
  bare = false,
}: {
  label?: string;
  compact?: boolean;
  bare?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const list = (copy: number) =>
    sponsorsData.map((sponsor) => (
      <li key={`${copy}-${sponsor.id}`} aria-hidden={copy > 0 || undefined}>
        {bare ? (
          <img
            className="ak-logo"
            src={sponsor.logo}
            alt={sponsor.name}
            loading="eager"
            decoding="async"
            style={sponsor.stripScale ? ({ "--logo-scale": sponsor.stripScale } as CSSProperties) : undefined}
          />
        ) : (
          <Plate sponsor={sponsor} eager />
        )}
      </li>
    ));
  const cls = ["ak-marquee", compact && "ak-marquee--compact", bare && "ak-marquee--bare"].filter(Boolean).join(" ");
  return (
    <div className={cls} data-paused={paused || undefined}>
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

function Coupon({ code, benefit }: { code: string; benefit: string }) {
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
    <div className="ak-coupon">
      <div className="ak-coupon-info">
        <span className="ak-coupon-label">Cupom do Akedah</span>
        <code ref={codeRef}>{code}</code>
        <span className="ak-coupon-benefit">{benefit}</span>
      </div>
      <button type="button" className="ak-coupon-copy" onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? "Copiado" : "Copiar cupom"}
      </button>
      <span className="ak-sr" role="status">
        {copied ? `Cupom ${code} copiado` : ""}
      </span>
    </div>
  );
}

export function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  return (
    <article className="ak-sponsor" id={`marca-${sponsor.id}`} aria-labelledby={`ak-sp-${sponsor.id}`}>
      <Plate sponsor={sponsor} className="ak-sponsor-plate" />
      <div className="ak-sponsor-body">
        <p className="ak-sponsor-cat">{sponsor.category}</p>
        <h3 id={`ak-sp-${sponsor.id}`}>{sponsor.name}</h3>
        <p className="ak-sponsor-text">{sponsor.description}</p>
        {sponsor.coupon && <Coupon {...sponsor.coupon} />}
        <div className="ak-sponsor-foot">
          {sponsor.owner && (
            <div className="ak-owner">
              <img src={sponsor.owner.photo} alt={`Foto de ${sponsor.owner.name}`} loading="lazy" decoding="async" />
              <span>
                <strong>{sponsor.owner.name}</strong>
                <small>{sponsor.owner.role}</small>
              </span>
            </div>
          )}
          <div className="ak-sponsor-links">
            {sponsor.instagram && (
              <a href={sponsor.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${sponsor.name} no Instagram`}>
                <SocialIcon name="instagram" brand /> Instagram
              </a>
            )}
            {sponsor.whatsapp && (
              <a href={sponsor.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`${sponsor.name} no WhatsApp`}>
                <SocialIcon name="whatsapp" brand /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
