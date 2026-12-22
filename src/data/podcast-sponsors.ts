import logoEstudioAkedah from "@/assets/patrocinadores/logo-estudio-akedah.png";
import logoDunamis from "@/assets/patrocinadores/dunamis-recorte.svg";
import logoFecar from "@/assets/patrocinadores/logo-fecar.png";
import logoTabernaculo from "@/assets/patrocinadores/logo-tabernaculo.png";
import logoHorizontalSimbolo from "@/assets/patrocinadores/logo-horizontal-simbolo.png";
import logoGurugas from "@/assets/patrocinadores/gurugas-escuro.svg";
import danielPortrait from "@/assets/daniel/daniel-hero-youtube.jpg";

/*
 * Patrocinadores do Akedah Podcast. Cada um tem uma prancheta própria em
 * /podcast/patrocinadores e, se tiver cupom, uma linha na lista de cupons.
 *
 * Cada logo aparece na cor original, sempre sobre o marrom: use a versão do
 * logo feita para fundo escuro. Nunca recolorir um logo para combinar com o
 * site.
 *
 * Textos e links conferidos em 18/12/2026 nos canais públicos de cada marca
 * (site, cardápio online, Instagram ou YouTube); os da Guruga's, em 22/12/2026.
 *
 * ATENÇÃO: os cupons abaixo são de exemplo. Confirme o código e o benefício
 * com cada patrocinador antes de divulgar.
 */

export interface SponsorLink {
  url: string;
  /** O que a pessoa faz ao clicar: "Ver os carros", "Ver o cardápio". */
  label: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  /** Largura do logo na prancheta, em unidades de desenho (a página tem 1342). */
  logoWidth: number;
  /** Ilustração da prancheta, em /akedah/art. */
  art: string;
  /** O que a marca é, em uma frase curta: a linha grande da prancheta. */
  headline: string;
  /** Um parágrafo simples sobre a marca. */
  about: string;
  /** Três coisas que a pessoa encontra lá. */
  offers: string[];
  /** Site, cardápio ou loja online da marca. */
  site?: SponsorLink;
  /** A rede social principal da marca. */
  social?: SponsorLink & { name: "instagram" | "youtube" };
  coupon?: { code: string; benefit: string };
  /** Foto do proprietário ou fundador (opcional). */
  owner?: { name: string; role: string; photo: string };
}

/** O endereço da prancheta de cada marca em /podcast/patrocinadores (#marca-...). */
export const sponsorAnchor = (sponsor: Pick<Sponsor, "id">) => `marca-${sponsor.id}`;

