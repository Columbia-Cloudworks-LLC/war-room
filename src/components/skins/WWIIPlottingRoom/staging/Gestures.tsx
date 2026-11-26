import { Fragment, useEffect, useState } from 'react';
import type { Allegiance, GeoPoint, Gesture, MapFeature } from '../../../../types/briefing';
import { gestureChain, namedPlaces, resolveRef, type ResolvedRef } from '../../../../lib/staging';
import { distanceKm } from '../groundTruth';
import { free, offLimits, pencilSpots, textBox, type Box } from '../labels';

/**
 * The advisor's hand on the chart: wax-pencil marks that draw themselves while
 * a sentence is spoken, markers that run where a force went, and envelopes
 * that carry word from one place to another. Pure presentation; what is
 * marked comes from the beat.
 */

type XY = [number, number];

interface Props {
  gesture: Gesture;
  features: readonly MapFeature[];
  at(p: GeoPoint): XY;
  kmToPx(km: number): number;
  /** A mark left over from the sentence before: faint, still, and without its notes. */
  ghost?: boolean;
  /** Right edge of the chart that is clear to write on (the exhibit tray covers the rest). */
  maxX?: number;
  /** Lettering already on the chart (plot labels): the gesture's note is written clear of it. */
  avoid?: readonly Box[];
}

/** One gesture of a chain, `t` seconds after it began (`Infinity`: as it ends up). */
type StepProps = Props & { t: number };

const NOW = 'var(--color-lamp)';
const PENCIL = NOW;
/** What happened earlier is drawn in a duller pencil, broken, and tagged with when. */
const PAST = 'var(--color-paper)';
const SIDE: Record<Allegiance, string> = {
  FRIENDLY: 'var(--color-friendly)',
  ENEMY: 'var(--color-enemy)',
  NOTIONAL: 'var(--color-notional)',
  NEUTRAL: 'var(--color-neutral)',
};
/** Seconds a marker takes to run its track, and an envelope to cross. */
const MOVE_S = 2.8;
const SIGNAL_S = 1.8;
/** Seconds each gesture of a chain has the chart to itself, and the pause before a moving chain plays again. */
const TURN_S: Partial<Record<Gesture['kind'], number>> = { MOVE: MOVE_S + 0.7, SIGNAL: SIGNAL_S + 0.9 };
const REST_S = 2.4;
/**
 * How far along its track a force that has set out but not arrived is shown.
 * A convention of the drawing, the same for every such move: not a position.
 */
