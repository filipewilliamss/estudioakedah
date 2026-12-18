import { useEffect, useRef, useState } from "react";
import { ThumbsUp } from "lucide-react";
import { Button } from "./kit";
import { SocialIcon } from "./social";
import { useYoutubeStats } from "./useYoutubeStats";
import { PODCAST_CHANNEL } from "./util";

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