export const sponsorsData: Sponsor[] = [
  {
    id: "estudio-akedah",
    name: "Estúdio Akedah",
    logo: logoEstudioAkedah,
    logoWidth: 330,
    art: "sponsor-akedah",
    headline: "O estúdio por trás do podcast",
    about:
      "É aqui que o Akedah Podcast é gravado. O estúdio também produz podcasts, vídeos para empresas e cortes para redes sociais, com câmeras 4K e áudio profissional.",
    offers: ["Gravação de podcasts", "Vídeos para empresas", "Cortes para redes sociais"],
    site: { url: "/", label: "Conhecer o estúdio" },
    social: { name: "instagram", url: "https://www.instagram.com/estudioakedah", label: "Instagram" },
    coupon: { code: "AKEDAH10", benefit: "Desconto na primeira gravação" },
    owner: { name: "Daniel Silva", role: "Fundador", photo: danielPortrait },
  },
  {
    id: "dunamis",
    name: "Dunamis Confeitaria",
    logo: logoDunamis,
    logoWidth: 140,
    art: "sponsor-dunamis",
    headline: "Bolos e doces em Guarulhos",
    about:
      "Confeitaria com loja em Cumbica. Tem torta inteira, fatia, bolo caseiro e sobremesa gelada, para buscar na loja ou pedir pela internet.",
    offers: ["Tortas e bolos caseiros", "Fatias e doces gelados", "Pedidos pela internet"],
    site: { url: "https://dunamis-confeitaria.goomer.app/", label: "Ver o cardápio" },
    social: { name: "instagram", url: "https://www.instagram.com/dunamis.confeitaria/", label: "Instagram" },
    coupon: { code: "AKEDAHDNM", benefit: "Desconto na sua encomenda" },
  },
  {
    id: "fecar",
    name: "FE-CAR Motors",
    logo: logoFecar,
    logoWidth: 330,
    art: "sponsor-fecar",
    headline: "Compra, venda e troca de carros",
    about:
      "Revenda de veículos em Guarulhos, com carros de procedência e financiamento. A equipe acompanha você antes, durante e depois da compra.",
    offers: ["Carros com procedência", "Financiamento e seguro", "Venda do seu veículo"],
    site: { url: "https://fecarmotors.com.br/estoque", label: "Ver os carros" },
    social: { name: "instagram", url: "https://www.instagram.com/fecar_motors1/", label: "Instagram" },
    coupon: { code: "AKEDAHCAR", benefit: "Condição especial na compra do seu carro" },
  },
  {
    id: "tabernaculo",
    name: "Tabernáculo da Trindade",
    logo: logoTabernaculo,
    logoWidth: 320,
    art: "sponsor-tabernaculo",
    headline: "Uma igreja que também é digital",
    about:
      "Fundada em 1998, transmite o culto ao vivo todo domingo, às 19h. Também apoia missionários e ampara crianças, viúvas e famílias no Brasil e em outros países.",
    offers: ["Cultos ao vivo", "Ensino bíblico", "Obra missionária"],
    social: { name: "youtube", url: "https://www.youtube.com/@tabernaculodatrindadeoficial", label: "Assistir no YouTube" },
  },
  {
    id: "kiiro",
    name: "Studio Kiiro",
    logo: logoHorizontalSimbolo,
    logoWidth: 250,
    art: "sponsor-kiiro",
    headline: "Identidade visual para empresas",
    about:
      "Estúdio de design de São Paulo. Cria o logotipo, o manual e a presença da marca na internet, das redes sociais aos vídeos curtos.",
    offers: ["Logotipo e manual de marca", "Design para redes sociais", "Edição de vídeos curtos"],
    site: { url: "https://studiokiiro.com/", label: "Conhecer o site" },
  },
  {
    // Textos tirados da página da marca no 99Food (cardápio conferido em 22/12/2026).
    // Logo na versão para fundo escuro: o preto virou creme e o dourado ficou mais claro.
    id: "gurugas",
    name: "Guruga's Tapioca Gourmet",
    logo: logoGurugas,
    logoWidth: 230,
    art: "sponsor-gurugas",
    headline: "Tapiocas doces e salgadas",
    about:
      "Tapiocaria com massa 100% artesanal. Tem tapioca salgada tradicional e premium, tapioca doce, opções fit e veganas e combos com bebida, para pedir pelo 99Food.",
    offers: ["Tapiocas salgadas e doces", "Opções fit e veganas", "Combos com bebida"],
    site: { url: "https://99app.com/99food/sao-paulo/gurugas-tapioca-3/5764609311121343201/", label: "Pedir pelo 99Food" },
    coupon: { code: "AKEDAHGURU", benefit: "Desconto na sua tapioca" },
  },
];

/** Só o que a faixa de logos precisa. */
export interface SponsorLogo {
  id: string;
  name: string;
  logo: string;
}

/*
 * Patrocinadores que ainda não mandaram textos e links: entram nas faixas de
 * logos, mas ainda não têm prancheta própria. Quando chegarem o texto, o
 * site ou a rede social, mude a marca para sponsorsData.
 */
export const pendingSponsors: SponsorLogo[] = [];

/** Todas as marcas das faixas de logos: as que têm prancheta e as que ainda não têm. */
export const sponsorStrip: SponsorLogo[] = [...sponsorsData, ...pendingSponsors];

/** A marca tem prancheta em /podcast/patrocinadores? */
export const hasBoard = (sponsor: SponsorLogo) => sponsorsData.some((s) => s.id === sponsor.id);