const UNDER_WAY = 0.34;
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const unit = (x: number) => Math.min(1, Math.max(0, x));
const HALO = { paintOrder: 'stroke', stroke: 'var(--color-ink)', strokeWidth: 3.5, strokeLinejoin: 'round' } as const;
const fmt = ([x, y]: XY) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A ring drawn as a hand draws one: a slightly squashed loop that overshoots its own start. */
function ring([x, y]: XY, r: number): string {
  const steps = 30;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((-40 + t * 395) * Math.PI) / 180;
    const k = r * (0.97 + 0.09 * t);
    d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k * 0.93).toFixed(1)}`;
  }
  return d;
}

/** A line through the points; two points get a slight bow so it reads as a gesture, not a ruler. */
function stroke(pts: XY[], bow: number): string {
  const first = pts[0]!;
  if (pts.length === 2) {
    const [x1, y1] = first;
    const [x2, y2] = pts[1]!;
    const cx = (x1 + x2) / 2 - (y2 - y1) * bow;
    const cy = (y1 + y2) / 2 + (x2 - x1) * bow;
    return `M${fmt(first)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${fmt(pts[1]!)}`;
  }
  return pts.map((p, i) => `${i ? 'L' : 'M'}${fmt(p)}`).join('');
}

function heading(pts: XY[], bow: number): number {
  const end = pts.at(-1)!;
  let from = pts.at(-2)!;
  if (pts.length === 2) {
    // Tangent of the bowed curve at its end: from the control point.
    const [x1, y1] = pts[0]!;
    from = [(x1 + end[0]) / 2 - (end[1] - y1) * bow, (y1 + end[1]) / 2 + (end[0] - x1) * bow];
  }
  return (Math.atan2(end[1] - from[1], end[0] - from[0]) * 180) / Math.PI;
}

function distanceLabel(a: GeoPoint, b: GeoPoint): string {
  const km = distanceKm(a, b);
  const mi = km / 1.609344;
  const round = (n: number) => (n < 10 ? n.toFixed(1) : String(Math.round(n)));
  return `≈ ${round(mi)} mi (${round(km)} km)`;
}

/** The four control points of the Catmull-Rom piece from point `i` to the next; the ends stand in for their missing neighbours. */
function spline(pts: XY[], i: number): [XY, XY, XY, XY] {
  const p1 = pts[i]!;
  const p2 = pts[i + 1]!;
  return [pts[i - 1] ?? p1, p1, p2, pts[i + 2] ?? p2];
}

/** A smooth curve through the points (Catmull-Rom as cubic Béziers), for animals that do not keep to roads. */
function smooth(pts: XY[]): string {
  if (pts.length < 3) return stroke(pts, 0.1);
  let d = `M${fmt(pts[0]!)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = spline(pts, i);
    const c1: XY = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: XY = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

/** A two-place flow gets a middle point bowed to one side, so it reads as a drift, not a ruled line. */
function bowed(pts: XY[]): XY[] {
  if (pts.length !== 2) return pts;
  const [[x1, y1], [x2, y2]] = pts as [XY, XY];
  return [pts[0]!, [(x1 + x2) / 2 - (y2 - y1) * 0.12, (y1 + y2) / 2 + (x2 - x1) * 0.12], pts[1]!];
}

/** The line moved sideways by `by` px at its start, closing to a quarter of that at its end. */
function offset(pts: XY[], by: number): XY[] {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)]!;
    const b = pts[Math.min(pts.length - 1, i + 1)]!;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const k = by * (1 - (0.75 * i) / Math.max(1, pts.length - 1));
    return [p[0] - ((b[1] - a[1]) / len) * k, p[1] + ((b[0] - a[0]) / len) * k];
  });
}

/** The line through the points as many short straight pieces: straight between two places, a smooth curve through more. */
function sampled(pts: XY[]): XY[] {
  if (pts.length < 3) return pts;
  const out: XY[] = [pts[0]!];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = spline(pts, i);
    for (let k = 1; k <= 10; k++) {
      const u = k / 10;
      const at = (a: 0 | 1) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * u + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * u * u + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * u * u * u);
      out.push([at(0), at(1)]);
    }
  }
  return out;
}

/** The point a fraction `f` of the way along the line, the way the line runs there, and the piece it is on. */
function walk(poly: XY[], f: number): { xy: XY; deg: number; i: number } {
  const acc = [0];
  for (let i = 1; i < poly.length; i++) acc.push(acc[i - 1]! + Math.hypot(poly[i]![0] - poly[i - 1]![0], poly[i]![1] - poly[i - 1]![1]));
  const d = unit(f) * acc.at(-1)!;
  let i = 1;
  while (i < poly.length - 1 && acc[i]! < d) i++;
  const a = poly[i - 1]!;
  const b = poly[i] ?? a;
  const k = (d - acc[i - 1]!) / (acc[i]! - acc[i - 1]! || 1);
  return { xy: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], deg: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, i };
}

/** The line from its start as far as fraction `f`. */
function upTo(poly: XY[], f: number): XY[] {
  const end = walk(poly, f);
  return [...poly.slice(0, end.i), end.xy];
}

