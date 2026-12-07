import { useId, type CSSProperties } from "react";
import { band, taper, type Seg } from "./geometry";

/*
 * The shapes of each section's background: soft beige blobs, a few brown
 * accents kept to the corners, an orange ribbon, striped circles, rings and
 * dots. Every piece is its own SVG, placed in design units, and moves with
 * the scroll (data-drift / data-spin, and data-draw for ribbons) — see
 * motion.ts.
 *
 * x is measured from the left in canvas units (1342 wide) and becomes a
 * percentage on small screens; y is measured from the top, or from the
 * bottom with `b`, so pieces keep to their corner when sections stack.
 */

export type DecoShape = "blob" | "pebble" | "bean" | "ribbon" | "stripes" | "ring" | "dots";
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
};

const BOX: Record<DecoShape, [number, number]> = {
  blob: [100, 100],
  pebble: [100, 100],
  bean: [200, 110],
  ribbon: [1000, 300],
  stripes: [100, 100],
  ring: [100, 100],
  dots: [100, 56],
};

const PATHS = {
  blob: "M54 3C79 5 97 25 96 50C95 77 74 97 47 96C21 95 3 74 4 48C5 22 28 1 54 3Z",
  pebble: "M30 8C50-2 72 10 84 24C98 40 98 64 84 80C70 96 46 100 28 90C10 80 2 60 8 42C12 28 16 15 30 8Z",
  bean: "M10 62C10 32 40 14 80 20C110 24 130 10 160 14C188 18 198 42 190 64C182 88 150 96 118 88C92 82 70 98 42 94C20 90 10 80 10 62Z",
};

const RIBBON_LINE: Seg[] = [
  [[0, 228], [120, 206], [222, 84], [350, 92]],
  [[350, 92], [480, 100], [560, 214], [690, 200]],
  [[690, 200], [820, 186], [900, 92], [1000, 70]],
];
const RIBBON = band(RIBBON_LINE, taper(70, 0.18, 0.14, 0.8));

function Shape({ s, uid }: { s: DecoShape; uid: string }) {
  switch (s) {
    case "blob":
    case "pebble":
    case "bean":
      return <path d={PATHS[s]} fill="currentColor" />;
    case "ribbon":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
              <stop offset="0" stopColor="#f17122" />
              <stop offset="0.4" stopColor="#f98028" />
              <stop offset="0.72" stopColor="#e9621c" />
              <stop offset="1" stopColor="#fa7a25" />
            </linearGradient>
          </defs>
          <path d={RIBBON} fill="var(--orange-deep)" transform="translate(8 12)" />
          <path d={RIBBON} fill={`url(#${uid}g)`} />
        </>
      );
    case "stripes":
      return (
        <>
          <defs>
            <clipPath id={`${uid}c`}>
              <circle cx="50" cy="50" r="48" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}c)`} stroke="currentColor" strokeWidth="6.5">
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={-40 + i * 15} y1="-10" x2={20 + i * 15} y2="110" />
            ))}
          </g>
        </>
      );
    case "ring":
      return <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="5" />;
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
  const uid = useId().replace(/:/g, "");
  const { s, c = "sand", x, y, w, b, r = 0, flip, drift = 40, spin = 0, lg } = piece;
  const [vw, vh] = BOX[s];
  const style = { "--x": x, "--y": y, "--w": w, "--r": `${r}deg` } as CSSProperties;
  const cls = ["ak-deco", `ak-deco--${c}`, b && "ak-deco--b", lg && "ak-deco--lg", flip && "ak-deco--flip"]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={cls}
      style={style}
      aria-hidden="true"
      data-drift={drift}
      data-spin={spin || undefined}
      data-draw={s === "ribbon" ? (flip ? "rtl" : "ltr") : undefined}
    >
      <svg viewBox={`0 0 ${vw} ${vh}`} focusable="false">
        <Shape s={s} uid={uid} />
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
