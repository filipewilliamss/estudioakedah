export const YOUTUBE = "https://www.youtube.com/@EstudioAkedah";
export const INSTAGRAM = "https://www.instagram.com/estudioakedah";

/*
 * Real podcast content on YouTube. The episodes and the "Em Poucas Palavras"
 * cuts live on the @PodcastAkedah channel; the subscriber/like counter reads
 * that channel. Change these when the official content is defined.
 */
export const PODCAST_CHANNEL = {
  id: "UCUwYejOm94ZB3CT29yGY67g",
  url: "https://www.youtube.com/@PodcastAkedah",
};

/** The episode on the TV and in "Neste episódio". */
export const FEATURED = {
  videoId: "nAcTWvqdc-E",
  title: "Podcast Akedah #161 · Ao vivo",
  /** Studio photo from the same recording (thumbnail of its cut). */
  poster: "https://i.ytimg.com/vi/cJRXyevHmIA/maxresdefault.jpg",
  guest: {
    name: "Letícia Silva",
    photo: "/akedah/photos/leticia-silva.webp",
    bio: "Digital influencer e criadora do canal Uma Geek na Web. Uma conversa ao vivo sobre carreira, conteúdo e as vozes que vencem.",
    link: "https://www.youtube.com/@umageeknaweb",
    cta: "Conhecer a convidada",
  },
  /** Snapshot shown until VITE_YOUTUBE_API_KEY is set (06/12/2026). */
  fallbackStats: { subscribers: 446, likes: 20, views: 284 },
};
/** "Em Poucas Palavras" cuts shown as cards. */
export const CUTS = [
  { videoId: "QOE1teMp1yk", guest: "Paulo Dias" },
  { videoId: "g8PxbswrxFw", guest: "Gisele e Johnny Ramos" },
  { videoId: "LhZzP474kWg", guest: "Saulo Moura" },
];

export const ytThumb = (id: string, size: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Intrinsic size and format of every piece in /akedah/art. */
export const ART_SIZE: Record<string, [number, number, string]> = {
  tv: [711, 448, "svg"],
  calendar: [417, 390, "svg"],
  "clip-guest": [886, 1015, "webp"],
  "icon-chat": [176, 110, "svg"],
  "icon-youtube": [173, 108, "svg"],
  "icon-stopwatch": [168, 133, "svg"],
  key: [70, 46, "svg"],
  "key-tilt": [95, 55, "svg"],
  star: [85, 82, "svg"],
  trophy: [52, 63, "svg"],
  "hosts-hero": [1754, 1372, "webp"],
  "hosts-words": [1800, 1127, "webp"],
  "hosts-sponsors": [1800, 1291, "webp"],
  "hosts-contact": [1713, 1356, "webp"],
  backstage: [1600, 900, "webp"],
  "logo-cream": [520, 184, "webp"],
  "logo-brown": [520, 184, "webp"],
};

export function artSrc(name: string) {
  const ext = ART_SIZE[name]?.[2] ?? "svg";
  return `/akedah/art/${name}.${ext}`;
}

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Glides to a section with the page's smooth scroll (Lenis) when present. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: Element, o?: object) => void } }).lenis;
  if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.4 });
  else el.scrollIntoView?.({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

/** "Daniel Silva" from "DANIEL SILVA", keeping Portuguese particles lowercase. */
export function titleCase(name: string) {
  const small = new Set(["da", "de", "do", "das", "dos", "e"]);
  return name
    .toLocaleLowerCase("pt-BR")
    .split(" ")
    .map((word, i) => (i > 0 && small.has(word) ? word : word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1)))
    .join(" ");
}