const polyline = (pts: XY[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${fmt(p)}`).join('');

/** Seconds since the mark was put down; `Infinity` (everything as it ends up) when it does not move. */
function useClock(run: boolean): number {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setT(Infinity);
    const t0 = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      setT((now - t0) / 1000);
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return run ? t : Infinity;
}

/** When the thing happened, lettered on a slip beside its mark. */
function Tag({ at, text, lead, maxX = Infinity }: { at: XY; text: string; lead?: boolean; maxX?: number }) {
  const w = text.length * 7.4 + 16;
  // Centred over a place; or leading a line of writing, when it heads a note. Kept whole on the chart: never run under the tray or off the left edge.
  const cx = Math.max(w / 2 + 6, Math.min(at[0] + (lead ? w / 2 : 0), maxX - w / 2 - 6));
  return (
    <g transform={`translate(${cx.toFixed(1)} ${at[1].toFixed(1)})`} className="pencil-fade" data-ink="slip">
      <rect x={-w / 2} y={-10} width={w} height={17} rx="2" fill="var(--color-ink)" fillOpacity="0.85" stroke={PAST} strokeWidth="1" strokeDasharray="3 2" />
      <text y={2.5} textAnchor="middle" fontSize="10.5" letterSpacing="1.2" fill="var(--color-paper)">
        {text.toUpperCase()}
      </text>
    </g>
  );
}

/** Word on its way: an envelope edged in the colour of the side that sent it. */
function Envelope({ at, color, past, opacity = 1 }: { at: XY; color: string; past: boolean; opacity?: number }) {
  return (
    <g transform={`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)})`} opacity={opacity}>
      <rect x="-11" y="-7.5" width="22" height="15" rx="1" fill={past ? PAST : 'var(--color-paper)'} stroke={color} strokeWidth="1.8" />
      <path d="M-11 -7.5L0 1.5L11 -7.5" fill="none" stroke="var(--color-ink)" strokeWidth="1.3" strokeLinejoin="round" />
    </g>
  );
}

/** Animals on the move: broad pencilled flows, arrowheads at their ends, and specks running along them. */
function MigrateMark({ gesture, features, at, ghost, maxX }: Props) {
  const flows = (gesture.flows ?? [])
    .map((flow) => flow.flatMap((r) => resolveRef(r, features)?.points ?? []).map(at))
    .filter((pts) => pts.length >= 2);
  const ends = gesture.refs.map((r) => resolveRef(r, features)).filter((r): r is ResolvedRef => !!r);
  // Where each flow comes from is named in pencil when it is not a plotted feature.
  const starts = (gesture.flows ?? [])
    .map((flow) => (flow[0] ? resolveRef(flow[0], features) : undefined))
    .filter((r): r is ResolvedRef => !!r && !r.featureId);
  const line = { fill: 'none', stroke: PENCIL, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const draw = ghost ? undefined : 'pencil-draw';
  const first = flows[0];
  // Beside the middle of the first flow, clear of the place names at its ends.
  const mid = first ? bowed(first)[Math.floor(bowed(first).length / 2)]! : ([0, 0] as XY);
  const noteAt: XY = [mid[0] + 26, mid[1]];
  return (
    <g opacity={ghost ? 0.3 : 1} pointerEvents="none">
      <g filter="url(#rough)">
        {flows.map((raw, i) => {
          const pts = bowed(raw);
          const end = pts.at(-1)!;
          const before = pts.at(-2)!;
          const deg = (Math.atan2(end[1] - before[1], end[0] - before[0]) * 180) / Math.PI;
          // A broad movement, not a column: three strands that spread out at the start and gather at the end.
          const strands = [-1, 0, 1].map((side) => smooth(offset(pts, side * 15)));
          return (
            <g key={i}>
              <path d={smooth(pts)} {...line} strokeWidth="34" strokeOpacity="0.09" />
              {strands.map((d, j) => (
                <path key={j} d={d} {...line} strokeWidth={j === 1 ? 2.6 : 1.6} strokeOpacity={j === 1 ? 1 : 0.75} strokeDasharray={ghost ? '0.02 0.02' : undefined} pathLength={1} className={draw} style={{ animationDelay: `${i * 0.25 + j * 0.12}s` }} />
              ))}
              <path d="M0 0L-15 -8L-11 0L-15 8Z" fill={PENCIL} transform={`translate(${fmt(end)}) rotate(${deg})`} className={ghost ? undefined : 'pencil-land'} style={{ animationDelay: `${0.6 + i * 0.25}s` }} />
              {!ghost &&
                strands.flatMap((d, j) =>
                  [0, 1, 2, 3].map((k) => (
                    <circle key={`${j}-${k}`} r="2.4" fill="var(--color-enemy)" stroke="var(--color-ink)" strokeWidth="0.7">
                      <animateMotion dur="6s" begin={`${-(k * 1.5) - j * 0.55 - i * 0.37}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  )),
                )}
            </g>
          );
        })}
        {ends.map((r, i) => (
          <path key={`end${i}`} d={ring(at(r.points[0]!), 22)} {...line} strokeWidth="2.6" pathLength={1} className={draw} style={{ animationDelay: `${0.9 + i * 0.3}s` }} />
        ))}
      </g>
      {!ghost &&
        pencilSpots(
          [...starts, ...ends.filter((r) => !r.featureId)]
            .filter((r, i, all) => all.findIndex((o) => o.label === r.label) === i)
            .map((r) => ({ label: r.label, xy: at(r.points[0]!) })),
          12.5,
          offLimits((maxX ?? Infinity) - 10),
        ).map((n) => (
          <text key={n.label} x={n.at.x} y={n.at.y} textAnchor={n.at.anchor} fontSize="12.5" fill={PENCIL} style={HALO} className="pencil-land" data-ink="pencil">
            {n.label}
          </text>
        ))}
      {!ghost && gesture.note && (
        <text x={noteAt[0]} y={noteAt[1]} fontSize="13" fontStyle="italic" fill={PENCIL} style={HALO} className="pencil-land" data-ink="pencil">
          {gesture.note}
        </text>
      )}
    </g>
  );
}

