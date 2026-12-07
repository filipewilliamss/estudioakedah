import { useEffect, useState } from "react";
import { FEATURED, PODCAST_CHANNEL } from "./util";

export type YoutubeStats = { subscribers: number; likes: number; views: number; live: boolean };

/*
 * Live numbers from the YouTube Data API v3: subscribers of the podcast
 * channel and likes/views of the featured episode.
 *
 * Needs VITE_YOUTUBE_API_KEY (a browser key restricted to the site's domain
 * and to the YouTube Data API). Without it, or if the request fails, the
 * snapshot in FEATURED.fallbackStats is shown.
 */
const KEY = import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
const API = "https://www.googleapis.com/youtube/v3";

let cache: Promise<YoutubeStats | null> | null = null;

function load(): Promise<YoutubeStats | null> {
  if (!KEY) return Promise.resolve(null);
  if (!cache) {
    const get = (path: string) =>
      fetch(`${API}/${path}&key=${KEY}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    cache = Promise.all([
      get(`channels?part=statistics&id=${PODCAST_CHANNEL.id}`),
      get(`videos?part=statistics&id=${FEATURED.videoId}`),
    ])
      .then(([channel, video]) => {
        const c = channel.items?.[0]?.statistics ?? {};
        const v = video.items?.[0]?.statistics ?? {};
        return {
          subscribers: Number(c.subscriberCount ?? FEATURED.fallbackStats.subscribers),
          likes: Number(v.likeCount ?? FEATURED.fallbackStats.likes),
          views: Number(v.viewCount ?? FEATURED.fallbackStats.views),
          live: true,
        };
      })
      .catch(() => null);
  }
  return cache;
}

export function useYoutubeStats(): YoutubeStats {
  const [stats, setStats] = useState<YoutubeStats>({ ...FEATURED.fallbackStats, live: false });
  useEffect(() => {
    let alive = true;
    load().then((s) => {
      if (alive && s) setStats(s);
    });
    return () => {
      alive = false;
    };
  }, []);
  return stats;
}
