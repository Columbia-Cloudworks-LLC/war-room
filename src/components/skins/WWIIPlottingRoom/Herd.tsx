import { useEffect, useMemo, useState } from 'react';
import type { MapFeature } from '../../../types/briefing';
import { loopPath, rng } from './seeded';

/**
 * Animals on the chart. A herd holds no formation, so it is not drawn as a unit
 * symbol: it is a cloud of pencil specks, densest where the animals most likely
 * are, fading out to a soft, uneven edge that marks how far they may range.
 * The specks clump into mobs that drift a little while the chart is up.
 *
 * `scatter` (0 to 1) breaks the herd up: each mob splits into small groups that
 * run outwards, leaving the specks thin and spread over a wider area. Pure
 * presentation. How many specks, where the mobs sit and which way each group
 * runs are drawn from a seed made of the feature id, so a herd always looks the
 * same and every sentence can be jumped to. Only the centre, the range and the
 * reported headcount come from the data.
 */

type XY = [number, number];

interface Speck {
  /** Resting place, in units of the herd's radius from its centre. */
  home: XY;
  /** Where it ends up once scattered, in the same units. */
  away: XY;
  r: number;
  mob: number;
}

interface Mob {
  centre: XY;
  /** Drift, in units of the radius, and its period in seconds. */
  drift: XY;
  period: number;
  delay: number;
}

interface Layout {
  mobs: Mob[];
  specks: Speck[];
  /** The uneven edge of where the herd may be, as unit radii around the circle. */
  edge: number[];
}

function layout(id: string, headcount: number | undefined): Layout {
  const rand = rng(id);
  const gauss = () => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());
  // More animals, more specks and more mobs, on a log scale: a speck is not a bird.
  const magnitude = Math.log10(Math.max(2, headcount ?? 500));
  const speckCount = Math.round(Math.min(140, Math.max(16, 22 * magnitude)));
  const mobCount = Math.round(Math.min(9, Math.max(2, 2 * magnitude)));

  const mobs: Mob[] = [];
  for (let i = 0; i < mobCount; i++) {
    const a = rand() * 2 * Math.PI;
    const d = 0.62 * Math.sqrt(rand());
    const da = rand() * 2 * Math.PI;
    mobs.push({
      centre: [Math.cos(a) * d, Math.sin(a) * d],
      drift: [Math.cos(da) * 0.07, Math.sin(da) * 0.07],
      period: 7 + rand() * 6,
      delay: -rand() * 10,
    });
  }

  const specks: Speck[] = [];
  for (let i = 0; i < speckCount; i++) {
    const mob = i % mobCount;
    const m = mobs[mob]!;
    let x = m.centre[0] + gauss() * 0.17;
    let y = m.centre[1] + gauss() * 0.17;
    const d = Math.hypot(x, y);
    if (d > 0.95) [x, y] = [(x / d) * 0.95, (y / d) * 0.95];
    specks.push({ home: [x, y], away: [x, y], r: 1.3 + rand() * 1.1, mob });
  }

  // Scattering: each mob breaks into groups of two to four, and each group runs
  // its own way, mostly outwards from the middle of the herd.
  for (let mob = 0; mob < mobCount; mob++) {
    const members = specks.filter((s) => s.mob === mob);
    const [cx, cy] = mobs[mob]!.centre;
    const out = Math.hypot(cx, cy) > 0.05 ? Math.atan2(cy, cx) : rand() * 2 * Math.PI;
    for (let k = 0; k < members.length; ) {
      const size = 2 + Math.floor(rand() * 3);
      const heading = out + (rand() - 0.5) * 2.6;
      const run = 0.45 + rand() * 0.75;
      for (const s of members.slice(k, k + size)) {
        s.away = [s.home[0] + Math.cos(heading) * run + gauss() * 0.05, s.home[1] + Math.sin(heading) * run + gauss() * 0.05];
      }
      k += size;
    }
  }

  const edge = Array.from({ length: 28 }, () => 0.9 + rand() * 0.22);
  return { mobs, specks, edge };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** A closed, slightly lumpy loop through the edge radii. */
