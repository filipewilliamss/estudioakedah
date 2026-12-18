import type { CSSProperties } from "react";
import { ART_SIZE, artSrc } from "./util";

/*
 * The shapes of each section's background: soft beige blobs, a few brown
 * accents kept to the corners, dots, and the podcast's own symbols (the key,
 * the trophy and the star of the identity manual), which took the place of
 * the striped circles, rings and orange blobs (2026-12-17). Every piece is
 * placed in design units and moves with the scroll (data-drift / data-spin)
 * and, on desktop, a little with the pointer — see motion.ts.
 *
 * x is measured from the left in canvas units (1342 wide) and becomes a
 * percentage on small screens; y is measured from the top, or from the
 * bottom with `b`, so pieces keep to their corner when sections stack.
 */

type DrawnShape = "blob" | "pebble" | "bean" | "dots";
/** The identity's symbols, drawn from their own art files. */
type SymbolShape = "key" | "trophy" | "star";
export type DecoShape = DrawnShape | SymbolShape;

const SYMBOLS: readonly string[] = ["key", "trophy", "star"];
const isSymbol = (s: DecoShape): s is SymbolShape => SYMBOLS.includes(s);
export type DecoColor = "brown" | "orange" | "flame" | "sand" | "cream" | "paper" | "peach";

export type Piece = {
  s: DecoShape;
  c?: DecoColor;
  x: number;
  y: number;
  w: number;
  /** measure y from the section's bottom */
  b?: boolean;
  /** static rotation, degrees */
  r?: number;
  /** mirror horizontally */
  flip?: boolean;
  /** scroll parallax amplitude (px at 1342 wide) */
  drift?: number;
  /** scroll rotation (deg) */
  spin?: number;
  /** desktop only */
  lg?: boolean;
  /**
   * Desktop: centre the piece in the empty margin beside the artboard,
   * whatever the screen's shape, so it never ends up behind the content
   * (x is then only the small-screen fallback).
   */
  side?: "left" | "right";
};

const BOX: Record<DrawnShape, [number, number]> = {
  blob: [100, 100],
  pebble: [100, 100],
  bean: [200, 110],
  dots: [100, 56],
};

const PATHS = {
  blob: "M54 3C79 5 97 25 96 50C95 77 74 97 47 96C21 95 3 74 4 48C5 22 28 1 54 3Z",
  pebble: "M30 8C50-2 72 10 84 24C98 40 98 64 84 80C70 96 46 100 28 90C10 80 2 60 8 42C12 28 16 15 30 8Z",
  bean: "M10 62C10 32 40 14 80 20C110 24 130 10 160 14C188 18 198 42 190 64C182 88 150 96 118 88C92 82 70 98 42 94C20 90 10 80 10 62Z",
};

function Shape({ s }: { s: DrawnShape }) {
  switch (s) {
    case "blob":
    case "pebble":
    case "bean":
      return <path d={PATHS[s]} fill="currentColor" />;
    case "dots":
      return (
        <g fill="currentColor">
          {Array.from({ length: 15 }, (_, i) => (
            <circle key={i} cx={8 + (i % 5) * 21} cy={8 + Math.floor(i / 5) * 20} r="4.2" />
          ))}
        </g>
      );
  }
}

function DecoPiece({ piece }: { piece: Piece }) {
  const { s, c = "sand", x, y, w, b, r = 0, flip, drift = 40, spin = 0, lg, side } = piece;
  const style = { "--x": x, "--y": y, "--w": w, "--r": `${r}deg` } as CSSProperties;
  const symbol = isSymbol(s);
  const cls = [
    "ak-deco",
    symbol ? "ak-deco--symbol" : `ak-deco--${c}`,
    b && "ak-deco--b",
    lg && "ak-deco--lg",
    side && `ak-deco--side-${side}`,
    flip && "ak-deco--flip",
  ]
    .filter(Boolean)
    .join(" ");
  if (symbol) {
    const [aw, ah] = ART_SIZE[s];
    return (
      <div className={cls} style={style} aria-hidden="true" data-drift={drift} data-spin={spin || undefined}>
        <img src={artSrc(s)} alt="" width={aw} height={ah} loading="lazy" decoding="async" draggable={false} />
      </div>
    );
  }
  const [vw, vh] = BOX[s];
  return (
    <div className={cls} style={style} aria-hidden="true" data-drift={drift} data-spin={spin || undefined}>
      <svg viewBox={`0 0 ${vw} ${vh}`} focusable="false">
        <Shape s={s} />
      </svg>
    </div>
  );
}

export function Deco({ pieces }: { pieces: Piece[] }) {
  return (
    <div className="ak-decos" aria-hidden="true">
      {pieces.map((piece, i) => (
        <DecoPiece key={i} piece={piece} />
      ))}
    </div>
  );
}
