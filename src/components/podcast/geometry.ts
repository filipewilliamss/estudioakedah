/* Small vector helpers shared by the stage and the section shapes. */

export type Pt = [number, number];
export type Seg = [Pt, Pt, Pt, Pt];

export function bez([p0, p1, p2, p3]: Seg, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const e = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]];
}

/**
 * A ribbon drawn as a band around a centre line made of cubic segments.
 * width(u) gives the band width at u = 0..1 along the line.
 */
export function band(segs: Seg[], width: (u: number) => number, steps = 28) {
  const pts: Pt[] = [];
  segs.forEach((seg, i) => {
    for (let k = i === 0 ? 0 : 1; k <= steps; k++) pts.push(bez(seg, k / steps));
  });
  const n = pts.length;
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

/** Width profile: narrow start, full body, pointed end. */
export function taper(full: number, start = 0.3, startLen = 0.12, endFrom = 0.78) {
  return (u: number) => {
    const s = start + (1 - start) * Math.min(1, u / startLen);
    const e = u < endFrom ? 1 : Math.pow(Math.max(0, 1 - (u - endFrom) / (1 - endFrom)), 0.75);
    return full * Math.min(s, e);
  };
}
