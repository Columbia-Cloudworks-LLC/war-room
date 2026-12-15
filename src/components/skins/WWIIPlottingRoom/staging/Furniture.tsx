import { useMemo } from 'react';
import type { GeoPoint } from '../../../../types/briefing';
import type { Basemap, Terrain } from '../basemaps/types';
import type { Projection, View } from '../projection';

/**
 * What a printed chart carries in its corner and this one lacked: a scale to read distance by,
 * which way north is, and a small sheet of the whole theater with the part now in view boxed on
 * it. Pure presentation: every figure here is worked out from the projection, none from a briefing.
 */

/** The block's footprint in the chart's bottom left corner, in px, for the lettering to keep clear of. */
export const FURNITURE = { w: 132, scaleH: 46, locatorH: 84, inset: 12 };
const LOC = { w: 118, h: 74 };

const NICE = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
const KM_PER_MILE = 1.609344;
const YARDS_PER_MILE = 1760;

/** The longest round length of `unitKm` units that fits in `maxPx`. */
function fit(pxPerKm: number, unitKm: number, maxPx: number, values = NICE): number {
  let best = values[0]!;
  for (const n of values) if (n * unitKm * pxPerKm <= maxPx) best = n;
  return best;
}

interface Bar {
  px: number;
  text: string;
}

/** A metric bar and an imperial one, each a round number of its own unit. */
function bars(pxPerKm: number, maxPx: number): [Bar, Bar] {
  const km = fit(pxPerKm, 1, maxPx);
  const metric: Bar = km >= 1 ? { px: km * pxPerKm, text: `${km.toLocaleString('en-GB')} km` } : { px: km * pxPerKm, text: `${Math.round(km * 1000)} m` };
  const mi = fit(pxPerKm, KM_PER_MILE, maxPx);
  if (mi >= 1) return [metric, { px: mi * KM_PER_MILE * pxPerKm, text: `${mi.toLocaleString('en-GB')} mi` }];
  // Under a mile the imperial bar is in yards.
  const yd = fit(pxPerKm, KM_PER_MILE / YARDS_PER_MILE, maxPx, [10, 20, 50, 100, 200, 500, 1000]);
  return [metric, { px: (yd * KM_PER_MILE * pxPerKm) / YARDS_PER_MILE, text: `${yd.toLocaleString('en-GB')} yd` }];
}

