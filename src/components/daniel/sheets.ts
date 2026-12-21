import type { RefObject } from "react";
import { usePager } from "@/lib/pager";
import "./sheets.css";

/*
 * Pranchetas do site Daniel Silva (pedido do Daniel na revisão de 21/12: "a
 * mesma trava do podcast, uma rolagem já vai para a próxima, uma página
 * sobreposta à outra"). No desktop cada seção de #ds-main é uma folha presa no
 * topo; a próxima sobe por cima dela, e a de baixo escurece e recua um pouco.
 * O mecanismo é o de src/lib/pager.ts, no modo "sticky".
 */
export function useDanielSheets(rootRef: RefObject<HTMLElement>) {
  usePager(rootRef, { sections: ":scope > .ds-sheet", htmlClass: "ds-sheets", mode: "sticky", arrival: true });
}
