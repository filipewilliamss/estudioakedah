import { ArrowUpRight } from "lucide-react";
import { siInstagram, siSpotify, siWhatsapp, siYoutube } from "simple-icons";
import { WHATSAPP_URL } from "@/data/services";
import { SOCIAL } from "./util";

/*
 * The real marks of the platforms the podcast lives on (Simple Icons), so a
 * visitor recognises YouTube, Instagram, Spotify and WhatsApp at a glance.
 */

const ICONS = {
  youtube: siYoutube,
  instagram: siInstagram,
  spotify: siSpotify,
  whatsapp: siWhatsapp,
} as const;

export type SocialName = keyof typeof ICONS;

const brandColor = (name: SocialName) => `#${ICONS[name].hex}`;

/** The platform's mark, in currentColor unless `brand` asks for its own colour. */
export function SocialIcon({ name, brand = false, className }: { name: SocialName; brand?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill={brand ? brandColor(name) : "currentColor"}
    >
      <path d={ICONS[name].path} />
    </svg>
  );
}

const LINKS: { name: SocialName; title: string; what: string; url: string }[] = [
  { name: "youtube", title: "YouTube", what: "Episódios completos e ao vivo", url: SOCIAL.youtube.url },
  { name: "instagram", title: "Instagram", what: "Bastidores e avisos das lives", url: SOCIAL.instagram.url },
  { name: "spotify", title: "Spotify", what: "Ouça os episódios em áudio", url: SOCIAL.spotify.url },
  { name: "whatsapp", title: "WhatsApp", what: "Fale direto com a equipe", url: WHATSAPP_URL },
];

/** The podcast's channels, grouped in one block with their own colours. */
export function SocialLinks() {
  return (
    <ul className="ak-socials" aria-label="Redes do Akedah Podcast">
      {LINKS.map((link) => (
        <li key={link.name}>
          <a className={`ak-social ak-social--${link.name}`} href={link.url} target="_blank" rel="noopener noreferrer">
            <span className="ak-social-icon">
              <SocialIcon name={link.name} />
            </span>
            <span className="ak-social-text">
              <strong>{link.title}</strong>
              <small>{link.what}</small>
            </span>
            <ArrowUpRight className="ak-social-go" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