interface Props {
  base: Basemap;
  proj: Projection;
  view: View;
  /** The part of the chart that is clear to look at (the exhibit tray may cover the rest), in px. */
  clearW: number;
  /** Where the clear part begins, when something covers the chart's left (a paper beside a replay). */
  clearLeft?: number;
  terrain?: Terrain | null;
  /** The place the chart is showing just now, marked on the locator. */
  subject?: GeoPoint;
  onLocate?: (point: GeoPoint) => void;
  /** False where something the sentence names would lie under the locator: it stands down and only the scale stays. */
  locator?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Whether the chart is close enough in that a sheet of the whole theater says something the chart does not. */
export function locatorUseful(proj: Projection, view: View, clearW: number): boolean {
  const whole = proj.view(proj.frame(LOC.w, LOC.h), LOC.w, LOC.h);
  const k = whole.s / view.s;
  return clearW * k * view.h * k < LOC.w * LOC.h * 0.42;
}

export function ChartFurniture({ base, proj, view, clearW, clearLeft = 0, terrain, subject, onLocate, locator = true, className = '', style }: Props) {
  const pxPerKm = proj.kmToPx(1, view);
  const [metric, imperial] = bars(pxPerKm, 84);
  const north = proj.northAt(view);
  const latSpan = base.bounds.north - base.bounds.south;
  // An equirectangular sheet is true to scale along its middle parallel only; on a wide one that is worth saying.
  const trueAt = !proj.curved && latSpan > 6 ? `${Math.abs(Math.round(base.origin.lat))}°${base.origin.lat < 0 ? 'S' : 'N'}` : undefined;

  // The whole theater on a small sheet: drawn once, however the chart moves.
  const sheet = useMemo(() => {
    const whole = proj.view(proj.frame(LOC.w, LOC.h), LOC.w, LOC.h);
    /** A ring or a line on the small sheet, with points less than a pixel apart passed over. */
    const trace = (pts: [number, number][], close: boolean): string => {
      let d = '';
      let [lx, ly] = [-99, -99];
      let kept = 0;
      for (const [lon, lat] of pts) {
        const [x, y] = proj.screen({ lat, lon }, whole);
        if (Math.hypot(x - lx, y - ly) < 0.9) continue;
        d += `${kept ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
        [lx, ly] = [x, y];
        kept++;
      }
      return kept < (close ? 3 : 2) ? '' : close ? `${d}Z` : d;
    };
    const land = base.land.map((ring) => trace(ring, true)).join('');
    const shelf = (base.shelf ?? []).map((ring) => trace(ring, true)).join('');
    // Only what the chart itself keeps up at any pull-back: main roads, railways and rivers.
    const main = (terrain?.lines ?? []).filter((l) => l.rank === 1 && l.minZoom <= 1 && l.maxZoom === undefined && l.kind !== 'CONTOUR' && l.kind !== 'CREVASSE');
    const water = main.filter((l) => l.kind === 'STREAM').map((l) => trace(l.path, false)).join('');
    const ways = main.filter((l) => l.kind !== 'STREAM').map((l) => trace(l.path, false)).join('');
    return { whole, land, shelf, water, ways };
  }, [base, proj, terrain]);

  const useful = locator && locatorUseful(proj, view, clearW);
  const k = sheet.whole.s / view.s;
  // The chart's clear part, as a box on the small sheet.
  const [cx, cy] = proj.screen(proj.unproject(clearLeft + clearW / 2, view.h / 2, view), sheet.whole);
  const [bw, bh] = [Math.max(7, clearW * k), Math.max(5, view.h * k)];
  const at = subject ? proj.screen(subject, sheet.whole) : undefined;

  return (
    <div className={`hud-panel pointer-events-none shrink-0 font-type text-paper ${className}`} style={{ width: FURNITURE.w, ...style }} data-furniture="">
      {useful && (
        <button type="button" disabled={!onLocate} aria-label="Pan on the overview map. Use arrow keys to move."
          className="mx-auto block enabled:pointer-events-auto enabled:cursor-crosshair"
          onPointerDown={e => e.stopPropagation()}
          onClick={e => {
            if (!e.detail) return onLocate?.(proj.unproject(LOC.w / 2, LOC.h / 2, sheet.whole));
            const rect = e.currentTarget.getBoundingClientRect();
            onLocate?.(proj.unproject(e.clientX - rect.left, e.clientY - rect.top, sheet.whole));
          }}
          onKeyDown={e => {
            const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
            if (!step) return;
            e.preventDefault();
            onLocate?.(proj.unproject(cx + step[0]! * bw / 3, cy + step[1]! * bh / 3, sheet.whole));
          }}>
        <svg width={LOC.w} height={LOC.h} className="mx-auto mt-1 block" role="img" aria-label="The whole theater, with the part of it now on the chart boxed.">
          <rect width={LOC.w} height={LOC.h} fill="var(--color-sea)" />
          {sheet.shelf && <path d={sheet.shelf} fill="var(--color-shelf)" />}
          <path d={sheet.land} fill={base.shelf ? 'var(--color-ice)' : 'var(--color-land)'} stroke="var(--color-coast)" strokeOpacity="0.55" strokeWidth="0.5" />
          <path d={sheet.water} fill="none" stroke="var(--color-neutral)" strokeOpacity="0.45" strokeWidth="0.6" />
          <path d={sheet.ways} fill="none" stroke="var(--color-paper)" strokeOpacity="0.28" strokeWidth="0.5" />
          <rect x={(cx - bw / 2).toFixed(1)} y={(cy - bh / 2).toFixed(1)} width={bw.toFixed(1)} height={bh.toFixed(1)} fill="var(--color-lamp)" fillOpacity="0.14" stroke="var(--color-lamp)" strokeWidth="1.2" />
          {at && <circle cx={at[0].toFixed(1)} cy={at[1].toFixed(1)} r="1.6" fill="var(--color-lamp)" />}
          <rect x="0.5" y="0.5" width={LOC.w - 1} height={LOC.h - 1} fill="none" stroke="#000" />
        </svg>
        </button>
      )}
      <div className="flex items-center gap-1.5 px-1.5 py-1" title={trueAt ? `Scale true along ${trueAt}` : undefined}>
        <svg width="18" height="26" aria-label="North" role="img" className="shrink-0">
          <g transform={`translate(9 14) rotate(${north.toFixed(1)})`}>
            <path d="M0 -10L4 3L0 0.5L-4 3Z" fill="var(--color-paper)" />
            <path d="M0 0.5V9" stroke="var(--color-paper)" strokeOpacity="0.6" strokeWidth="1.2" />
          </g>
          {/* On a flat sheet north is up everywhere and the needle is lettered; on a polar sheet it turns and is for the chart's middle. */}
          {!proj.curved && <text x="9" y="26" textAnchor="middle" fontSize="7.5" fill="var(--color-paper-dim)">N</text>}
        </svg>
        <svg width="96" height="30" aria-label={`Scale: ${metric.text}, ${imperial.text}`} role="img" className="shrink-0 tabular-nums">
          <g stroke="var(--color-paper)" strokeWidth="1.2" fill="none">
            <path d={`M1 10.5V14H${(1 + metric.px).toFixed(1)}V10.5`} />
            <path d={`M1 14V17.5H${(1 + imperial.px).toFixed(1)}V14`} strokeOpacity="0.6" />
          </g>
          <text x="1" y="8" fontSize="9.5" fill="var(--color-paper)">{metric.text}</text>
          <text x="1" y="27.5" fontSize="9.5" fill="var(--color-paper-dim)">{imperial.text}</text>
        </svg>
      </div>
      {trueAt && <div className="-mt-1 px-1.5 pb-0.5 text-[0.55rem] leading-tight text-paper-dim">true along {trueAt}</div>}
    </div>
  );
}
