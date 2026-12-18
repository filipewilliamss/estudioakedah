import { ART_SIZE } from "./util";

/*
 * The vector "stage" drawn behind each illustrated scene: sound waves coming
 * off the microphone, a dashed orbit and a few sparkles. All coordinates are
 * in a 1000-unit-wide space laid over the illustration (height follows its
 * aspect ratio); the SVG box reaches past the illustration on every side.
 */

type Spark = [x: number, y: number, size: number];

type StageSpec = {
  /** centre and inner radius of the sound waves */
  waves?: [cx: number, cy: number, r: number];
  /** dashed orbit: from (x0, y0) to (x1, y1), arching up by lift */
  orbit?: [x0: number, y0: number, x1: number, y1: number, lift: number];
  sparks?: Spark[];
};

const STAGES: Record<string, StageSpec> = {
  "host-photo": {
    waves: [300, 330, 64],
    orbit: [60, 150, 940, 90, 190],
    sparks: [
      [110, 120, 24],
      [960, 250, 20],
      [40, 560, 16],
    ],
  },
  "hosts-hero": {
    waves: [280, 290, 80],
    orbit: [120, 110, 900, 60, 200],
    sparks: [
      [150, 70, 24],
      [770, 20, 16],
      [930, 240, 22],
    ],
  },
  "hosts-words": {
    waves: [420, 260, 70],
    orbit: [90, 70, 880, 10, 190],
    sparks: [
      [120, 90, 22],
      [330, 30, 15],
      [930, 90, 22],
    ],
  },
  "hosts-sponsors": {
    waves: [220, 380, 70],
    orbit: [110, 90, 900, 40, 200],
    sparks: [
      [80, 140, 22],
      [370, 70, 16],
      [890, 130, 24],
    ],
  },
  "hosts-contact": {
    sparks: [
      [930, 120, 22],
      [880, 560, 16],
      [110, 360, 18],
    ],
  },
  /** Daniel waving, without the messages around him (contact page). */
  "hosts-tchau": {
    sparks: [
      [930, 120, 22],
      [120, 200, 18],
      [880, 520, 16],
    ],
  },
  /** The two special segments: sparks only, the props already fill the scene. */
  "dois-quadros": {
    sparks: [
      [60, 420, 18],
      [300, 20, 16],
      [960, 420, 20],
    ],
  },
  backstage: {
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
const PAD_X = 240;
const PAD_TOP = 0.7;
const PAD_BOTTOM = 0.16;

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

/** flip: the scene sits on the left of the page, so the stage is mirrored. */
export function Stage({ art, flip = false, at = 0.1 }: { art: string; flip?: boolean; at?: number }) {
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
  const [cx, cy, r] = spec.waves ?? [0, 0, 0];

  return (
    <svg
      className="ak-stage"
      viewBox={box}
      style={style}
      aria-hidden="true"
      focusable="false"
      data-reveal="waves"
      data-at={at}
      data-cx={flip ? 1000 - cx : cx}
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
  );
}
