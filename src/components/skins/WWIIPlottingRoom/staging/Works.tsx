import type { Fieldwork, ObstacleKind, WorkKind, WorkState } from '../../../../types/briefing';
import { blownIn, crenellate, lineLength, pointAlong, spots, stations, svgPath, zigzag, type XY } from '../works';

/**
 * A field work as a trench map draws it: the toothed trace of a fire trench, the zigzag of an
 * approach trench, crosses along a wire belt, arches for dugouts, a bastioned outline for a fort,
 * stippled holes for shell-torn ground; and a defended coast: casemates with the ground their guns
 * swept, belts of beach obstacles, minefields, walls, ditches, banks, hedgerows and flooded ground.
 * Used by the briefing chart and by the replay, which fades
 * one state into the next as a work is knocked about or dug. Fact-free: where a work runs and what
 * state it is in come from the data.
 */

interface Props {
  work: Pick<Fieldwork, 'kind' | 'state' | 'obstacle' | 'bearingDeg' | 'arcDeg'> & { basis?: Fieldwork['basis'] };
  /** The work's path on the chart, or its one position. */
  points: XY[];
  /** A HEDGEROW net: every hedge its own line (in place of `points`). */
  nets?: XY[][];
  /** `rangeKm` on the chart: how far the fan of its guns is drawn. */
  rangePx?: number;
  /** CRATERS and RUINS: their radius on the chart. */
  radiusPx?: number;
  color: string;
  /** Seeds what is drawn at random (which bays are blown in, where the holes lie). */
  seed: string;
  opacity?: number;
  /** The plot is only suspected or probable: drawn fainter and broken. */
  dash?: string;
  /** How much larger than its plain size a line work is drawn (1 to 2): close in, a trench's bays open out with the men in them. */
  scale?: number;
  /** Where north points on the chart at the work, in degrees clockwise from its top (`Projection.northAt`): turns a bearing. 0 on a flat sheet. */
  north?: number;
  /** DEVASTATION coming on: only the part within this circle (chart pixels) is drawn, so it spreads outward from a burst. */
  spread?: { x: number; y: number; r: number };
}

const LINE_KINDS = new Set<WorkKind>(['TRENCH', 'COMMUNICATION', 'WIRE', 'WALL', 'DITCH', 'BANK', 'HEDGEROW']);
/** Drawn along a path when they have one, round a point when they have not. */
const EITHER_KINDS = new Set<WorkKind>(['DUGOUTS', 'OBSTACLES', 'MINEFIELD']);
const WATER = '#6f9fb8';
const HEDGE = '#7f9a5c';

export function WorkMark({ work, points, nets, rangePx = 0, radiusPx = 0, color, seed, opacity = 1, dash, scale = 1, north = 0, spread }: Props) {
  const state: WorkState = work.state ?? 'INTACT';
  if (work.kind === 'DEVASTATION') return <Devastation state={state} reconstructed={work.basis !== 'SURVEYED'} points={points} radiusPx={radiusPx} seed={seed} opacity={opacity} dash={dash} spread={spread} />;
  const k = Math.max(1, Math.min(2, scale));
  if (nets)
    return (
      <g opacity={opacity}>
        {nets.map((pts, i) => (pts.length > 1 ? <Coastal key={i} kind="HEDGEROW" state={state} pts={pts} color={color} seed={`${seed}:${i}`} dash={dash} k={k} /> : null))}
      </g>
    );
  if (points.length === 0) return null;
  if (work.kind === 'INUNDATION' && points.length > 2) return <Flood d={`${svgPath(points)}Z`} box={points} seed={seed} opacity={opacity} dash={dash} />;
  if (points.length > 1 && (LINE_KINDS.has(work.kind) || EITHER_KINDS.has(work.kind))) {
    if (work.kind === 'TRENCH' || work.kind === 'COMMUNICATION' || work.kind === 'WIRE' || work.kind === 'DUGOUTS') return <LineWork kind={work.kind} state={state} pts={points} color={color} seed={seed} opacity={opacity} dash={dash} k={k} />;
    return (
      <g opacity={opacity}>
        <Coastal kind={work.kind} state={state} pts={points} color={color} seed={seed} dash={dash} k={k} obstacle={work.obstacle} />
      </g>
    );
  }
  const [x, y] = points[0]!;
  // A compass bearing on the sheet: turned by where north points there.
  const bearing = work.bearingDeg === undefined ? undefined : work.bearingDeg + north;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity} stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}>
      {bearing !== undefined && work.arcDeg !== undefined && rangePx > 12 && state !== 'LEVELLED' && <Fan bearingDeg={bearing} arcDeg={work.arcDeg} r={rangePx} color={color} quiet={state === 'BATTERED'} />}
      <PointWork kind={work.kind} state={state} color={color} seed={seed} radiusPx={radiusPx} bearingDeg={bearing} obstacle={work.obstacle} />
    </g>
  );
}

