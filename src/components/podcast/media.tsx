import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Play, ThumbsUp, Youtube } from "lucide-react";
import { At, Button } from "./kit";
import { useYoutubeStats } from "./useYoutubeStats";
import { CUTS, PODCAST_CHANNEL, ytThumb, ytWatch } from "./util";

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
          <Youtube />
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

/*
 * The "Em Poucas Palavras" cuts as real thumbnail cards. On desktop they lie
 * fanned out on the canvas (they start stacked and fan out: data-reveal="fan");
 * on smaller screens they become a grid.
 */
const FAN = [
  { x: 160, y: 268, w: 440, rot: -1.5, fx: 0, fy: -80, fr: 6, z: 4, wide: true },
  { x: 0, y: 34, w: 370, rot: -5, fx: 150, fy: 130, fr: 10, z: 2 },
  { x: 290, y: 0, w: 370, rot: 4.5, fx: -150, fy: 150, fr: -10, z: 3 },
];

export function ClipFan({ x, y, at = 0.1, label = "Em poucas palavras" }: { x: number; y: number; at?: number; label?: string }) {
  return (
    <At x={x} y={y} w={660} h={571} className="ak-clips" data-reveal="fan" data-at={at}>
      {CUTS.slice(0, 3).map((cut, i) => {
        const p = FAN[i];
        return (
          <At
            key={cut.videoId}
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
              href={ytWatch(cut.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--rot": `${p.rot}deg` } as CSSProperties}
              aria-label={`Assistir no YouTube: ${label} com ${cut.guest}`}
            >
              <span className="ak-clip-media">
                <img src={ytThumb(cut.videoId)} alt="" loading="lazy" decoding="async" width={1280} height={720} />
                <span className="ak-clip-play" aria-hidden="true">
                  <Play fill="currentColor" />
                </span>
              </span>
              <span className="ak-clip-cap">
                <small>{label}</small>
                <strong>{cut.guest}</strong>
              </span>
            </a>
          </At>
        );
      })}
    </At>
  );
}
