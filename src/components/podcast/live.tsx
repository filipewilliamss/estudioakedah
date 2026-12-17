import { useState } from "react";
import { Play, X } from "lucide-react";
import { Art } from "./kit";
import { liveNow, nextInterview, when } from "./schedule";
import { FEATURED, LIVE_EMBED, ytFrame } from "./util";

/*
 * "Ao vivo" on the site: the badge that tells visitors the podcast streams
 * here, and the illustrated television of the TV Akedah Podcast section.
 */

/** The pulsing badge of the hero: live now, or when the next live is. */
export function LiveBadge({ now, href = "#ao-vivo" }: { now: number; href?: string }) {
  const live = liveNow(now);
  const next = nextInterview(now);
  return (
    <a className={`ak-onair${live ? " is-live" : ""}`} href={href}>
      <span className="ak-onair-dot" aria-hidden="true" />
      <span className="ak-onair-text">
        <strong>{live ? "Ao vivo agora" : "Ao vivo aqui no site"}</strong>
        <span>{live ? `com ${live.guest}. Assista aqui` : `Próxima: ${when(next).toLocaleLowerCase("pt-BR")}`}</span>
      </span>
    </a>
  );
}

/**
 * The illustrated television. During an interview's slot its screen carries
 * the channel's live stream; the rest of the time it plays the latest
 * episode.
 */
export function Television({ now, playing, onPlay, onStop }: { now: number; playing: boolean; onPlay: () => void; onStop: () => void }) {
  const live = liveNow(now);
  const src = live ? LIVE_EMBED : `https://www.youtube-nocookie.com/embed/${FEATURED.videoId}?autoplay=1&rel=0`;
  const title = live ? `Akedah Podcast ao vivo com ${live.guest}` : FEATURED.title;
  return (
    <div className="ak-tv">
      <Art name="tv-classica" className="ak-tv-body" />
      <div className="ak-tv-screen">
        {playing ? (
          <>
            <iframe
              src={src}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <button type="button" className="ak-tv-close" onClick={onStop} aria-label="Fechar vídeo">
              <X aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="ak-tv-poster"
            onClick={onPlay}
            aria-label={live ? `Assistir ao vivo com ${live.guest}` : `Assistir ao último episódio, com ${FEATURED.guest.name}`}
          >
            <PosterImage />
            <span className="ak-tv-play" aria-hidden="true">
              <Play fill="currentColor" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** A frame from the episode itself; the designed thumbnail if it is missing. */
function PosterImage() {
  const [src, setSrc] = useState(ytFrame(FEATURED.videoId, 3));
  return (
    <img
      src={src}
      alt=""
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      onError={() => setSrc(FEATURED.poster)}
    />
  );
}
