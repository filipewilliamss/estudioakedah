import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Play, ThumbsUp } from "lucide-react";
import { At, Button } from "./kit";
import { SocialIcon } from "./social";
import { useYoutubeStats } from "./useYoutubeStats";
import { PODCAST_CHANNEL, ytFrame, ytThumb } from "./util";

const fmt = (n: number) =>
  new Intl.NumberFormat("pt-BR", { notation: n >= 10000 ? "compact" : "standard", maximumFractionDigits: 1 }).format(n);

function reducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A number that counts up the first time it comes into view. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shownRef = useRef(value);
  const [shown, setShown] = useState(value);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || reducedMotion()) {
      setShown(value);
      return;
    }
    let raf = 0;
    const run = () => {
      const from = seen.current ? shownRef.current : 0;
      seen.current = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        const next = Math.round(from + (value - from) * eased);
        shownRef.current = next;
        setShown(next);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (seen.current) {
      run();
      return () => cancelAnimationFrame(raf);
    }
    shownRef.current = 0;
    setShown(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={fmt(value)}>
      <span aria-hidden="true">{fmt(shown)}</span>
    </span>
  );
}

/** Subscribers of the podcast channel and likes of the featured episode. */
export function YoutubeCounter() {
  const stats = useYoutubeStats();
  return (
    <div className="ak-stats" data-live={stats.live || undefined}>
      <div className="ak-stat">
        <span className="ak-stat-icon" aria-hidden="true">
          <SocialIcon name="youtube" />
        </span>
        <span>
          <strong>
            <CountUp value={stats.subscribers} />
          </strong>
          <small>inscritos no canal</small>
        </span>
      </div>
      <div className="ak-stat">
        <span className="ak-stat-icon" aria-hidden="true">
          <ThumbsUp />
        </span>
        <span>
          <strong>
            <CountUp value={stats.likes} />
          </strong>
          <small>curtidas no episódio</small>
        </span>
      </div>
      <Button href={`${PODCAST_CHANNEL.url}?sub_confirmation=1`} tone="brown" size="sm">
        Inscrever-se
      </Button>
    </div>
  );
}

/**
 * A still from inside a video (the studio footage, not the old designed
 * thumbnail); falls back to the thumbnail when YouTube has no such frame.
 */
export function Frame({ id, n = 2, pos = 56, className = "" }: { id: string; n?: 1 | 2 | 3; pos?: number; className?: string }) {
  const [src, setSrc] = useState(ytFrame(id, n));
  return (
    <img
      className={className}
      src={src}
      alt=""
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: `${pos}% 40%` }}
      onError={() => setSrc(ytThumb(id, "hqdefault"))}
    />
  );
}

/** A clickable video still with a play mark and who is in it. */
export function FrameCard({
  id,
  n,
  pos,
  href,
  label,
  name,
  shape = "portrait",
}: {
  id: string;
  n?: 1 | 2 | 3;
  /** horizontal focus of the crop, in percent of the frame's width */
  pos?: number;
  href: string;
  label: string;
  name: string;
  shape?: "portrait" | "short";
}) {
  return (
    <a className={`ak-frame ak-frame--${shape}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <span className="ak-frame-media">
        <Frame id={id} n={n} pos={pos} />
      </span>
      <span className="ak-frame-play" aria-hidden="true">
        <Play fill="currentColor" />
      </span>
      <span className="ak-frame-name" aria-hidden="true">
        {name}
      </span>
    </a>
  );
}

/*
 * Video cards lying fanned out on the canvas (they start stacked and fan
 * out: data-reveal="fan"); on smaller screens they become a grid. Each card
 * shows a still from inside the video, cropped on the people.
 */
const FAN = [
  { x: 160, y: 268, w: 440, rot: -1.5, fx: 0, fy: -80, fr: 6, z: 4, wide: true },
  { x: 0, y: 34, w: 370, rot: -5, fx: 150, fy: 130, fr: 10, z: 2 },
  { x: 290, y: 0, w: 370, rot: 4.5, fx: -150, fy: 150, fr: -10, z: 3 },
];

export type FanCard = {
  id: string;
  n: 1 | 2 | 3;
  /** horizontal focus of the crop, in percent of the frame's width */
  pos: number;
  guest: string;
  href: string;
};

export function ClipFan({
  x,
  y,
  cards,
  label,
  linkLabel,
  at = 0.1,
}: {
  x: number;
  y: number;
  cards: FanCard[];
  /** small line on each card (the show's name) */
  label: string;
  /** how the link is announced, before the guest's name */
  linkLabel: string;
  at?: number;
}) {
  return (
    <At x={x} y={y} w={660} h={571} className="ak-clips" data-reveal="fan" data-at={at}>
      {cards.slice(0, 3).map((card, i) => {
        const p = FAN[i];
        return (
          <At
            key={`${card.id}-${card.n}`}
            x={p.x}
            y={p.y}
            w={p.w}
            z={p.z}
            className={`ak-clip-slot${p.wide ? " ak-clip-slot--wide" : ""}`}
            data-fx={p.fx}
            data-fy={p.fy}
            data-fr={p.fr}
          >
            <a
              className="ak-clip"
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--rot": `${p.rot}deg` } as CSSProperties}
              aria-label={`${linkLabel} com ${card.guest}`}
            >
              <span className="ak-clip-media" style={{ "--pos": `${card.pos}%` } as CSSProperties}>
                <Frame id={card.id} n={card.n} />
                <span className="ak-clip-play" aria-hidden="true">
                  <Play fill="currentColor" />
                </span>
              </span>
              <span className="ak-clip-cap">
                <small>{label}</small>
                <strong>{card.guest}</strong>
              </span>
            </a>
          </At>
        );
      })}
    </At>
  );
}