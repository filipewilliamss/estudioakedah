import { useId } from "react";
import { band, taper, type Seg } from "./geometry";
import { ART_SIZE } from "./util";

/*
 * The vector "stage" drawn behind each illustrated scene: an orange ribbon
 * that passes behind the desk and rises behind the host's back, sound waves
 * coming off the microphone, a dashed orbit and a few sparkles.
 *
 * It is drawn in code, in the same gradient as the section shapes, so the
 * illustrations themselves stay clean cut-outs. All coordinates are in a
 * 1000-unit-wide space laid over the illustration (height follows its
 * aspect ratio); the SVG box reaches past the illustration on every side so
 * the ribbon can leave the frame.
 */

type Spark = [x: number, y: number, size: number];

type StageSpec = {
  /** y of the desk top: the ribbon passes just behind it */
  desk: number;
  /** without a tail, the ribbon starts here, hidden behind the host */
  from?: number;
  /** centre and inner radius of the sound waves */
  waves?: [cx: number, cy: number, r: number];
  /** dashed orbit: from (x0, y0) to (x1, y1), arching up by lift */
  orbit?: [x0: number, y0: number, x1: number, y1: number, lift: number];
  sparks?: Spark[];
};

/* The four solo scenes (2026-12-11) show only the host. Bastidores keeps the
   host with a guest at the microphone. */
const STAGES: Record<string, StageSpec> = {
  "hosts-hero": {
    desk: 640,
    from: 430,
    waves: [280, 290, 80],
    orbit: [120, 110, 900, 60, 200],
    sparks: [
      [150, 70, 24],
      [770, 20, 16],
      [930, 240, 22],
    ],
  },
  "hosts-words": {
    desk: 515,
    from: 600,
    waves: [420, 260, 70],
    orbit: [90, 70, 880, 10, 190],
    sparks: [
      [120, 90, 22],
      [330, 30, 15],
      [930, 90, 22],
    ],
  },
  "hosts-sponsors": {
    desk: 615,
    from: 450,
    waves: [220, 380, 70],
    orbit: [110, 90, 900, 40, 200],
    sparks: [
      [80, 140, 22],
      [370, 70, 16],
      [890, 130, 24],
    ],
  },
  "hosts-contact": {
    desk: 665,
    from: 450,
    sparks: [
      [930, 120, 22],
      [880, 560, 16],
      [110, 360, 18],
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
 * the left and up. Without one it starts hidden behind the host (at `from`).
 * Either way it runs across at shoulder height, passes behind the host and
 * curls up behind their back to a point.
 */
const RIBBON_WIDTH = 92;

function centreLine(d: number, tail: boolean, from = 230): Seg[] {
  const shared: Seg[] = [
    [[560, d - 205], [700, d - 195], [820, d - 160], [930, d - 215]],
    [[930, d - 215], [1020, d - 260], [1080, d - 360], [1190, d - 410]],
  ];
  if (!tail) {
    if (from >= 540) return shared;
    const k = (560 - from) / 3;
    return [[[from, d - 196], [from + k, d - 210], [from + 2 * k, d - 215], [560, d - 205]], ...shared];
  }
  return [
    [[70, d + 76], [-10, d + 40], [-100, d - 10], [-95, d - 72]],
    [[-95, d - 72], [-90, d - 142], [20, d - 192], [160, d - 202]],
    [[160, d - 202], [300, d - 212], [420, d - 215], [560, d - 205]],
    ...shared,
  ];
}

function ribbonPath(d: number, tail: boolean, from?: number) {
  return band(
    centreLine(d, tail, from),
    tail ? taper(RIBBON_WIDTH, 0.4, 0.1, 0.76) : taper(RIBBON_WIDTH, 0.3, 0.14, 0.76),
  );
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
 * where the loop would crowd the text next to them.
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
  const ribbon = ribbonPath(spec.desk, tail, spec.from);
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
