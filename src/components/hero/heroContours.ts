/**
 * The contour lines behind the homepage hero, drawn in the manner of the
 * GroundSwell hero: long nested waves rising from the lower left to the upper
 * right, so the copy on the left sits on a quieter ground. Pure and
 * deterministic: the build render and the browser draw the same paths.
 */

export type ContourTone = 'tide' | 'cyan' | 'green';
export type ContourLine = { d: string; tone: ContourTone };

export const CONTOUR_VIEWBOX = { width: 1440, height: 800 } as const;

const round = (n: number) => Math.round(n * 10) / 10;

/** A smooth path through the points (Catmull-Rom, drawn as cubic Béziers). */
export function smoothPath(points: readonly (readonly [number, number])[]): string {
  if (points.length === 0) return '';
  let d = `M ${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(p2[0])} ${round(p2[1])}`;
  }
  return d;
}

/** The accent line, the one green current among the blue ones. */
export const ACCENT_LINE = 9;

export function contourLines(count = 16): ContourLine[] {
  const { width } = CONTOUR_VIEWBOX;
  const lines: ContourLine[] = [];
  for (let i = 0; i < count; i += 1) {
    const base = 560 + i * 34;
    const amplitude = 46 + (i % 5) * 9;
    const phase = i * 0.32;
    const points: [number, number][] = [];
    for (let x = -240; x <= width + 240; x += 120) {
      const t = x / width;
      const y = base - t * 520
        + Math.sin(t * Math.PI * 2.2 + phase) * amplitude
        + Math.sin(t * Math.PI * 5 + phase * 1.7) * amplitude * 0.18;
      points.push([x, y]);
    }
    const tone: ContourTone = i === ACCENT_LINE ? 'green' : i % 4 === 1 ? 'cyan' : 'tide';
    lines.push({ d: smoothPath(points), tone });
  }
  return lines;
}