/** The ground a gun swept: a fan from its embrasure, as a fire plan draws it. */
function Fan({ bearingDeg, arcDeg, r, color, quiet }: { bearingDeg: number; arcDeg: number; r: number; color: string; quiet: boolean }) {
  const half = (Math.min(170, arcDeg) * Math.PI) / 360;
  const b = (bearingDeg * Math.PI) / 180;
  const pt = (a: number): string => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
  return (
    <g strokeDasharray="none">
      <path d={`M0 0L${pt(b - half)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${pt(b + half)}Z`} fill={color} fillOpacity={quiet ? 0.035 : 0.07} stroke="none" />
      <path d={`M0 0L${pt(b - half)}M0 0L${pt(b + half)}`} stroke={color} strokeOpacity={quiet ? 0.25 : 0.5} strokeWidth="0.8" strokeDasharray="6 4" />
    </g>
  );
}

/** One obstacle, in plan, as a beach chart marks it. */
function obstacleGlyph(kind: ObstacleKind, i: number): string {
  const which = kind === 'MIXED' ? (['HEDGEHOGS', 'STAKES', 'RAMPS', 'GATES'] as const)[i % 4]! : kind;
  switch (which) {
    case 'GATES':
      return 'M-2.6 -2V2M2.6 -2V2M-2.6 0H2.6';
    case 'RAMPS':
      return 'M-2.8 2.2L2.8 -2.2M-2.8 2.2H0.4';
    case 'STAKES':
      return 'M0 2.4V-2.4M-1.3 -1.2L0 -2.6L1.3 -1.2';
    case 'TETRAHEDRA':
      return 'M0 -2.6L2.6 2.1H-2.6Z';
    case 'POLES':
      return 'M0 2.6V-2.6M-1.1 2.6H1.1';
    default:
      return 'M-2.5 -2.5L2.5 2.5M2.5 -2.5L-2.5 2.5M0 -3V3';
  }
}

