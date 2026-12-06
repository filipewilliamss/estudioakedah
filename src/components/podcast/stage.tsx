import { useId } from "react";
import { ART_SIZE } from "./util";

/*
 * The vector "stage" drawn behind each illustrated scene: an orange ribbon
 * that passes behind the desk and rises behind one of the hosts, sound
 * waves between their heads, a dashed orbit and a few sparkles.
 *
 * It is drawn in code, in the same gradient as the flow background, so the
 * illustrations themselves stay clean cut-outs. All coordinates are in a
 * 1000-unit-wide space laid over the illustration (height follows its
 * aspect ratio); the SVG box reaches past the illustration on every side so
 * the ribbon can leave the frame.
 */

type Spark = [x: number, y: number, size: number];

type StageSpec = {
  /** y of the desk top: the ribbon passes just behind it */
  desk: number;
  /** centre and inner radius of the sound waves */
  waves?: [cx: number, cy: number, r: number];
  /** dashed orbit: from (x0, y0) to (x1, y1), arching up by lift */
  orbit?: [x0: number, y0: number, x1: number, y1: number, lift: number];
  sparks?: Spark[];
};

const STAGES: Record<string, StageSpec> = {
  "hosts-hero": {
    desk: 505,
    waves: [468, 262, 108],
    orbit: [150, 40, 860, -10, 210],
    sparks: [
      [392, 34, 26],
      [604, -30, 15],
      [918, 70, 21],
    ],
  },
  "hosts-words": {
    desk: 515,
    waves: [490, 276, 92],
    orbit: [120, 30, 880, 10, 200],
    sparks: [
      [92, 70, 22],
      [492, -18, 15],
      [905, 60, 24],
    ],
  },
  "hosts-sponsors": {
    desk: 515,
    waves: [495, 300, 118],
    orbit: [170, 10, 860, 0, 200],
    sparks: [
      [362, 52, 24],
      [628, 16, 15],
      [44, 70, 18],
    ],
  },
  "hosts-contact": {
    desk: 555,
    sparks: [
      [150, 150, 22],
      [960, 110, 24],
      [640, 40, 14],
    ],
  },
  backstage: {
    desk: 362,
    waves: [512, 232, 74],
    orbit: [210, 60, 700, 40, 160],
    sparks: [
      [270, 40, 20],
      [548, -36, 14],
      [990, 250, 18],
    ],
  },
};

// Box of the SVG around the illustration, in illustration units / fractions.
const PAD_X = 240; // units on each side (24% of the width)
const PAD_TOP = 0.7; // fraction of the illustration height above it
const PAD_BOTTOM = 0.16; // fraction below it

/*
 * The ribbon follows a centre line and is drawn as a band around it, wide in
 * the middle and narrowing to a point at the end.
 *
 * With a tail it starts tucked behind the left end of the desk, loops out to
 * the left and up behind the first host. Without one it starts hidden behind
 * the first host. Either way it crosses the gap between the two at shoulder
 * height (right under the sound waves), passes behind the second host and
 * curls up behind their back to a point.
 */
type Pt = [number, number];
type Seg = [Pt, Pt, Pt, Pt];

const RIBBON_WIDTH = 92;

function centreLine(d: number, tail: boolean): Seg[] {
  const shared: Seg[] = [
    [[560, d - 205], [700, d - 195], [820, d - 160], [930, d - 215]],
    [[930, d - 215], [1020, d - 260], [1080, d - 360], [1190, d - 410]],
  ];
  if (!tail) return [[[230, d - 196], [330, d - 210], [440, d - 215], [560, d - 205]], ...shared];
  return [
    [[70, d + 76], [-10, d + 40], [-100, d - 10], [-95, d - 72]],
    [[-95, d - 72], [-90, d - 142], [20, d - 192], [160, d - 202]],
    [[160, d - 202], [300, d - 212], [420, d - 215], [560, d - 205]],
    ...shared,
  ];
}

function bez([p0, p1, p2, p3]: Seg, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]];
}

function ribbonPath(d: number, tail: boolean) {
  const pts: Pt[] = [];
  const segs = centreLine(d, tail);
  segs.forEach((seg, i) => {
    for (let k = i === 0 ? 0 : 1; k <= 28; k++) pts.push(bez(seg, k / 28));
  });
  const n = pts.length;
  const width = (u: number) => {
    const start = tail ? 0.4 + 0.6 * Math.min(1, u / 0.1) : 0.3 + 0.7 * Math.min(1, u / 0.14);
    const end = u < 0.76 ? 1 : Math.pow(Math.max(0, 1 - (u - 0.76) / 0.24), 0.75);
    return RIBBON_WIDTH * Math.min(start, end);
  };
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const h = width(i / (n - 1)) / 2;
    const [x, y] = pts[i];
    left.push(`${(x + nx * h).toFixed(1)} ${(y + ny * h).toFixed(1)}`);
    right.push(`${(x - nx * h).toFixed(1)} ${(y - ny * h).toFixed(1)}`);
  }
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}