/**
 * A gesture and whatever follows it. One still mark is simply drawn; a chain
 * is played in order, each gesture joining the ones before it, and a chain
 * with a marker or an envelope in it plays again after a rest.
 */
export function GestureMark(props: Props) {
  const chain = gestureChain(props.gesture);
  const moving = chain.some((g) => g.kind === 'MOVE' || g.kind === 'SIGNAL');
  const clock = useClock(!props.ghost && (moving || chain.length > 1));
  const starts = chain.map((_, i) => chain.slice(0, i).reduce((sum, g) => sum + (TURN_S[g.kind] ?? 1.5), 0));
  const whole = starts.at(-1)! + (TURN_S[chain.at(-1)!.kind] ?? 1.5) + REST_S;
  const lap = moving && Number.isFinite(clock) ? Math.floor(clock / whole) : 0;
  const now = clock - lap * whole;
  // What the gestures before one have written: the next writes its note and its dated slip clear of them.
  const written: Box[] = [];
  return (
    <>
      {chain.map((gesture, i) => (now >= starts[i]! ? <Fragment key={`${lap}:${i}`}>{step({ ...props, gesture, t: now - starts[i]! }, written)}</Fragment> : null))}
    </>
  );
}

/** One gesture of a chain, drawn; its lettering is added to `written`. Not a component, so a chain can be laid out in order in one pass. */
function step(props: StepProps, written: Box[]): React.ReactNode {
  const { gesture, features, at, kmToPx, ghost = false, t } = props;
  if (gesture.kind === 'MIGRATE') return <MigrateMark {...props} />;
  const refs = gesture.refs.map((r) => resolveRef(r, features)).filter((r): r is ResolvedRef => !!r);
  if (refs.length === 0) return null;
  const lone = refs.length === 1 && gesture.kind === 'MOVE';
  const toPlace = (gesture.kind === 'MOVE' || gesture.kind === 'SIGNAL') && !lone;
  const geo = refs.flatMap((r) => (toPlace ? [r.points[Math.floor((r.points.length - 1) / 2)]!] : r.points));
  const pts = geo.map(at);
  const past = !!gesture.earlier;
  const PENCIL = past ? PAST : NOW;
  const draw = ghost ? undefined : past ? 'pencil-fade' : 'pencil-draw';
  // An earlier mark is broken (in units of the path's own length, which every drawn path sets to 1).
  const line = { fill: 'none', stroke: PENCIL, strokeLinecap: 'round', strokeLinejoin: 'round', ...(past && { strokeDasharray: '0.034 0.024' }) } as const;
  const mover = gesture.mover ? features.find((f) => f.featureId === gesture.mover) : undefined;
  // Whose it is stays plain even for what happened earlier; the broken line, the hollow marker and the slip say when.
  const side = SIDE[mover?.allegiance ?? gesture.side ?? 'FRIENDLY'];
  let tagAt: XY = [pts[0]![0], pts[0]![1] - 38];
  /** A track or a message has no one place to hang the date on: it heads the note instead. */
  const tagLeads = gesture.kind === 'MOVE' || gesture.kind === 'SIGNAL';
  /** Markers and envelopes: drawn crisp, over the pencil. */
  let pieces: React.ReactNode = null;
  // Places that are not plotted features have no label on the chart, so the pencil names them.
  const names = namedPlaces({ ...gesture, then: undefined }).map((r) => ({ label: r.label, xy: at(r) }));
  const last = pts.at(-1)!;

  let marks: React.ReactNode = null;
  let noteAt: XY = [last[0] + 20, last[1] - 18];

  switch (gesture.kind) {
    case 'POINT':
      marks = refs.map((r, i) => {
        const mid = at(r.points[Math.floor((r.points.length - 1) / 2)]!);
        return <path key={i} d={ring(mid, 21)} {...line} strokeWidth="2.6" pathLength={1} className={draw} style={{ animationDelay: `${0.25 + i * 0.4}s` }} />;
      });
      break;
    case 'CIRCLE': {
      const r = Math.max(18, kmToPx(gesture.radiusKm ?? 1));
      marks = <path d={ring(pts[0]!, r)} {...line} strokeWidth="2.6" pathLength={1} className={draw} />;
      noteAt = [pts[0]![0] + r * 0.75, pts[0]![1] - r * 0.75 - 6];
      tagAt = [pts[0]![0], pts[0]![1] - r - 18];
      break;
    }
    case 'MOVE': {
      const track = sampled(pts);
      const leg = gesture.leg ?? 'ARRIVED';
      const u = t / MOVE_S;
      // RECALLED: out, a pause at the turn, and back to where it started.
      const frac = leg === 'ARRIVED' ? ease(u) : leg === 'BOUND' ? UNDER_WAY * ease(u) : u < 0.45 ? UNDER_WAY * ease(u / 0.45) : u < 0.58 ? UNDER_WAY : UNDER_WAY * (1 - ease((u - 0.58) / 0.42));
      const turned = leg === 'RECALLED' && u >= 0.45;
      const here = walk(track, frac);
      const end = walk(track, 1);
      const turn = walk(track, UNDER_WAY);
      const arrived = leg === 'ARRIVED' && frac >= 0.999;
      marks = (
        <>
          {/* Where it was going: the whole track, faint. Only its named places are known; the line between is not. */}
          <path d={polyline(track)} fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.45" />
          <path d={polyline(track)} fill="none" stroke={side} strokeWidth="1.8" strokeDasharray="2 6" strokeLinecap="round" strokeOpacity="0.9" className={ghost ? undefined : 'pencil-fade'} />
          {/* Where it has been. */}
          <path d={polyline(upTo(track, turned ? UNDER_WAY : frac))} fill="none" stroke={side} strokeWidth="2.6" strokeDasharray="9 5" strokeLinejoin="round" />
          <path d="M-12 -6.5L0 0L-12 6.5" fill={arrived ? side : 'none'} stroke={side} strokeWidth="2" strokeLinejoin="round" transform={`translate(${fmt(end.xy)}) rotate(${end.deg})`} className={ghost ? undefined : 'pencil-fade'} />
          {turned && <path d="M-9 -7H0A7 7 0 0 1 0 7H-9M-4 3L-9 7L-4 11" fill="none" stroke={side} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${fmt(turn.xy)}) rotate(${turn.deg})`} />}
        </>
      );
      if (!ghost) {
        const [x, y] = here.xy;
        const back = turned && u < 1;
        // A recall is an order received on the way: it reaches the marker, and the marker turns.
        const word = leg === 'RECALLED' ? ease((u - 0.22) / 0.22) : 0;
        const marker =
          mover?.kind === 'UNIT' ? (
            <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <rect x="-11" y="-7" width="22" height="14" fill="var(--color-sea)" stroke={side} strokeWidth="2" />
              <path d="M-11 -7L11 7M-11 7L11 -7" stroke={side} strokeWidth="1" strokeOpacity="0.6" />
            </g>
          ) : (
            <path d="M11 0L-8 -7L-4 0L-8 7Z" fill={past ? 'var(--color-sea)' : side} stroke={past ? side : 'var(--color-ink)'} strokeWidth="1.4" strokeLinejoin="round" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${here.deg + (back ? 180 : 0)})`} />
          );
        pieces = (
          <>
            {marker}
            {word > 0 && <Envelope at={[turn.xy[0], turn.xy[1] - 20 - 40 * (1 - word)]} color={side} past={past} opacity={word} />}
          </>
        );
      }
      const mid = walk(track, 0.55).xy;
      noteAt = [mid[0] + 14, mid[1] - 12];
      break;
    }
    case 'SIGNAL': {
      const to = pts.at(-1)!;
      const from = pts.length > 1 ? pts[0]! : undefined;
      const p = ease(t / SIGNAL_S);
      const bow = 0.1;
      let env: XY = [to[0], to[1] - 16 - 44 * (1 - p)];
      if (from) {
        const c: XY = [(from[0] + to[0]) / 2 - (to[1] - from[1]) * bow, (from[1] + to[1]) / 2 + (to[0] - from[0]) * bow];
        const q = (a: 0 | 1) => (1 - p) * (1 - p) * from[a] + 2 * (1 - p) * p * c[a] + p * p * to[a];
        // It comes to rest just above the receiver, so the plot under it stays readable.
        env = [q(0), q(1) - 16 * p];
        marks = (
          <>
            <path d={stroke([from, to], bow)} fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.45" />
            <path d={stroke([from, to], bow)} fill="none" stroke={side} strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" className={ghost ? undefined : 'pencil-fade'} />
            <path d="M-9 -5L0 0L-9 5" fill="none" stroke={side} strokeWidth="1.8" strokeLinejoin="round" transform={`translate(${fmt(to)}) rotate(${heading([from, to], bow)})`} className={ghost ? undefined : 'pencil-fade'} />
          </>
        );
        noteAt = [c[0] + 14, c[1] - 12];
      } else noteAt = [to[0] + 24, to[1] - 36];
      if (!ghost) {
        const rung = unit((t - SIGNAL_S) / 0.8);
        pieces = (
          <>
            {t >= SIGNAL_S && rung < 1 && <circle cx={to[0]} cy={to[1]} r={10 + 20 * rung} fill="none" stroke={side} strokeWidth="2" strokeOpacity={1 - rung} />}
            <Envelope at={env} color={side} past={past} opacity={from ? 1 : p} />
          </>
        );
      }
      break;
    }
    case 'SWEEP': {
      const bow = 0.14;
      marks = (
        <>
          <path d={pts.length > 2 ? smooth(pts) : stroke(pts, bow)} {...line} strokeWidth="3" pathLength={1} className={draw} />
          <path d="M0 0L-15 -7L-11 0L-15 7Z" fill={PENCIL} transform={`translate(${fmt(last)}) rotate(${pts.length > 2 ? walk(sampled(pts), 1).deg : heading(pts, bow)})`} className={ghost ? undefined : 'pencil-land'} />
        </>
      );
      // Beside the middle of the stroke, on its outer side, so it clears the place names at either end.
      if (pts.length === 2) {
        const [x1, y1] = pts[0]!;
        const [x2, y2] = pts[1]!;
        const len = Math.hypot(x2 - x1, y2 - y1) || 1;
        const side = (x2 - x1) * bow >= 0 ? 1 : -1;
        noteAt = [(x1 + x2) / 2 - ((y2 - y1) * bow) / 2 + 12 * side * Math.abs((y2 - y1) / len) + 8, (y1 + y2) / 2 + ((x2 - x1) * bow) / 2 + 4];
      } else {
        const mid = pts[Math.floor(pts.length / 2)]!;
        noteAt = [mid[0] + 14, mid[1] - 10];
      }
      break;
    }
    case 'TRACE':
      marks = (
        <>
          <path d={stroke(pts, 0)} {...line} strokeWidth="9" strokeOpacity="0.28" pathLength={1} className={draw} />
          <path d={stroke(pts, 0)} {...line} strokeWidth="2" pathLength={1} className={draw} />
        </>
      );
      noteAt = [pts[Math.floor(pts.length / 2)]![0] + 14, pts[Math.floor(pts.length / 2)]![1] - 14];
      break;
    case 'SCATTER': {
      // Short pencil flicks breaking outwards from the herd: "and they ran".
      const herd = features.find((f) => f.featureId === refs[0]!.featureId);
      const r = Math.max(16, kmToPx(herd?.radiusKm ?? 1));
      const [cx, cy] = pts[0]!;
      marks = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = ((i * 60 + 17 + (i % 2) * 14) * Math.PI) / 180;
        const from: XY = [cx + Math.cos(a) * r * 1.05, cy + Math.sin(a) * r * 1.05];
        const to: XY = [cx + Math.cos(a) * r * 1.55, cy + Math.sin(a) * r * 1.55];
        const deg = (a * 180) / Math.PI;
        return (
          <g key={i}>
            <path d={stroke([from, to], 0.08 * (i % 2 ? 1 : -1))} {...line} strokeWidth="2.4" pathLength={1} className={draw} style={{ animationDelay: `${0.5 + i * 0.12}s` }} />
            <path d="M0 0L-9 -4L-7 0L-9 4Z" fill={PENCIL} transform={`translate(${fmt(to)}) rotate(${deg})`} className={ghost ? undefined : 'pencil-land'} />
          </g>
        );
      });
      noteAt = [cx + r * 1.15, cy - r * 1.25];
      break;
    }
    case 'SPAN': {
      const a = pts[0]!;
      const b = pts[1] ?? a;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = (-(b[1] - a[1]) / len) * 8;
      const ny = ((b[0] - a[0]) / len) * 8;
      const tick = ([x, y]: XY) => `M${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}L${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`;
      const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      marks = (
        <>
          <path d={`M${fmt(a)}L${fmt(b)}`} {...line} strokeWidth="2" strokeDasharray="0.04 0.025" pathLength={1} className={ghost ? undefined : 'pencil-land'} />
          <path d={tick(a) + tick(b)} {...line} strokeWidth="2.6" strokeDasharray={undefined} />
          {!ghost && geo[1] && (
            <text x={mid[0] + nx * 1.6} y={mid[1] + ny * 1.6 + 4} textAnchor="middle" fontSize="12.5" fill={PENCIL} style={HALO} className="pencil-land" data-ink="pencil">
              {distanceLabel(geo[0]!, geo[1])}
            </text>
          )}
        </>
      );
      noteAt = [mid[0] - nx * 2.2, mid[1] - ny * 2.2 + 4];
      break;
    }
  }

  // A note that would run under the exhibit tray is written leftwards from the mark's left side instead; failing that, it is pulled back to end at the tray.
  const noteW = (gesture.note?.length ?? 0) * 7.9;
  const limit = (props.maxX ?? Infinity) - 10;
  const left = Math.min(...pts.map((p) => p[0])) - 26;
  const over = gesture.kind !== 'SPAN' && noteAt[0] + noteW > limit;
  const flip = over && left - noteW > 12;
  const noteX = flip ? left : over ? Math.max(12, limit - noteW) : noteAt[0];
  const noteAnchor = gesture.kind === 'SPAN' ? 'middle' : flip ? 'end' : 'start';
  // Moved up or down a line at a time until it is clear of the plots' lettering.
  const slipW = (gesture.earlier?.length ?? 0) * 7.4 + 16;
  const avoid = [...(props.avoid ?? []), ...written];
  const clear = (d: number) => {
    if (!free(textBox(noteX, noteAt[1] + d, gesture.note!, 13, noteAnchor), avoid)) return false;
    // The dated slip rides a line above the note: it must be clear too.
    if (!gesture.earlier) return true;
    const sx = noteX - (flip ? noteW : 0);
    return free({ x0: sx, x1: sx + slipW, y0: noteAt[1] + d - 36, y1: noteAt[1] + d - 15 }, avoid);
  };
  const noteDy = gesture.note ? ([0, -18, 18, -36, 36, -54, 54, -72, 72, -90, 90, -108, 108].find(clear) ?? 0) : 0;
  const noteY = noteAt[1] + noteDy;
  // The date heads the note where there is one (a place's own label stays clear); alone, it sits over the place.
  const heads = tagLeads || !!gesture.note;
  // A place an earlier gesture of the chain has already named is not named twice.
  const same = (a: Box, b: Box) => Math.abs(a.x0 - b.x0) < 1 && Math.abs(a.x1 - b.x1) < 1 && Math.abs(a.y0 - b.y0) < 1;
  const nameBox = (n: { label: string; at: { x: number; y: number; anchor: 'start' | 'middle' | 'end' } }) => textBox(n.at.x, n.at.y, n.label, 12.5, n.at.anchor);
  const spots = ghost ? [] : pencilSpots(names, 12.5, offLimits(limit)).filter((n) => !written.some((w) => same(w, nameBox(n))));
  if (!ghost) {
    written.push(...spots.map(nameBox));
    if (gesture.note) written.push(textBox(noteX, noteY, gesture.note, 13, noteAnchor));
    if (gesture.earlier) {
      const sx = heads ? noteX - (flip ? noteW : 0) : tagAt[0] - slipW / 2;
      const sy = heads ? noteY - 24 : tagAt[1];
      written.push({ x0: sx, x1: sx + slipW, y0: sy - 12, y1: sy + 9 });
    }
  }

  return (
    <g opacity={ghost ? 0.3 : 1} pointerEvents="none">
      <g filter="url(#rough)" opacity={past ? 0.85 : 1}>
        {marks}
      </g>
      {pieces}
      {!ghost && gesture.earlier && <Tag at={heads ? [noteX - (flip ? noteW : 0), noteY - 24] : tagAt} text={gesture.earlier} lead={heads} maxX={limit} />}
      {spots.map((n) => (
        <text key={n.label} x={n.at.x} y={n.at.y} textAnchor={n.at.anchor} fontSize="12.5" fill={PENCIL} style={HALO} className="pencil-land" data-ink="pencil">
          {n.label}
        </text>
      ))}
      {!ghost && gesture.note && (
        <text x={noteX} y={noteY} fontSize="13" fontStyle="italic" textAnchor={noteAnchor} fill={PENCIL} style={HALO} className="pencil-land" data-ink="pencil">
          {gesture.note}
        </text>
      )}
    </g>
  );
}
