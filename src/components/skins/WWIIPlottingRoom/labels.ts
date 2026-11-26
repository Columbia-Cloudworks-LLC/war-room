/**
 * Keeping the chart's lettering apart. Everything printed on the map (plot labels, pencilled place
 * names, printed towns, road and river names, the name of the weather) claims a box in screen
 * pixels, in that order of importance; a later label that would land on an earlier one is moved to
 * another side of its symbol, or left off.
 */
import type { MapFeature } from '../../../types/briefing';

export interface Box { x0: number; x1: number; y0: number; y1: number }
export type Anchor = 'start' | 'middle' | 'end';
export interface LabelAt { x: number; y: number; anchor: Anchor }

const hits = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
export const free = (box: Box, taken: readonly Box[]) => !taken.some((t) => hits(box, t));
export const inside = (box: Box, w: number, h: number) => box.x0 >= 0 && box.x1 <= w && box.y0 >= 0 && box.y1 <= h;

/** The chart's faces are typewriter faces: about six tenths of the size a character. */
export const textWidth = (text: string, size: number) => text.length * size * 0.6;

/** The box a line of text takes, given where SVG would start, centre or end it. */
export function textBox(x: number, y: number, text: string, size: number, anchor: Anchor = 'start', pad = 2): Box {
  const w = textWidth(text, size);
  const x0 = anchor === 'start' ? x : anchor === 'middle' ? x - w / 2 : x - w;
  return { x0: x0 - pad, x1: x0 + w + pad, y0: y - size - pad, y1: y + size * 0.3 + pad };
}

/** The upright box round text of this width and height, centred here and turned by `angle` degrees. */
export function turnedBox(cx: number, cy: number, width: number, height: number, angle: number): Box {
  const a = (angle * Math.PI) / 180;
  const hw = (Math.abs(Math.cos(a)) * width + Math.abs(Math.sin(a)) * height) / 2;
  const hh = (Math.abs(Math.sin(a)) * width + Math.abs(Math.cos(a)) * height) / 2;
  return { x0: cx - hw, x1: cx + hw, y0: cy - hh, y1: cy + hh };
}

/** The symbol a point feature is drawn with, so no label is laid over it. */
export function symbolBox(f: MapFeature, x: number, y: number): Box | undefined {
  if (f.kind === 'UNIT') return { x0: x - 15, x1: x + 15, y0: y - 10, y1: y + 10 };
  if (f.kind === 'BEACH') return { x0: x - 10, x1: x + 10, y0: y - 4, y1: y + 4 };
  if (f.kind === 'ZONE' || f.kind === 'HERD') return undefined; // an area: lettering may lie inside it
  if (f.kind === 'WORKS') return f.radiusKm ? undefined : { x0: x - 10, x1: x + 10, y0: y - 10, y1: y + 8 };
  return { x0: x - 8, x1: x + 8, y0: y - 8, y1: y + 8 };
}

/** Eight places round a point symbol `dx` wide and `dy` high from its centre: right, left, below, above, then the corners. */
function round(x: number, y: number, dx: number, dy: number): LabelAt[] {
  return [
    { x: x + dx, y: y + 4, anchor: 'start' },
    { x: x - dx, y: y + 4, anchor: 'end' },
    { x, y: y + dy + 10, anchor: 'middle' },
    { x, y: y - dy - 1, anchor: 'middle' },
    { x: x + dx - 3, y: y - dy + 1, anchor: 'start' },
    { x: x + dx - 3, y: y + dy + 8, anchor: 'start' },
    { x: x - dx + 3, y: y - dy + 1, anchor: 'end' },
    { x: x - dx + 3, y: y + dy + 8, anchor: 'end' },
  ];
}

/**
 * Where a feature's label may go, best first. The first entry is where the skin has always put it;
 * the rest are the other sides of the symbol, or other stretches of a line.
 */
