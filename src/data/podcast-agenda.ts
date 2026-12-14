/*
 * Agenda de entrevistas do Akedah Podcast.
 *
 * Regra do site: sempre exatamente 4 entrevistas, 2 desta semana e 2 da
 * próxima. A Home mostra a primeira que ainda não terminou como "Próxima
 * entrevista", e durante o horário de uma delas o player entra ao vivo.
 *
 * ATENÇÃO: os convidados abaixo são de exemplo (nomes e fotos provisórios).
 * Troque pelos convidados confirmados antes de publicar. A foto deve ser um
 * retrato vertical 4:5 com espaço acima da cabeça.
 */

export interface Interview {
  /** Nome do convidado. */
  guest: string;
  /** Tema da conversa ou especialidade do convidado, em poucas palavras. */
  topic: string;
  /** Início da transmissão, no horário de Brasília (-03:00). */
  start: string;
  /** Retrato vertical 4:5 do convidado. */
  photo: string;
}

/** Quanto tempo dura uma transmissão ao vivo, em minutos. */
export const LIVE_LENGTH_MIN = 120;

const portrait = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces,top&w=640&h=800&q=80`;

export const interviews: Interview[] = [
  {
    guest: "Camila Vasconcelos",
    topic: "Inteligência artificial nos negócios",
    start: "2026-12-15T19:00:00-03:00",
    photo: portrait("photo-1573496359142-b8d87734a5a2"),
  },
  {
    guest: "Rodrigo Albuquerque",
    topic: "Como uma empresa é avaliada para venda",
    start: "2026-12-17T19:00:00-03:00",
    photo: portrait("photo-1560250097-0b93528c311a"),
  },
  {
    guest: "Mariana Bittencourt",
    topic: "Marca pessoal e posicionamento",
    start: "2026-12-22T19:00:00-03:00",
    photo: portrait("photo-1580489944761-15a19d654956"),
  },
  {
    guest: "Eduardo Guimarães",
    topic: "Vendas para outras empresas",
    start: "2026-12-23T19:00:00-03:00",
    photo: portrait("photo-1519085360753-af0119f7cbe7"),
  },
];
