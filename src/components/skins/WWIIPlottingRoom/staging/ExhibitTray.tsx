import { useEffect, useRef, useState } from 'react';
import type { Allegiance, DiagramMark, Exhibit, FactionBriefing, SketchContent } from '../../../../types/briefing';
import { Cite } from '../Citations';

/**
 * What the advisor lays on the table beside the chart: an archive photograph
 * or map shown as it is, or a reconstruction drawn in pencil on a slip of
 * paper. Slides in when a sentence calls for it and out when the talk moves
 * on; consecutive sentences that use the same exhibit leave it where it lies.
 */

interface Props {
  briefing: FactionBriefing;
  /** The exhibit on show, with the lines, rows or marks the sentence picks out. */
  shown: { exhibit: Exhibit; highlight?: number[] } | undefined;
  /** Width in CSS pixels the tray may take. */
  width: number;
  /** With too little space beside the map, read the exhibit in a dialog. */
  onDismiss?(): void;
}

const EXIT_MS = 320;
const KIND_LABEL: Record<Exhibit['kind'], string> = { PHOTOGRAPH: 'Photograph', MAP: 'Map', DOCUMENT: 'Paper', SKETCH: 'Sketch' };
export const assetUrl = (file: string) => `${import.meta.env.BASE_URL}${file}`;

export function ExhibitTray({ briefing, shown, width, onDismiss }: Props) {
  // Keep the outgoing exhibit mounted long enough to slide away.
  const [leaving, setLeaving] = useState<Exhibit | undefined>();
  const [current, setCurrent] = useState(shown?.exhibit);
  const [large, setLarge] = useState(false);
  if (shown?.exhibit !== current) {
    if (current && current.exhibitId !== shown?.exhibit.exhibitId) setLeaving(current);
    setCurrent(shown?.exhibit);
    setLarge(false);
  }
  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(() => setLeaving(undefined), EXIT_MS);
    return () => window.clearTimeout(id);
  }, [leaving]);

  if (onDismiss) return shown && <ExhibitDialog briefing={briefing} shown={shown} close={onDismiss} />;
  if (!shown && !leaving) return null;
  return (
    <div
      className="pointer-events-none absolute top-16 right-4 bottom-16 z-10 flex items-center justify-end"
      style={{ width: large ? 'calc(100% - 5rem)' : width, transition: 'width 0.3s ease' }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {leaving && leaving.exhibitId !== shown?.exhibit.exhibitId && (
        <div key={`out-${leaving.exhibitId}`} className="exhibit-out absolute inset-0 flex items-center justify-end">
          <ExhibitCard briefing={briefing} exhibit={leaving} />
        </div>
      )}
      {shown && (
        <div key={shown.exhibit.exhibitId} className="exhibit-in flex h-full w-full items-center justify-end">
          <ExhibitCard briefing={briefing} exhibit={shown.exhibit} highlight={shown.highlight} large={large} onToggleLarge={shown.exhibit.image ? () => setLarge((v) => !v) : undefined} />
        </div>
      )}
    </div>
  );
}

function ExhibitDialog({ briefing, shown, close }: {
  briefing: FactionBriefing;
  shown: NonNullable<Props['shown']>;
  close(): void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-label={shown.exhibit.title} onCancel={close} onPointerDown={e => e.stopPropagation()}
      className="m-auto max-h-[94dvh] w-[min(95vw,32rem)] max-w-none bg-panel text-paper backdrop:bg-ink/80">
      <div className="flex justify-end"><button className="room-btn m-2" onClick={close}>Close exhibit</button></div>
      <div className="flex max-h-[calc(94dvh-4rem)] flex-col overflow-auto">
        <ExhibitCard briefing={briefing} {...shown} />
      </div>
    </dialog>
  );
}