/** The works of a defended coast that run along a line. */
function Coastal({ kind, state, pts, color, seed, dash, k, obstacle = 'MIXED' }: { kind: WorkKind; state: WorkState; pts: XY[]; color: string; seed: string; dash?: string; k: number; obstacle?: ObstacleKind }) {
  const plain = svgPath(pts);
  const levelled = state === 'LEVELLED';
  const gone = state === 'BATTERED' ? blownIn(seed, 0.3) : state === 'UNFINISHED' ? (i: number) => i % 3 === 2 : undefined;
  if (kind === 'OBSTACLES') {
    // A row of them, each its own mark; cleared stretches are gaps.
    const st = levelled ? [] : stations(pts, 7.5 * k, 3.5).filter((_, i) => !gone?.(i));
    return (
      <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
        <path d={plain} strokeOpacity={levelled ? 0.25 : 0.14} strokeWidth={levelled ? 0.7 : 5 * k} strokeDasharray={levelled ? '1 4' : undefined} />
        {st.map((s, i) => (
          <path key={i} d={obstacleGlyph(obstacle, i)} strokeWidth="0.95" strokeOpacity="0.95" strokeDasharray={dash} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) scale(${(0.8 * Math.sqrt(k)).toFixed(2)})`} />
        ))}
      </g>
    );
  }
  if (kind === 'MINEFIELD') {
    const st = levelled ? [] : stations(pts, 9 * k, 4.5).filter((_, i) => !gone?.(i));
    return (
      <g fill="none" stroke={color} strokeLinecap="round">
        <path d={plain} strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray={dash ?? '5 3'} />
        {st.map((s, i) => (
          <g key={i} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}>
            <circle r="2.1" fill="var(--color-sea)" fillOpacity="0.7" strokeWidth="0.9" />
            <circle r="0.7" fill={color} stroke="none" />
          </g>
        ))}
      </g>
    );
  }
  if (kind === 'WALL') {
    // A wall in plan: a heavy line, buttressed on one side.
    const st = levelled ? [] : stations(pts, 8 * k, 4).filter((_, i) => !gone?.(i));
    return (
      <g fill="none" stroke={color} strokeLinecap="butt" strokeLinejoin="round">
        <path d={plain} strokeWidth={levelled ? 0.8 : 2.4 * Math.sqrt(k)} strokeOpacity={levelled ? 0.4 : 0.95} strokeDasharray={levelled ? '1 3' : state === 'BATTERED' ? '9 3' : state === 'UNFINISHED' ? '4 3' : dash} />
        <path d={st.map((s) => `M${s.x.toFixed(1)} ${s.y.toFixed(1)}l${(-s.ty * 3.2).toFixed(1)} ${(s.tx * 3.2).toFixed(1)}`).join('')} strokeWidth="0.9" strokeOpacity="0.8" />
      </g>
    );
  }
  if (kind === 'DITCH') {
    // An anti-tank ditch: two lips and the dark between them.
    return (
      <g fill="none" strokeLinecap="butt" strokeLinejoin="round">
        <path d={plain} stroke={color} strokeWidth={5 * Math.sqrt(k)} strokeOpacity={levelled ? 0.2 : 0.9} strokeDasharray={levelled ? '2 4' : state === 'UNFINISHED' ? '8 5' : dash} />
        <path d={plain} stroke="#0d0f0c" strokeWidth={3 * Math.sqrt(k)} strokeOpacity={levelled ? 0.3 : 0.9} strokeDasharray={state === 'UNFINISHED' ? '8 5' : undefined} />
        <path d={stations(pts, 6 * k, 3).map((s) => `M${(s.x - s.ty * 1.3).toFixed(1)} ${(s.y + s.tx * 1.3).toFixed(1)}l${(s.ty * 2.6).toFixed(1)} ${(-s.tx * 2.6).toFixed(1)}`).join('')} stroke={color} strokeWidth="0.6" strokeOpacity="0.55" />
      </g>
    );
  }
  if (kind === 'BANK') {
    // A bank of shingle or earth: stones heaped along a line, and the shadow of its lee.
    const st = stations(pts, 3.4 * k, 1.5);
    const sp = spots(seed, Math.max(8, st.length));
    return (
      <g stroke="none">
        <path d={plain} fill="none" stroke={color} strokeOpacity="0.16" strokeWidth={6 * k} strokeLinecap="round" />
        <path d={st.map((s, i) => `M${(s.x + sp[i * 4]! * 2.6 * k).toFixed(1)} ${(s.y + sp[i * 4 + 1]! * 2.6 * k).toFixed(1)}h0.01`).join('')} fill="none" stroke={color} strokeOpacity="0.9" strokeWidth={1.5} strokeLinecap="round" />
      </g>
    );
  }
  // HEDGEROW: the hedge on its bank, scalloped as a field survey draws one.
  const st = stations(pts, 5 * k, 2.5);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={plain} stroke={HEDGE} strokeOpacity={levelled ? 0.25 : 0.5} strokeWidth={levelled ? 0.8 : 2.6 * Math.sqrt(k)} strokeDasharray={levelled ? '1 4' : state === 'BATTERED' ? '10 4' : dash} />
      {!levelled && <path d={st.map((s, i) => `M${s.x.toFixed(1)} ${s.y.toFixed(1)}m${(-s.ty * (i % 2 ? 1.5 : -1.5)).toFixed(1)} ${(s.tx * (i % 2 ? 1.5 : -1.5)).toFixed(1)}h0.01`).join('')} stroke={HEDGE} strokeOpacity="0.95" strokeWidth={2.1 * Math.sqrt(k)} />}
    </g>
  );
}

const ASH = '#7a7771';
const RUBBLE = '#b4a68c';

/**
 * Ground laid waste, as a damage survey maps it: BATTERED (damaged) a broken hatch over the ground,
 * LEVELLED (destroyed or burnt out) a flat ash grey with nothing left on it. The outline is firm where
 * a survey drew it and dashed where it is this project's reconstruction. Drawn under everything that
 * stands on the chart, so places, fires and lettering show over it.
 */
function Devastation({ state, reconstructed, points, radiusPx, seed, opacity, dash, spread }: { state: WorkState; reconstructed: boolean; points: XY[]; radiusPx: number; seed: string; opacity: number; dash?: string; spread?: { x: number; y: number; r: number } }) {
  if (points.length === 0) return null;
  const safe = seed.replace(/[^a-zA-Z0-9_-]/g, '_');
  const [x, y] = points[0]!;
  const r = Math.max(5, radiusPx);
  const d = points.length > 2 ? `${svgPath(points)}Z` : `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0Z`;
  const levelled = state === 'LEVELLED';
  const outline = dash ?? (reconstructed ? '5 4' : undefined);
  return (
    <g opacity={opacity} clipPath={spread ? `url(#spread-${safe})` : undefined}>
      {spread && (
        <clipPath id={`spread-${safe}`}>
          <circle cx={spread.x.toFixed(1)} cy={spread.y.toFixed(1)} r={Math.max(0, spread.r).toFixed(1)} />
        </clipPath>
      )}
      {!levelled && (
        <pattern id={`hatch-${safe}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={RUBBLE} strokeWidth="1" strokeOpacity="0.7" strokeDasharray="3.5 1.6 1.2 1.6" />
        </pattern>
      )}
      <path d={d} fill={levelled ? ASH : RUBBLE} fillOpacity={levelled ? 0.66 : 0.1} stroke="none" />
      {!levelled && <path d={d} fill={`url(#hatch-${safe})`} stroke="none" />}
      <path d={d} fill="none" stroke={levelled ? '#cdc8be' : RUBBLE} strokeOpacity={levelled ? 0.75 : 0.85} strokeWidth={levelled ? 1.2 : 1} strokeDasharray={outline} strokeLinejoin="round" />
    </g>
  );
}

/** Flooded ground: water over the fields, hatched as a chart hatches a marsh. */
function Flood({ d, box, seed, opacity, dash }: { d: string; box: XY[]; seed: string; opacity: number; dash?: string }) {
  const id = `flood-${seed.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  const [x0, x1, y0, y1] = [Math.min(...box.map((p) => p[0])), Math.max(...box.map((p) => p[0])), Math.min(...box.map((p) => p[1])), Math.max(...box.map((p) => p[1]))];
  const rows: string[] = [];
  for (let y = Math.ceil(y0 / 7) * 7; y <= y1 && rows.length < 400; y += 7) rows.push(`M${x0.toFixed(0)} ${y}H${x1.toFixed(0)}`);
  return (
    <g opacity={opacity}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill={WATER} fillOpacity="0.3" stroke={WATER} strokeOpacity="0.8" strokeWidth="1" strokeDasharray={dash ?? '5 3'} strokeLinejoin="round" />
      <path d={rows.join('')} clipPath={`url(#${id})`} fill="none" stroke={WATER} strokeOpacity="0.5" strokeWidth="0.7" strokeDasharray="9 5" />
    </g>
  );
}

function LineWork({ kind, state, pts, color, seed, opacity, dash, k }: { kind: WorkKind; state: WorkState; pts: XY[]; color: string; seed: string; opacity: number; dash?: string; k: number }) {
  const length = lineLength(pts);
  const plain = svgPath(pts);
  const levelled = state === 'LEVELLED';
  const holes = state === 'BATTERED' || levelled ? <HolesAlong pts={pts} seed={seed} every={levelled ? 9 : 17} /> : null;
  // Too short on the chart to show its teeth: a plain stroke.
  if (length < 16)
    return (
      <g opacity={opacity}>
        <path d={plain} fill="none" stroke={color} strokeWidth={kind === 'TRENCH' ? 1.8 : 1.1} strokeLinecap="round" strokeDasharray={levelled ? '1 3' : dash} />
      </g>
    );
  if (kind === 'TRENCH') {
    const skip = levelled ? () => true : state === 'UNFINISHED' ? (i: number) => i % 3 === 2 : state === 'BATTERED' ? blownIn(seed, 0.26) : undefined;
    const runs = levelled ? [] : crenellate(pts, 6.5 * k, 4.6 * k, skip);
    return (
      <g opacity={opacity} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* The spoil thrown up either side */}
        <path d={plain} stroke={color} strokeOpacity={levelled ? 0.1 : 0.16} strokeWidth={7 * k} />
        {levelled || state === 'UNFINISHED' ? <path d={plain} stroke={color} strokeOpacity={levelled ? 0.6 : 0.5} strokeWidth="1" strokeDasharray={levelled ? '1 4' : '2 3'} /> : null}
        {runs.map((r, i) => (
          <path key={i} d={svgPath(r)} stroke={color} strokeWidth={(state === 'UNFINISHED' ? 1.2 : 1.6) * Math.sqrt(k)} strokeLinejoin="miter" strokeDasharray={dash} />
        ))}
        {holes}
      </g>
    );
  }
  if (kind === 'COMMUNICATION') {
    return (
      <g opacity={opacity} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={svgPath(zigzag(pts, 9 * k, 2.1 * k))} stroke={color} strokeOpacity={levelled ? 0.4 : 0.85} strokeWidth="1" strokeDasharray={levelled ? '1 3' : state === 'UNFINISHED' ? '4 3' : state === 'BATTERED' ? '7 3' : dash} />
        {holes}
      </g>
    );
  }
  if (kind === 'WIRE') {
    const gone = state === 'BATTERED' ? blownIn(seed, 0.3) : undefined;
    const posts = levelled ? [] : stations(pts, state === 'UNFINISHED' ? 13 : 8, 4).filter((_, i) => !gone?.(i));
    return (
      <g opacity={opacity} fill="none" stroke={color} strokeLinecap="round">
        <path d={plain} strokeOpacity={levelled ? 0.3 : 0.5} strokeWidth="0.7" strokeDasharray={levelled ? '1 4' : dash} />
        <path d={posts.map((s) => `M${(s.x - 2.2).toFixed(1)} ${(s.y - 2.2).toFixed(1)}l4.4 4.4m0 -4.4l-4.4 4.4`).join('')} strokeWidth="0.9" strokeOpacity="0.95" />
        {holes}
      </g>
    );
  }
  // Dugouts along a line: an arch every so often, opening to the rear as drawn.
  const arches = stations(pts, 15, 7);
  return (
    <g opacity={opacity} fill="none" stroke={color} strokeLinecap="round" strokeDasharray={dash}>
      <path d={plain} strokeOpacity="0.3" strokeWidth="0.8" strokeDasharray="1 3" />
      {arches.map((s, i) => (
        <path key={i} d="M-3.2 2V-0.5A3.2 3.2 0 0 1 3.2 -0.5V2" strokeWidth="1.3" strokeOpacity={levelled ? 0.35 : 1} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${((Math.atan2(s.ty, s.tx) * 180) / Math.PI).toFixed(0)})`} />
      ))}
      {holes}
    </g>
  );
}

function PointWork({ kind, state, color, seed, radiusPx, bearingDeg, obstacle = 'MIXED' }: { kind: WorkKind; state: WorkState; color: string; seed: string; radiusPx: number; bearingDeg?: number; obstacle?: ObstacleKind }) {
  const broken = state === 'BATTERED' ? '5 2.5' : state === 'LEVELLED' ? '1.5 3' : state === 'UNFINISHED' ? '3 2' : undefined;
  const ruined = state === 'BATTERED' || state === 'LEVELLED';
  switch (kind) {
    case 'FORT':
      // A polygonal fort in plan: the ditch, the rampart inside it, the barracks at the gorge.
      return (
        <g>
          <path d="M0 -9.5L9 -3.5L6.5 7.5H-6.5L-9 -3.5Z" fill="var(--color-sea)" fillOpacity="0.8" strokeWidth="1.7" strokeDasharray={broken} />
          <path d="M0 -6L5.6 -2.2L4 4.6H-4L-5.6 -2.2Z" strokeWidth="0.8" strokeOpacity="0.7" />
          <path d="M-3 7.5V5.2H3V7.5" strokeWidth="0.8" strokeOpacity="0.7" />
          {ruined && <Holes seed={seed} radius={11} n={state === 'LEVELLED' ? 9 : 5} />}
        </g>
      );
    case 'CASEMATE':
      // A concrete gun house in plan: thick walls, and the embrasure it looks out of.
      return (
        <g transform={`rotate(${(bearingDeg ?? 0).toFixed(0)})`}>
          <path d="M-5 5.5V-2.5L-2.2 -5.5H2.2L5 -2.5V5.5Z" fill="var(--color-sea)" fillOpacity="0.85" strokeWidth="2" strokeLinejoin="miter" strokeDasharray={broken} />
          {bearingDeg !== undefined && <path d="M0 0.5V-9" strokeWidth="1.6" />}
          <circle cy="1.2" r="1.3" fill={color} stroke="none" />
          {ruined && <Holes seed={seed} radius={9} n={state === 'LEVELLED' ? 7 : 4} />}
        </g>
      );
    case 'OBSTACLES': {
      // A field of them: posts in the meadows, stakes on a flat.
      const r = Math.max(9, radiusPx);
      const n = state === 'LEVELLED' ? 0 : Math.max(6, Math.min(90, Math.round((r * r) / (state === 'BATTERED' || state === 'UNFINISHED' ? 90 : 55))));
      const sp = spots(seed, n);
      return (
        <g>
          <circle r={r} fill={color} fillOpacity="0.04" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2 4" />
          {Array.from({ length: n }, (_, i) => (
            <path key={i} d={obstacleGlyph(obstacle, i)} strokeWidth="0.9" transform={`translate(${(sp[i * 4]! * r * 0.9).toFixed(1)} ${(sp[i * 4 + 1]! * r * 0.9).toFixed(1)}) scale(0.8)`} />
          ))}
        </g>
      );
    }
    case 'MINEFIELD': {
      const r = Math.max(9, radiusPx);
      const n = state === 'LEVELLED' ? 0 : Math.max(5, Math.min(60, Math.round((r * r) / 80)));
      const sp = spots(seed, n);
      return (
        <g>
          <circle r={r} fill={color} fillOpacity="0.05" strokeOpacity="0.6" strokeWidth="0.9" strokeDasharray="5 3" />
          {Array.from({ length: n }, (_, i) => (
            <g key={i} transform={`translate(${(sp[i * 4]! * r * 0.88).toFixed(1)} ${(sp[i * 4 + 1]! * r * 0.88).toFixed(1)})`}>
              <circle r="1.9" fill="var(--color-sea)" fillOpacity="0.7" strokeWidth="0.8" />
              <circle r="0.6" fill={color} stroke="none" />
            </g>
          ))}
        </g>
      );
    }
    case 'INUNDATION': {
      const r = Math.max(9, radiusPx);
      return (
        <g strokeDasharray="none">
          <Flood d={`M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0`} box={[[-r, -r], [r, r]]} seed={seed} opacity={1} />
        </g>
      );
    }
    case 'STRONGPOINT':
      return (
        <g>
          {radiusPx > 9 && <circle r={radiusPx} fill={color} fillOpacity="0.05" strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="4 3" />}
          <path d="M-5.5 -3.5L0 -6.5L5.5 -3.5V4L0 6.5L-5.5 4Z" fill="var(--color-sea)" fillOpacity="0.75" strokeWidth="1.5" strokeDasharray={broken} />
          <circle r="1.2" fill={color} stroke="none" />
          {ruined && <Holes seed={seed} radius={8} n={4} />}
        </g>
      );
    case 'BATTERY':
      // Gun pits in a row, each a small horseshoe open to the rear.
      return (
        <g strokeWidth="1.3" strokeDasharray={broken}>
          {[-7.5, -2.5, 2.5, 7.5].map((x) => (
            <path key={x} d={`M${x - 1.9} 2.2V0A1.9 1.9 0 0 1 ${x + 1.9} 0V2.2`} />
          ))}
          <path d="M-9.5 5H9.5" strokeWidth="0.7" strokeOpacity="0.6" />
          {ruined && <Holes seed={seed} radius={9} n={4} />}
        </g>
      );
    case 'DUGOUTS':
      return (
        <g strokeWidth="1.4" strokeDasharray={broken}>
          <path d="M-7 3.5V0A3.4 3.4 0 0 1 -0.2 0V3.5M0.2 3.5V0A3.4 3.4 0 0 1 7 0V3.5" />
          <path d="M-8.5 3.5H8.5" strokeWidth="0.8" strokeOpacity="0.6" />
        </g>
      );
    case 'POST':
      return (
        <g strokeDasharray={broken}>
          <path d="M-4.5 4.5H4.5L0 -5Z" fill="var(--color-sea)" fillOpacity="0.75" strokeWidth="1.4" />
          <circle cy="1.4" r="1" fill={color} stroke="none" />
        </g>
      );
    case 'RUINS': {
      const r = Math.max(9, radiusPx);
      const sp = spots(seed, 24);
      const n = Math.max(5, Math.min(24, Math.round((r * r) / 60)));
      return (
        <g>
          <circle r={r} fill={color} fillOpacity="0.05" strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray="2 4" />
          {/* What is left of walls: broken corners, no two alike */}
          <path
            d={Array.from({ length: n }, (_, i) => {
              const [x, y, a] = [sp[i * 4]! * r * 0.86, sp[i * 4 + 1]! * r * 0.86, sp[i * 4 + 2]! * 6.28];
              const [c, s] = [Math.cos(a) * 2.6, Math.sin(a) * 2.6];
              return `M${(x + c).toFixed(1)} ${(y + s).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x - s).toFixed(1)} ${(y + c).toFixed(1)}`;
            }).join('')}
            strokeWidth="1.1"
            strokeOpacity="0.85"
          />
        </g>
      );
    }
    case 'CRATERS': {
      const r = Math.max(9, radiusPx);
      return (
        <g>
          <circle r={r} fill="#1a1712" fillOpacity="0.16" stroke="none" />
          <Holes seed={seed} radius={r} n={Math.max(8, Math.min(140, Math.round((r * r) / 26)))} />
        </g>
      );
    }
    case 'DEPOT':
      // A snow cairn with a flag on a bamboo, as a sledging party built one to be found again.
      return (
        <g strokeDasharray={state === 'LEVELLED' ? '1.5 3' : undefined} opacity={state === 'LEVELLED' ? 0.45 : 1}>
          <ellipse cy="3.6" rx="6.4" ry="1.6" fill="#0d0f0c" fillOpacity="0.25" stroke="none" />
          <path d="M-5.6 3.6C-5.2 -1 -2.4 -3.2 0 -3.2C2.4 -3.2 5.2 -1 5.6 3.6Z" fill={SNOW} fillOpacity={state === 'BATTERED' ? 0.55 : 0.92} strokeWidth="1.1" strokeDasharray={broken} />
          {state !== 'LEVELLED' && (
            <>
              <path d="M0.6 -3V-14.5" stroke="#c8b27a" strokeWidth="1" />
              <path d={state === 'BATTERED' ? 'M0.6 -14.5L5.4 -12.4L1.8 -11.6' : 'M0.6 -14.5H7.2V-10.4H0.6'} fill={color} stroke="none" />
            </>
          )}
        </g>
      );
    case 'CAIRN':
      // A low cairn of snow blocks.
      return (
        <g opacity={state === 'LEVELLED' ? 0.45 : 1}>
          <ellipse cy="2.6" rx="5" ry="1.3" fill="#0d0f0c" fillOpacity="0.22" stroke="none" />
          <path d="M-4.4 2.6C-4 -1 -2 -2.8 0 -2.8C2 -2.8 4 -1 4.4 2.6Z" fill={SNOW} fillOpacity={state === 'BATTERED' ? 0.5 : 0.88} strokeWidth="1" strokeDasharray={broken} />
          {state !== 'LEVELLED' && <path d="M-3.4 0.4H3.4M-1.2 0.4V2.6M1.6 -1.6V0.4" strokeWidth="0.6" strokeOpacity="0.7" />}
        </g>
      );
    case 'TENT':
      // A pyramid tent, seen as a sledger sees one across the snow.
      return (
        <g opacity={state === 'LEVELLED' ? 0.45 : 1} strokeDasharray={broken}>
          <ellipse cy="4.2" rx="7.6" ry="1.8" fill="#0d0f0c" fillOpacity="0.25" stroke="none" />
          <path d={state === 'LEVELLED' ? 'M-6 4.2L6 4.2' : 'M-6 4.2L0 -7L6 4.2Z'} fill={CANVAS} fillOpacity="0.95" strokeWidth="1.1" />
          {state !== 'LEVELLED' && <path d="M0 -7L1.6 4.2L6 4.2Z" fill="#0d0f0c" fillOpacity="0.22" stroke="none" />}
          {state === 'INTACT' && <path d="M-1.2 -8.6L1.2 -5.4M1.2 -8.6L-1.2 -5.4" strokeWidth="0.8" />}
        </g>
      );
    case 'HUT':
      // A hut in elevation: walls, a pitched roof, a door.
      return (
        <g strokeDasharray={broken} opacity={state === 'LEVELLED' ? 0.45 : 1}>
          <ellipse cy="4.4" rx="10" ry="1.8" fill="#0d0f0c" fillOpacity="0.25" stroke="none" />
          <path d={state === 'LEVELLED' ? 'M-8 4.4H8' : 'M-8 4.4V-2.2L0 -7.6L8 -2.2V4.4Z'} fill="var(--color-sea)" fillOpacity="0.85" strokeWidth="1.4" />
          {state !== 'LEVELLED' && <path d="M-1.6 4.4V0.4H1.6V4.4" strokeWidth="0.9" />}
          {state === 'BATTERED' && <path d="M2 -6.2L5.2 -1.4" stroke="#0d0f0c" strokeWidth="1.6" />}
        </g>
      );
    default:
      return <circle r="3" strokeWidth="1.4" />;
  }
}

/** Point works drawn standing up from their foot, which sit lower in a legend's box. */
const TALL = new Set<WorkKind>(['DEPOT', 'TENT', 'HUT']);
const SNOW = '#e9eef1';
const CANVAS = '#ddd3b8';

/** Shell holes in a disc: dark, with a lit lip. */
function Holes({ seed, radius, n }: { seed: string; radius: number; n: number }) {
  const sp = spots(seed, n);
  const holes = Array.from({ length: n }, (_, i) => [sp[i * 4]! * radius, sp[i * 4 + 1]! * radius, 0.9 + sp[i * 4 + 3]! * 1.5] as const);
  return (
    <g stroke="none">
      <path d={holes.map(([x, y, r]) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0`).join('')} fill="#0d0f0c" fillOpacity="0.62" />
      <path d={holes.filter(([, , r]) => r > 1.5).map(([x, y, r]) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 0 1 ${(r * 2).toFixed(1)} 0`).join('')} fill="none" stroke="#d9cfae" strokeOpacity="0.4" strokeWidth="0.6" />
    </g>
  );
}

/** Shell holes scattered along a battered line. */
function HolesAlong({ pts, seed, every }: { pts: XY[]; seed: string; every: number }) {
  const st = stations(pts, every, every / 2);
  if (st.length === 0) return null;
  const sp = spots(seed, st.length);
  const holes = st.map((s, i) => [s.x + sp[i * 4]! * 7, s.y + sp[i * 4 + 1]! * 7, 0.9 + sp[i * 4 + 3]! * 1.3] as const);
  return <path d={holes.map(([x, y, r]) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0`).join('')} fill="#0d0f0c" fillOpacity="0.6" stroke="none" />;
}

/**
 * A tidal shore: the flat between the low-water and the high-water line, as bare sand. With `tide`
 * (0 low water, 1 high) the sea is drawn up it that far; without, the caller lays the water itself.
 */
export function ShoreMark({ low, high, tide }: { low: XY[]; high: XY[]; tide?: number }) {
  if (low.length < 2 || high.length < 2) return null;
  const N = 40;
  const a = Array.from({ length: N + 1 }, (_, i) => pointAlong(low, i / N));
  const b = Array.from({ length: N + 1 }, (_, i) => pointAlong(high, i / N));
  const band = (from: number, to: number) => {
    const edge = (k: number) => a.map((p, i) => [p.x + (b[i]!.x - p.x) * k, p.y + (b[i]!.y - p.y) * k] as XY);
    return `${svgPath(edge(from))}L${svgPath([...edge(to)].reverse()).slice(1)}Z`;
  };
  const t = tide === undefined ? undefined : Math.min(1, Math.max(0, tide));
  return (
    <g>
      <path d={band(0, 1)} fill="#57533c" fillOpacity="0.92" stroke="none" />
      {/* Runnels: the flat is ridged along the shore */}
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={svgPath(a.map((p, i) => [p.x + (b[i]!.x - p.x) * k, p.y + (b[i]!.y - p.y) * k] as XY))} fill="none" stroke="#6d6848" strokeOpacity="0.6" strokeWidth="0.7" strokeDasharray="14 9" />
      ))}
      {t !== undefined && t > 0 && (
        <>
          <path d={band(0, t)} fill="var(--color-sea)" fillOpacity="0.82" stroke="none" />
          <path d={svgPath(a.map((p, i) => [p.x + (b[i]!.x - p.x) * t, p.y + (b[i]!.y - p.y) * t] as XY))} fill="none" stroke="#dcecf2" strokeOpacity="0.6" strokeWidth="1.2" />
        </>
      )}
    </g>
  );
}

const WORK_WORD: Record<WorkKind, string> = {
  TRENCH: 'Trench',
  COMMUNICATION: 'Approach',
  WIRE: 'Wire',
  DUGOUTS: 'Dugouts',
  STRONGPOINT: 'Strongpoint',
  BATTERY: 'Battery',
  FORT: 'Fort',
  POST: 'Post',
  CRATERS: 'Shell holes',
  RUINS: 'Ruins',
  CASEMATE: 'Casemate',
  OBSTACLES: 'Obstacles',
  MINEFIELD: 'Mines',
  WALL: 'Wall',
  DITCH: 'Anti-tank ditch',
  BANK: 'Bank',
  HEDGEROW: 'Hedgerow',
  INUNDATION: 'Flooded',
  DEPOT: 'Depot',
  CAIRN: 'Cairn',
  TENT: 'Tent',
  HUT: 'Hut',
  DEVASTATION: 'Laid waste',
};

/** The rows a legend gives the works on a chart: one a kind, but ground laid waste by the state it is in. */
export function workKeys(works: Pick<Fieldwork, 'kind' | 'state'>[]): { key: string; kind: WorkKind; state?: WorkState; word: string }[] {
  const out = new Map<string, { key: string; kind: WorkKind; state?: WorkState; word: string }>();
  for (const w of works) {
    if (w.kind === 'DEVASTATION') {
      const levelled = w.state === 'LEVELLED';
      const key = levelled ? 'DEVASTATION:LEVELLED' : 'DEVASTATION:BATTERED';
      if (!out.has(key)) out.set(key, { key, kind: w.kind, state: levelled ? 'LEVELLED' : 'BATTERED', word: levelled ? 'Destroyed or burnt out' : 'Damaged' });
    } else if (!out.has(w.kind)) out.set(w.kind, { key: w.kind, kind: w.kind, word: WORK_WORD[w.kind] });
  }
  return [...out.values()];
}

/** A work's symbol at legend size. */
export function WorkGlyph({ kind, state, color }: { kind: WorkKind; state?: WorkState; color: string }) {
  const line = LINE_KINDS.has(kind) || kind === 'OBSTACLES' || kind === 'MINEFIELD';
  return (
    <svg width="26" height="14" aria-hidden="true">
      {line ? (
        <WorkMark work={{ kind, state }} points={[[1, 7], [25, 7]]} color={color} seed={`legend:${kind}`} />
      ) : (
        <g transform={TALL.has(kind) ? 'translate(13 9.5) scale(0.6)' : 'translate(13 7) scale(0.7)'}>
          <WorkMark work={{ kind, state, basis: 'SURVEYED' }} points={[[0, 0]]} radiusPx={8} color={color} seed={`legend:${kind}:${state ?? ''}`} />
        </g>
      )}
    </svg>
  );
}
