import { boardsGoTo } from "./boards";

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

/** The episode on the player and in "Neste episódio". */
export const FEATURED = {
  videoId: "nAcTWvqdc-E",
  title: "Podcast Akedah #161 · Ao vivo",
  number: 161,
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
export const ytThumb = (id: string, size: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;
/**
 * A frame from inside the video (1 = a quarter in, 2 = halfway, 3 = three
 * quarters). Unlike the designed thumbnail, it is the studio footage itself,
 * without the channel's old blue artwork.
 */
export const ytFrame = (id: string, n: 1 | 2 | 3 = 2) => `https://i.ytimg.com/vi/${id}/maxres${n}.jpg`;

/** The channel's live stream, played inside the site's player. */
export const LIVE_EMBED = `https://www.youtube.com/embed/live_stream?channel=${PODCAST_CHANNEL.id}&autoplay=1`;

/**
 * Where "Canal de cortes" leads. The cuts channel is not defined yet, so it
 * opens the podcast channel; replace with the cuts channel's address.
 */
export const CUTS_CHANNEL = PODCAST_CHANNEL.url;

/**
 * Where "Quero ser convidado" leads: the qualification form on the contact
 * page. Point it at the CRM's form when there is one.
 */
export const GUEST_FORM = "/podcast/contato#seja-convidado";

/** The podcast's social profiles, in the order they are shown. */
export const SOCIAL = {
  youtube: { url: PODCAST_CHANNEL.url, handle: "@PodcastAkedah" },
  instagram: { url: INSTAGRAM, handle: "@estudioakedah" },
  // No Spotify page has been given yet: the link searches the podcast there.
  spotify: { url: "https://open.spotify.com/search/Akedah%20Podcast", handle: "Akedah Podcast" },
};

/** Intrinsic size and format of every piece in /akedah/art. */
export const ART_SIZE: Record<string, [number, number, string]> = {
  tv: [711, 448, "svg"],
  /** Vintage TV with rabbit ears (Flow, art-source/podcast-solo/tv-retro_*.jpg, cut by tools/podcast-art/tv_art.py). */
  "tv-retro": [1176, 1254, "webp"],
  /** Vintage TV whose screen fills the front (Flow, art-source/podcast-solo/tv-classica_*.jpg): the one in use. */
  "tv-classica": [1176, 1254, "webp"],
  calendar: [417, 390, "svg"],
  /** The same calendar with a play mark in place of the year (the client rejected "2027"). */
  "calendar-play": [417, 390, "svg"],
  "clip-guest": [886, 1015, "webp"],
  "icon-chat": [176, 110, "svg"],
  "icon-youtube": [173, 108, "svg"],
  "icon-stopwatch": [168, 133, "svg"],
  key: [70, 46, "svg"],
  "key-tilt": [95, 55, "svg"],
  star: [85, 82, "svg"],
  trophy: [52, 63, "svg"],
  "hosts-hero": [1754, 1372, "webp"],
  /** Daniel at the microphone: the client's photo, cut out (art-source/podcast-photo). */
  "host-photo": [1400, 1274, "webp"],
  /* "Por onde começar" doors (Flow sheet art-source/podcast-solo/portas-ilustracoes_*.jpg, split by tools/podcast-art/split_sheet.py) */
  "door-about": [498, 640, "webp"],
  "door-guest": [640, 606, "webp"],
  "door-sponsor": [612, 640, "webp"],
  "hosts-words": [1800, 1127, "webp"],
  "hosts-sponsors": [1800, 1291, "webp"],
  "hosts-contact": [1713, 1356, "webp"],
  "hosts-tchau": [1500, 1095, "webp"],
  /** Daniel with a stopwatch and a pair of scissors: the two special segments (Flow, 2026-12-18). */
  "dois-quadros": [1700, 1272, "webp"],
  /** The empty set, waiting for its guests (Flow, 2026-12-18). */
  "estudio-set": [1900, 1126, "webp"],
  /* Sponsor boards and coupons (Flow sheets art-source/podcast-solo/patrocinadores-folha-*.jpg, split by tools/podcast-art/split_sheet.py) */
  "sponsor-akedah": [640, 700, "webp"],
  "sponsor-dunamis": [663, 695, "webp"],
  "sponsor-fecar": [735, 564, "webp"],
  "sponsor-tabernaculo": [684, 691, "webp"],
  "sponsor-kiiro": [750, 570, "webp"],
  /** Guruga's: art-source/podcast-solo/sponsor-gurugas_*.jpg (Flow, 22/12/2026), split_sheet.py --escuro --grande. */
  "sponsor-gurugas": [960, 801, "webp"],
  cupons: [652, 572, "webp"],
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
/** Old section addresses still lead to their sections. */
const ALIASES: Record<string, string> = {
  destaque: "ao-vivo",
  calendario: "agenda",
  "em-poucas-palavras": "cortes",
  marcas: "cupons",
};

export function scrollToId(id: string) {
  const el = document.getElementById(ALIASES[id] ?? id);
  if (!el) return;
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: Element, o?: object) => void } }).lenis;
  // With artboards (boards.ts) the pager brings the section in.
  if (boardsGoTo(el)) return;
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
