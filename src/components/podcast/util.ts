export const YOUTUBE = "https://www.youtube.com/@EstudioAkedah";
export const INSTAGRAM = "https://www.instagram.com/estudioakedah";
export const EPISODE_ID = "nAcTWvqdc-E";

/** Intrinsic size and format of every piece in /akedah/art. */
export const ART_SIZE: Record<string, [number, number, string]> = {
  tv: [711, 448, "svg"],
  calendar: [417, 390, "svg"],
  "clip-host": [278, 299, "svg"],
  "clip-guest": [886, 1015, "webp"],
  "clip-duo": [577, 282, "svg"],
  "icon-chat": [176, 110, "svg"],
  "icon-youtube": [173, 108, "svg"],
  "icon-stopwatch": [168, 133, "svg"],
  key: [70, 46, "svg"],
  "key-tilt": [95, 55, "svg"],
  star: [85, 82, "svg"],
  "star-cut": [153, 281, "svg"],
  trophy: [52, 63, "svg"],
  sun: [167, 164, "svg"],
  "contact-sun": [168, 259, "svg"],
  "portrait-a": [173, 233, "svg"],
  "portrait-b": [176, 224, "svg"],
  "portrait-c": [175, 233, "svg"],
  "hosts-hero": [1494, 979, "webp"],
  "hosts-words": [1526, 952, "webp"],
  "hosts-sponsors": [1542, 933, "webp"],
  "hosts-contact": [1498, 999, "webp"],
  backstage: [1600, 900, "webp"],
  "tv-poster": [772, 396, "webp"],
  "guest-avatar": [320, 320, "webp"],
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
