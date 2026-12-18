import { useState } from "react";
import { Play, X } from "lucide-react";
import { liveNow, nextInterview, when } from "./schedule";
import { FEATURED, LIVE_EMBED, ytFrame, ytThumb } from "./util";

/*
 * "Ao vivo" on the site: the badge that tells visitors the podcast streams
 * here, and the player of the TV Akedah Podcast section.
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

/*
 * The prints behind the player: other guests, from the "Em poucas palavras"
 * cuts. They only dress the pile; the player is the print in front.
 */
const PILE = [
  { side: "left", id: "QOE1teMp1yk", n: 3, fx: 130, fy: 110, fr: 9 },
  { side: "right", id: "LhZzP474kWg", n: 3, fx: -150, fy: 90, fr: -9 },
] as const;

/**
 * The player, as the front print of a pile of studio photos. During an
 * interview's slot it carries the channel's live stream; the rest of the time
 * it plays the latest episode. The print lies a little crooked and
 * straightens up to play.
 */
export function PhotoPlayer({ now, playing, onPlay, onStop }: { now: number; playing: boolean; onPlay: () => void; onStop: () => void }) {
  const live = liveNow(now);
  const next = nextInterview(now);
  const src = live ? LIVE_EMBED : `https://www.youtube-nocookie.com/embed/${FEATURED.videoId}?autoplay=1&rel=0`;
  const title = live ? `Akedah Podcast ao vivo com ${live.guest}` : FEATURED.title;
  return (
    <div className="ak-pile" data-playing={playing || undefined}>
      {PILE.map((card) => (
        <div
          key={card.id}
          className={`ak-print ak-print--back ak-print--${card.side}`}
          data-fx={card.fx}
          data-fy={card.fy}
          data-fr={card.fr}
          aria-hidden="true"
        >
          <div className="ak-print-media">
            <Frame id={card.id} n={card.n} />
          </div>
        </div>
      ))}
      <div className="ak-print ak-print--player" data-fx={0} data-fy={70} data-fr={-3}>
        <div className="ak-print-media">
          {playing ? (
            <iframe
              src={src}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="ak-print-poster"
              onClick={onPlay}
              aria-label={live ? `Assistir ao vivo com ${live.guest}` : `Assistir ao último episódio, com ${FEATURED.guest.name}`}
            >
              <Frame id={FEATURED.videoId} n={3} fallback={FEATURED.poster} />
              <span className="ak-print-play" aria-hidden="true">
                <Play fill="currentColor" />
              </span>
            </button>
          )}
        </div>
        {/* on the print's corner, clear of YouTube's own buttons */}
        {playing && (
          <button type="button" className="ak-print-close" onClick={onStop} aria-label="Fechar vídeo">
            <X aria-hidden="true" />
          </button>
        )}
        <div className="ak-print-cap">
          <p>
            <small>{live ? "Ao vivo agora" : "Último episódio"}</small>
            <strong>{live ? live.guest : `Akedah Podcast #${FEATURED.number}`}</strong>
          </p>
          {!live && (
            <p className="ak-print-next">
              <small>Próxima ao vivo</small>
              <strong>{when(next)}</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * A still from inside a video (the studio footage, not the old designed
 * thumbnail); falls back to a thumbnail when YouTube has no such frame.
 */
function Frame({ id, n, fallback }: { id: string; n: 1 | 2 | 3; fallback?: string }) {
  const [src, setSrc] = useState(ytFrame(id, n));
  return (
    <img
      src={src}
      alt=""
      width={1280}
      height={720}
      loading="lazy"
      decoding="async"
      onError={() => setSrc(fallback ?? ytThumb(id, "hqdefault"))}
    />
  );
}
