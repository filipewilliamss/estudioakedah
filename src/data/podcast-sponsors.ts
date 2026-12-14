import logoEstudioAkedah from "@/assets/patrocinadores/logo-estudio-akedah.png";
import logoDunamis from "@/assets/patrocinadores/dunamis.svg";
import logoFecar from "@/assets/patrocinadores/logo-fecar.png";
import logoTabernaculo from "@/assets/patrocinadores/logo-tabernaculo.png";
import logoHorizontalSimbolo from "@/assets/patrocinadores/logo-horizontal-simbolo.png";
import danielPortrait from "@/assets/daniel/daniel-hero-youtube.jpg";
import { WHATSAPP_URL } from "@/data/services";

/*
 * Patrocinadores do Akedah Podcast.
 *
 * Cada logo aparece na cor original. `plate` diz em que fundo ele fica
 * legível: "dark" para logos claros (brancos, dourados), "light" para logos
 * escuros. Nunca recolorir um logo para combinar com o site.
 *
 * ATENÇÃO: os cupons abaixo são de exemplo. Confirme o código e o benefício
 * com cada patrocinador antes de publicar. WhatsApp e foto do fundador só
 * aparecem quando preenchidos.
 */

export interface Sponsor {
  id: string;
  name: string;
  /** O ramo do negócio, em duas ou três palavras. */
  category: string;
  /** O que o negócio faz, em uma ou duas frases simples. */
  description: string;
  logo: string;
  plate: "dark" | "light";
  /** Size in the moving strip, for logo files with a lot of empty margin (1 = normal). */
  stripScale?: number;
  instagram?: string;
  /** Link wa.me do patrocinador. */
  whatsapp?: string;
  coupon?: { code: string; benefit: string };
  /** Foto do proprietário ou fundador (opcional). */
  owner?: { name: string; role: string; photo: string };
}

export const sponsorsData: Sponsor[] = [
  {
    id: "estudio-akedah",
    name: "Estúdio Akedah",
    category: "Produção de vídeo",
    description:
      "Estúdio de gravação para podcasts, vídeos de empresas e cortes para redes sociais, com câmeras 4K e áudio profissional.",
    logo: logoEstudioAkedah,
    plate: "dark",
    instagram: "https://www.instagram.com/estudioakedah",
    whatsapp: WHATSAPP_URL,
    coupon: { code: "AKEDAH10", benefit: "Desconto na primeira gravação" },
    owner: { name: "Daniel Silva", role: "Fundador", photo: danielPortrait },
  },
  {
    id: "dunamis",
    name: "Dunamis Confeitaria",
    category: "Confeitaria",
    // Texto a confirmar: o logo é de uma confeitaria; o Instagram abaixo veio
    // dos dados antigos e pode não ser o da confeitaria.
    description: "Confeitaria com bolos e doces por encomenda.",
    logo: logoDunamis,
    plate: "dark",
    stripScale: 1.5,
    instagram: "https://www.instagram.com/dunamismovement",
    coupon: { code: "AKEDAHDNM", benefit: "Desconto na sua encomenda" },
  },
  {
    id: "fecar",
    name: "FE-CAR Multimarcas",
    category: "Veículos",
    description:
      "Loja de carros multimarcas com procedência verificada, atendimento a empresas e suporte depois da compra.",
    logo: logoFecar,
    plate: "dark",
    instagram: "https://www.instagram.com/fecarmultimarcas",
    coupon: { code: "AKEDAHCAR", benefit: "Condição especial na compra do seu carro" },
  },
  {
    id: "tabernaculo",
    name: "Tabernáculo da Trindade",
    category: "Fé e ação social",
    description: "Igreja com ações sociais, acolhimento de famílias e projetos para a comunidade.",
    logo: logoTabernaculo,
    plate: "dark",
    instagram: "https://www.instagram.com/tabernaculodatrindade",
  },
  {
    id: "kiiro",
    name: "Kiiro Studio",
    category: "Estúdio criativo",
    // Texto a confirmar com o cliente: o logo é do Kiiro Studio.
    description: "Estúdio criativo de produção e design para marcas.",
    logo: logoHorizontalSimbolo,
    plate: "dark",
  },
];
