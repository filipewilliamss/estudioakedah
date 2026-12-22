/** Os 3 projetos do ecossistema, na ordem do seletor (ProjectSwitcherModal). */

export type EcosystemProjectId = "estudio" | "podcast" | "daniel";

export interface EcosystemProject {
  id: EcosystemProjectId;
  name: string;
  description: string;
  to: string;
  badge: string;
  color: string;
  tag: string;
}

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "estudio",
    name: "Estúdio Akedah",
    description: "Produção Audiovisual & Estratégia Comercial",
    to: "/",
    badge: "Principal",
    color: "#C4550A",
    tag: "Audiovisual & Vendas",
  },
  {
    id: "podcast",
    name: "Akedah Podcast",
    description: "Canal de Conteúdo, Entrevistas & Negócios",
    to: "/podcast",
    badge: "Canal Oficial",
    color: "#C4550A",
    tag: "Podcast & Bastidores",
  },
  {
    id: "daniel",
    name: "Daniel Silva",
    description: "Posicionamento Estratégico, Mentoria & Autoridade",
    to: "/daniel-silva",
    badge: "Marca Pessoal",
    color: "#3B82F6",
    tag: "Mentoria & Advisory",
  },
];