function edgePath([x, y]: XY, radius: number, edge: number[]): string {
  const pts = edge.map((k, i): XY => {
    const a = (i / edge.length) * 2 * Math.PI;
    return [x + Math.cos(a) * radius * k, y + Math.sin(a) * radius * k];
  });
  return loopPath(pts);
}

interface Props {
  f: MapFeature;
  x: number;
  y: number;
  /** The herd's range in pixels at the current zoom. */
  radiusPx: number;
  color: string;
  dash?: string;
  /** 0 = gathered, 1 = scattered. */
  scatter?: number;
  label: React.ReactNode;
}

export function HerdCloud({ f, x, y, radiusPx, color, dash, scatter = 0, label }: Props) {
  const { mobs, specks, edge } = useMemo(() => layout(f.featureId, f.headcount), [f.featureId, f.headcount]);
  // Too small to see as a cloud: keep a readable minimum.
  const R = Math.max(16, radiusPx);
  const s = easeOut(Math.min(1, Math.max(0, scatter)));
  // The range widens as the herd breaks up; the cloud itself thins.
  const spread = 1 + 0.75 * s;
  const gradientId = `herd-${f.featureId}`;
  const faint = f.confidence === 'SUSPECTED' ? 0.6 : 1;
  // While running (the middle of the scatter), each group leaves a short streak.
  const running = Math.sin(Math.PI * Math.min(1, scatter * 1.15));

  return (
    <g style={{ color }}>
      <defs>
        <radialGradient id={gradientId}>
          <stop offset="0%" stopColor={color} stopOpacity={0.26 * (1 - 0.55 * s) * faint} />
          <stop offset="65%" stopColor={color} stopOpacity={0.1 * (1 - 0.4 * s) * faint} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={edgePath([x, y], R * spread, edge)} fill={`url(#${gradientId})`} stroke={color} strokeWidth="1.2" strokeOpacity={0.55 * faint} strokeDasharray={dash ?? '2 5'} />
      {mobs.map((m, i) => (
        <g
          key={i}
          className="herd-drift"
          style={{ '--herd-dx': `${(m.drift[0] * R).toFixed(1)}px`, '--herd-dy': `${(m.drift[1] * R).toFixed(1)}px`, animationDuration: `${m.period}s`, animationDelay: `${m.delay}s` } as React.CSSProperties}
        >
          {specks
            .filter((sp) => sp.mob === i)
            .map((sp, j) => {
              const px = x + (sp.home[0] + (sp.away[0] - sp.home[0]) * s) * R;
              const py = y + (sp.home[1] + (sp.away[1] - sp.home[1]) * s) * R;
              const vx = (sp.away[0] - sp.home[0]) * R;
              const vy = (sp.away[1] - sp.home[1]) * R;
              return (
                <g key={j}>
                  {running > 0.05 && <line x1={px} y1={py} x2={px - vx * 0.22 * running} y2={py - vy * 0.22 * running} stroke={color} strokeWidth="1" strokeOpacity={0.5 * running} strokeLinecap="round" />}
                  <circle cx={px} cy={py} r={sp.r} fill={color} fillOpacity={(0.85 - 0.3 * s) * faint} />
                </g>
              );
            })}
        </g>
      ))}
      {label}
    </g>
  );
}

/**
 * Scatter progress for a herd a sentence says broke up: runs 0 to 1 once each
 * time `beat` changes to one that scatters `featureId`, and holds at 1.
 */
export function useScatter(featureId: string | undefined, beat: unknown): number {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (!featureId) return setS(0);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setS(1);
    setS(0);
    const t0 = performance.now() + 450;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 2600));
      setS(p);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [featureId, beat]);
  return featureId ? s : 0;
}