/** One exhibit as the table shows it: the image or the slip, its caption, date, credit and licence. */
export function ExhibitCard({ briefing, exhibit, highlight, large, onToggleLarge, onInspect }: { onInspect?: () => void; briefing: FactionBriefing; exhibit: Exhibit; highlight?: number[]; large?: boolean; onToggleLarge?: () => void }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const archival = exhibit.provenance === 'ARCHIVAL';
  return (
    <figure onPointerDown={e => e.stopPropagation()} className="pointer-events-auto flex max-h-full w-full flex-col overflow-hidden rounded-sm border border-rule bg-ink/95 shadow-[0_10px_40px_rgba(0,0,0,0.6)]" aria-live="polite">
      <figcaption className="flex items-baseline justify-between gap-3 border-b border-rule px-3 py-1.5">
        <span className="font-slab text-sm leading-tight text-paper">{exhibit.title}</span>
        <span className={`shrink-0 font-type text-[0.68rem] tracking-wide ${archival ? 'text-paper-dim' : 'text-lamp'}`}>{archival ? KIND_LABEL[exhibit.kind] : 'Reconstruction'}</span>
      </figcaption>

      <div className="min-h-0 flex-1 overflow-auto">
        {exhibit.image && (
          <button type="button" className="block w-full cursor-zoom-in bg-black" onClick={() => {
            onInspect?.();
            if (onToggleLarge) onToggleLarge();
            else viewer.current?.showModal();
          }} title={large ? 'Make smaller' : 'Make larger'} style={{ cursor: large ? 'zoom-out' : 'zoom-in' }}>
            <img
              src={assetUrl(exhibit.image.file)}
              width={exhibit.image.width}
              height={exhibit.image.height}
              alt={exhibit.title}
              className="mx-auto block h-auto max-h-[62vh] w-full object-contain"
              style={{ filter: 'sepia(0.25) contrast(1.04)' }}
              draggable={false}
            />
          </button>
        )}
        {exhibit.image && !onToggleLarge && (
          <dialog ref={viewer} aria-label={exhibit.title} className="m-auto max-h-[92dvh] max-w-[94vw] overflow-auto bg-panel text-paper backdrop:bg-black/80"
            onKeyDown={e => e.stopPropagation()}>
            <button type="button" className="room-btn sticky top-1 left-1 bg-panel" onClick={() => viewer.current?.close()}>Close image</button>
            <img src={assetUrl(exhibit.image.file)} alt={exhibit.title} className="block max-w-none" />
          </dialog>
        )}
        {exhibit.sketch && <Sketch sketch={exhibit.sketch} highlight={highlight} />}
      </div>

      <details className="max-h-[55%] shrink-0 overflow-auto border-t border-rule px-3 py-2 font-type text-xs leading-snug text-paper-dim">
        <summary onClick={onInspect} className="cursor-pointer text-paper hover:text-lamp">Caption &amp; sources{exhibit.afterTheFact && <span className="text-lamp"> (made afterwards)</span>}</summary>
        <p className="mt-2 text-paper">{exhibit.caption}</p>
        {archival ? (
          <p className="sm:mt-1">
            {exhibit.dated}
            {exhibit.afterTheFact && <span className="text-lamp"> (made afterwards)</span>}
            {exhibit.image && (
              <>
                <br />
                <a href={exhibit.image.pageUrl} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-2 hover:text-paper">
                  {exhibit.image.credit}
                </a>
                {', '}
                {exhibit.image.license}
              </>
            )}
            <Cite briefing={briefing} ids={exhibit.sourceIds} className="ml-1" />
          </p>
        ) : (
          <p className="sm:mt-1">
            Drawn for this briefing from the sources; not a surviving document.
            <Cite briefing={briefing} ids={exhibit.sourceIds} className="ml-1" />
          </p>
        )}
      </details>
    </figure>
  );
}

const WAX = '#a8431b';
const INK = '#2b2620';
const on = (highlight: number[] | undefined, i: number) => !highlight || highlight.length === 0 || highlight.includes(i);
const picked = (highlight: number[] | undefined, i: number) => !!highlight && highlight.includes(i);