export function labelSpots(f: MapFeature, at: (p: { lat: number; lon: number }) => [number, number], radiusPx: number, ring = 0): { spots: LabelAt[]; size: number } {
  if ((f.kind === 'ROUTE' || f.kind === 'FRONT' || f.kind === 'WORKS') && f.path && f.path.length > 1) {
    const pts = f.path.map(at);
    const [dx, dy] = f.kind === 'FRONT' ? [14, 4] : [8, -8];
    const along = (t: number): [number, number] => {
      // A point `t` of the way along the drawn line, by length.
      const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i]![0], p[1] - pts[i]![1]));
      let left = seg.reduce((a, b) => a + b, 0) * t;
      for (let i = 0; i < seg.length; i++) {
        if (left <= seg[i]! || i === seg.length - 1) {
          const k = seg[i]! > 0 ? Math.min(1, left / seg[i]!) : 0;
          return [pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * k, pts[i]![1] + (pts[i + 1]![1] - pts[i]![1]) * k];
        }
        left -= seg[i]!;
      }
      return pts[0]!;
    };
    const mid = pts[Math.floor(pts.length / 2)]!;
    const spots: LabelAt[] = [mid, along(0.3), along(0.7), along(0.15), along(0.85)].map(([x, y]) => ({ x: x + dx, y: y + dy, anchor: 'start' }));
    // A work is lettered on either side of its line: the other side is often the enemy's.
    if (f.kind === 'WORKS') return { spots: [...spots, ...spots.map((sp) => ({ ...sp, y: sp.y + 22 })), ...spots.map((sp) => ({ ...sp, x: sp.x - 16, anchor: 'end' as const }))], size: 10.5 };
    return { spots, size: f.kind === 'FRONT' ? 12 : 11 };
  }
  if (!f.position) return { spots: [], size: 12 };
  const [x, y] = at(f.position);
  if (f.kind === 'WORKS') {
    const r = f.radiusKm ? Math.max(9, radiusPx) : 0;
    return { spots: r ? [{ x, y: y - r - 5, anchor: 'middle' }, { x, y: y + r + 13, anchor: 'middle' }, { x: x + r + 6, y: y + 4, anchor: 'start' }, { x: x - r - 6, y: y + 4, anchor: 'end' }] : round(x, y, Math.max(13, ring + 3), Math.max(11, ring)), size: 10.5 };
  }
  switch (f.kind) {
    case 'ZONE':
      return { spots: [{ x, y: y - radiusPx - 7, anchor: 'middle' }, { x, y: y + radiusPx + 16, anchor: 'middle' }, { x: x + radiusPx + 8, y: y + 4, anchor: 'start' }, { x: x - radiusPx - 8, y: y + 4, anchor: 'end' }], size: 12 };
    case 'HERD':
      return { spots: [{ x, y: y - Math.max(16, radiusPx) - 7, anchor: 'middle' }], size: 12 };
    case 'BEACH':
      return { spots: [{ x, y: y - 9, anchor: 'middle' }, { x, y: y + 17, anchor: 'middle' }], size: 11 };
    case 'UNIT':
      // `ring`: the pencil has ringed this plot, so its label stands outside the ring.
      return { spots: round(x, y, Math.max(19, ring + 3), Math.max(13, ring)), size: 12 };
    default:
      return { spots: round(x, y, Math.max(11, ring + 3), Math.max(10, ring)), size: 12 };
  }
}

/** Ground no lettering may be written on: off the chart's left edge, and from `maxX` rightwards, where the exhibit tray lies. */
export function offLimits(maxX = Infinity): Box[] {
  const far = 1e6;
  return [{ x0: -far, x1: 4, y0: -far, y1: far }, ...(Number.isFinite(maxX) ? [{ x0: maxX, x1: far, y0: -far, y1: far }] : [])];
}

/**
 * Pencilled place names round a gesture's rings: to the right of each ring as a rule, on another
 * side where two rings stand close together.
 */
export function pencilSpots(names: readonly { label: string; xy: [number, number] }[], size = 12.5, taken: Box[] = []): { label: string; at: LabelAt }[] {
  const out: { label: string; at: LabelAt }[] = [];
  // The rings themselves are not to be written over.
  const rings = names.map(({ xy }) => ({ x0: xy[0] - 22, x1: xy[0] + 22, y0: xy[1] - 22, y1: xy[1] + 22 }));
  for (const [i, n] of names.entries()) {
    const [x, y] = n.xy;
    const spots: LabelAt[] = [{ x: x + 26, y: y + 5, anchor: 'start' }, { x: x - 26, y: y + 5, anchor: 'end' }, { x, y: y + 38, anchor: 'middle' }, { x, y: y - 28, anchor: 'middle' }];
    const others = [...taken, ...rings.filter((_, k) => k !== i)];
    const spot = spots.find((s) => free(textBox(s.x, s.y, n.label, size, s.anchor), others)) ?? spots[0]!;
    taken.push(textBox(spot.x, spot.y, n.label, size, spot.anchor));
    out.push({ label: n.label, at: spot });
  }
  return out;
}