/* Cream backdrop behind the hosts, shown only where a scene stacks on a
   solid brown section (tablet and phone), so dark hair keeps its outline. */
function haloPath(d: number) {
  return [
    `M-50 ${0.55 * d}`,
    `C-50 ${0.15 * d} 200 -60 480 -60`,
    `C780 -60 1050 ${0.05 * d} 1050 ${0.45 * d}`,
    `C1050 ${0.85 * d} 800 ${d + 60} 500 ${d + 60}`,
    `C200 ${d + 60} -50 ${0.95 * d} -50 ${0.55 * d}Z`,
  ].join("");
}

function arc(cx: number, cy: number, r: number, from = -152, to = -28) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const x0 = cx + r * Math.cos(rad(from));
  const y0 = cy + r * Math.sin(rad(from));
  const x1 = cx + r * Math.cos(rad(to));
  const y1 = cy + r * Math.sin(rad(to));
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

function sparkPath([x, y, s]: Spark) {
  const k = s * 0.16;
  return `M${x} ${y - s}C${x + k} ${y - k} ${x + k} ${y - k} ${x + s} ${y}C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + s}C${x - k} ${y + k} ${x - k} ${y + k} ${x - s} ${y}C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - s}Z`;
}

/**
 * flip: the ribbon rises on the left instead (for scenes on the left side).
 * tail: false hides the ribbon's low end behind the first host, for scenes
 * where it would run into the flow background's own ribbon.
 */
export function Stage({
  art,
  flip = false,
  tail = true,
  at = 0.1,
}: {
  art: string;
  flip?: boolean;
  tail?: boolean;
  at?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const spec = STAGES[art];
  const size = ART_SIZE[art];
  if (!spec || !size) return null;
  const H = Math.round((1000 * size[1]) / size[0]);
  const top = Math.round(H * PAD_TOP);
  const box = `${-PAD_X} ${-top} ${1000 + PAD_X * 2} ${top + H + Math.round(H * PAD_BOTTOM)}`;
  const style = {
    left: `${(-PAD_X / 1000) * 100}%`,
    width: `${(1 + (PAD_X * 2) / 1000) * 100}%`,
    top: `${-PAD_TOP * 100}%`,
    height: `${(1 + PAD_TOP + PAD_BOTTOM) * 100}%`,
  };
  const mirror = flip ? "translate(1000 0) scale(-1 1)" : undefined;
  const ribbon = ribbonPath(spec.desk, tail);
  const [cx, cy, r] = spec.waves ?? [0, 0, 0];
  const wavesX = flip ? 1000 - cx : cx;

  return (
    <>
      <svg
        className="ak-stage"
        viewBox={box}
        style={style}
        aria-hidden="true"
        focusable="false"
        data-reveal={flip ? "wipe-rtl" : "wipe"}
        data-at={at}
      >
        <defs>
          <linearGradient id={`${uid}g`} gradientUnits="userSpaceOnUse" x1="-120" y1="0" x2="1200" y2="0">
            <stop offset="0" stopColor="#f17122" />
            <stop offset="0.4" stopColor="#f98028" />
            <stop offset="0.72" stopColor="#e9621c" />
            <stop offset="1" stopColor="#fa7a25" />
          </linearGradient>
        </defs>
        <g transform={mirror}>
          <path className="ak-stage-halo" d={haloPath(spec.desk)} />
          <path className="ak-stage-edge" d={ribbon} transform="translate(12 16)" />
          <path fill={`url(#${uid}g)`} d={ribbon} />
        </g>
      </svg>
      <svg
        className="ak-stage"
        viewBox={box}
        style={style}
        aria-hidden="true"
        focusable="false"
        data-reveal="waves"
        data-at={at + 0.3}
        data-cx={wavesX}
        data-cy={cy}
      >
        <g transform={mirror}>
          {spec.orbit && (
            <path
              className="ak-stage-orbit"
              data-orbit=""
              d={(() => {
                const [x0, y0, x1, y1, lift] = spec.orbit;
                const dx = x1 - x0;
                return `M${x0} ${y0}C${x0 + dx * 0.22} ${y0 - lift} ${x0 + dx * 0.78} ${y1 - lift} ${x1} ${y1}`;
              })()}
            />
          )}
          {spec.waves &&
            [0, 1, 2].map((i) => (
              <path key={i} className={`ak-stage-wave ak-stage-wave--${i}`} data-wave="" d={arc(cx, cy, r + i * 58)} />
            ))}
        </g>
        {(spec.sparks ?? []).map((s, i) => (
          <path key={i} className="ak-stage-spark" data-spark="" d={sparkPath(flip ? [1000 - s[0], s[1], s[2]] : s)} />
        ))}
      </svg>
    </>
  );
}