function Sketch({ sketch, highlight }: { sketch: SketchContent; highlight?: number[] }) {
  // A long paper scrolls inside the tray: keep the line being read in view.
  const slip = useRef<HTMLDivElement>(null);
  const first = highlight?.[0];
  useEffect(() => {
    if (first === undefined) return;
    slip.current?.querySelector('[data-picked="true"]')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [first, sketch]);
  return (
    <div ref={slip} className="paper-slip m-3 px-4 py-3 font-hand" style={{ color: INK }}>
      {sketch.form === 'NOTE' && (
        <>
          {sketch.heading && <p className="mb-1.5 border-b border-[#2b262055] pb-1 text-[0.95rem] font-bold">{sketch.heading}</p>}
          <ol className="space-y-1.5 text-[0.98rem] leading-snug">
            {sketch.lines.map((line, i) => (
              <li key={i} className="slip-line" data-picked={picked(highlight, i)}>
                {line}
              </li>
            ))}
          </ol>
        </>
      )}

      {sketch.form === 'TABLE' && (
        <table className="w-full border-collapse text-[0.82rem] leading-tight">
          <thead>
            <tr>
              {sketch.columns.map((c) => (
                <th key={c} className="border-b-2 border-[#2b2620aa] px-1.5 py-1 text-left font-bold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sketch.rows.map((row, i) => (
              <tr key={i} className="slip-row" data-picked={picked(highlight, i)}>
                {row.map((cell, j) => (
                  <td key={j} className="border-b border-[#2b262033] px-1.5 py-1 align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {sketch.form === 'DIAGRAM' && <Diagram marks={sketch.marks} highlight={highlight} />}
    </div>
  );
}

const MARK_COLOR: Record<Allegiance, string> = { FRIENDLY: '#1d4a86', ENEMY: '#9c2a1c', NOTIONAL: '#594b14', NEUTRAL: INK };

/** A pencil sketch map: real coordinates, framed to fit, north up. */
function Diagram({ marks, highlight }: { marks: DiagramMark[]; highlight?: number[] }) {
  const W = 340;
  const H = 290;
  const PAD = 46;
  const all = marks.flatMap((m) => m.points);
  const lats = all.map((p) => p.lat);
  const lons = all.map((p) => p.lon);
  const south = Math.min(...lats);
  const north = Math.max(...lats);
  const west = Math.min(...lons);
  const east = Math.max(...lons);
  const cos = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const k = Math.min((W - PAD * 2) / Math.max(1e-6, (east - west) * cos), (H - PAD * 2) / Math.max(1e-6, north - south));
  const xy = (p: { lat: number; lon: number }): [number, number] => [W / 2 + (p.lon - (west + east) / 2) * cos * k, H / 2 - (p.lat - (south + north) / 2) * k];

  const shapes = marks.map((m, i) => {
    const pts = m.points.map(xy);
    const end = pts.at(-1)!;
    const prev = pts.at(-2) ?? end;
    return {
      m,
      i,
      pts,
      end,
      d: pts.map(([x, y], j) => `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''),
      angle: (Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180) / Math.PI,
      color: MARK_COLOR[m.allegiance ?? 'NEUTRAL'],
      hot: picked(highlight, i),
    };
  });
  const labels = placeLabels(shapes, W, H);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Sketch map">
      <defs>
        <pattern id="sketch-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="0.8" opacity="0.45" />
        </pattern>
      </defs>
      {/* Strokes wobble like pencil; lettering stays clean so it can be read. */}
      <g filter="url(#rough)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {shapes.map(({ m, i, d, end, angle, color, hot, pts }) => {
          const width = hot ? 3.2 : 1.8;
          const [x, y] = pts[0]!;
          return (
            <g key={i} opacity={on(highlight, i) ? 1 : 0.4} style={{ transition: 'opacity 0.4s' }}>
              {hot && m.shape !== 'POINT' && <path d={d + (m.shape === 'AREA' ? 'Z' : '')} stroke={WAX} strokeWidth="9" strokeOpacity="0.25" />}
              {m.shape === 'POINT' && (
                <>
                  {hot && <circle cx={x} cy={y} r="11" stroke={WAX} strokeWidth="2" />}
                  <circle cx={x} cy={y} r="3.4" fill={color} stroke={color} />
                </>
              )}
              {(m.shape === 'LINE' || m.shape === 'ARROW') && <path d={d} stroke={color} strokeWidth={width} />}
              {m.shape === 'ARROW' && <path d="M0 0L-10 -5M0 0L-10 5" stroke={color} strokeWidth={width} transform={`translate(${end[0]} ${end[1]}) rotate(${angle})`} />}
              {m.shape === 'AREA' && <path d={`${d}Z`} stroke={color} strokeWidth={width} fill="url(#sketch-hatch)" />}
            </g>
          );
        })}
      </g>
      {shapes.map(
        ({ m, i, color, hot }) =>
          m.label &&
          labels[i] && (
            <text key={i} x={labels[i].x} y={labels[i].y} fontSize="12" fill={color} fontWeight={hot ? 700 : 400} textAnchor="middle" style={{ paintOrder: 'stroke', stroke: '#e9dfc3', strokeWidth: 3, transition: 'opacity 0.4s' }}>
              {m.label}
            </text>
          ),
      )}
      <g stroke={INK} strokeWidth="1.2" fill="none" transform={`translate(${W - 20} 26)`}>
        <path d="M0 12V-10M-4 -4L0 -10L4 -4" />
        <text y="-13" fontSize="10" fill={INK} stroke="none" textAnchor="middle">
          N
        </text>
      </g>
    </svg>
  );
}

type Box = { x0: number; y0: number; x1: number; y1: number };
const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));

/**
 * Where to letter each mark of a sketch map: tries a few spots around a point,
 * or along a line, and takes the first that clears every label and dot already
 * placed (or the least crowded). Points are lettered first, being the anchors.
 */
function placeLabels(shapes: { m: DiagramMark; i: number; pts: [number, number][] }[], W: number, H: number): ({ x: number; y: number } | undefined)[] {
  const out: ({ x: number; y: number } | undefined)[] = [];
  const taken: Box[] = shapes.filter((s) => s.m.shape === 'POINT').map(({ pts }) => {
    const [x, y] = pts[0]!;
    return { x0: x - 5, y0: y - 5, x1: x + 5, y1: y + 5 };
  });
  const order = [...shapes].sort((a, b) => (a.m.shape === 'POINT' ? 0 : 1) - (b.m.shape === 'POINT' ? 0 : 1));
  for (const { m, i, pts } of order) {
    if (!m.label) continue;
    const w = m.label.length * 6.1 + 6;
    const h = 14;
    const at = (t: number): [number, number] => {
      // A point a fraction t of the way along the mark's polyline.
      const segs = pts.slice(1).map((p, j) => [pts[j]!, p] as const);
      const total = segs.reduce((n, [a, b]) => n + Math.hypot(b[0] - a[0], b[1] - a[1]), 0) || 1;
      let left = t * total;
      for (const [a, b] of segs) {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (left <= len) return [a[0] + ((b[0] - a[0]) * left) / (len || 1), a[1] + ((b[1] - a[1]) * left) / (len || 1)];
        left -= len;
      }
      return pts.at(-1)!;
    };
    const anchors: [number, number][] =
      m.shape === 'POINT' ? [pts[0]!] : m.shape === 'AREA' ? [[pts.reduce((n, p) => n + p[0], 0) / pts.length, pts.reduce((n, p) => n + p[1], 0) / pts.length]] : [at(0.5), at(0.3), at(0.7), at(0.15), at(0.85)];
    const offsets: [number, number][] = m.shape === 'POINT' ? [[0, -10], [0, 19], [w / 2 + 8, 4], [-w / 2 - 8, 4], [0, -24], [0, 33]] : m.shape === 'AREA' ? [[0, 4]] : [[0, -8], [0, 17], [w / 2 + 6, 4], [-w / 2 - 6, 4]];
    let best: { x: number; y: number; cost: number } | undefined;
    search: for (const [ax, ay] of anchors)
      for (const [dx, dy] of offsets) {
        const x = Math.min(W - w / 2 - 3, Math.max(w / 2 + 3, ax + dx));
        const y = Math.min(H - 4, Math.max(h, ay + dy));
        const box = { x0: x - w / 2, y0: y - h + 3, x1: x + w / 2, y1: y + 3 };
        const cost = taken.reduce((n, t) => n + overlap(box, t), 0);
        if (!best || cost < best.cost) best = { x, y, cost };
        if (cost === 0) break search;
      }
    if (!best) continue;
    out[i] = { x: best.x, y: best.y };
    taken.push({ x0: best.x - w / 2, y0: best.y - h + 3, x1: best.x + w / 2, y1: best.y + 3 });
  }
  return out;
}
