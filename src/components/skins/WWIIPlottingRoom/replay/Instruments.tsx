import type { Elements, Gauge, ReplayFate, ReplayForce, Surface } from '../../../../types/briefing';
import type { RosterEntry } from '../../../../lib/replay';

/**
 * The instruments beside the replay's chart on an expedition: a thermometer reading in the source's
 * own unit (with a second, lower reading as an index), a wind dial turned for the sheet with the
 * Beaufort force in words, the surface in a word, the stores as bars that turn to the warning colour
 * when they run short, and the party's roll with what has befallen each man. Fact-free: every
 * figure is the replay's, as recorded.
 */

export const FATE_WORD: Record<ReplayFate, string> = {
  KILLED: 'killed',
  MORTALLY_WOUNDED: 'mortally wounded',
  WOUNDED: 'wounded',
  CAPTURED: 'taken prisoner',
  DIED: 'died',
  INJURED: 'injured',
  FROSTBITTEN: 'frostbitten',
  SICK: 'sick',
  SNOW_BLIND: 'snow-blind',
};

const SURFACE_WORD: Record<Surface, string> = {
  FIRM: 'Firm',
  SOFT: 'Soft snow',
  SASTRUGI: 'Sastrugi',
  CRYSTALS: 'Loose crystals',
  ICE: 'Blue ice',
  CREVASSED: 'Crevassed',
};

/** The Beaufort scale's names (the older ones in brackets where they differ). */
const BEAUFORT = ['calm', 'light air', 'light breeze', 'gentle breeze', 'moderate breeze', 'fresh breeze', 'strong breeze', 'near gale (moderate gale)', 'gale (fresh gale)', 'strong gale', 'storm (whole gale)', 'violent storm', 'hurricane'];
const POINTS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

/** The panel's width in px, and its height for what it shows: the chart keeps its lettering clear of it. */
export const INSTRUMENTS_W = 224;
export function instrumentsHeight(elements: Elements | undefined, gauges: Gauge[], roster: RosterEntry[], forces: number): number {
  if (!elements && gauges.length === 0 && roster.length === 0) return 0;
  let h = 14;
  if (elements?.temperature || elements?.wind) h += 132;
  if (elements?.surface) h += 22;
  h += gauges.length * 33;
  if (roster.length) h += 10 + forces * 17 + roster.length * 17;
  return h;
}

const minus = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);

export function Instruments({ elements, gauges, roster, forces, north }: { elements?: Elements; gauges: Gauge[]; roster: RosterEntry[]; forces: ReplayForce[]; north: number }) {
  if (!elements && gauges.length === 0 && roster.length === 0) return null;
  const parties = forces.filter((f) => roster.some((r) => r.forceId === f.forceId));
  return (
    <div className="hud-panel pointer-events-none absolute top-3 right-3 hidden space-y-2 px-3! py-2.5! font-type text-xs text-paper-dim sm:block" style={{ width: INSTRUMENTS_W }} aria-label="The elements, the stores and the party">
      {(elements?.temperature || elements?.wind) && (
        <div className="flex items-start gap-2">
          {elements.temperature ? <Thermometer t={elements.temperature} /> : <div className="w-[52px]" />}
          {elements.wind && <WindDial wind={elements.wind} north={north} />}
        </div>
      )}
      {elements?.surface && (
        <p>
          <span className="text-paper-dim/80">Surface </span>
          <span className="text-paper">{SURFACE_WORD[elements.surface]}</span>
        </p>
      )}
      {gauges.map((g) => {
        const short = g.low !== undefined && g.value <= g.low;
        const color = short ? 'var(--color-enemy)' : 'var(--color-lamp)';
        return (
          <div key={g.label}>
            <p className="flex justify-between gap-2">
              <span className="text-paper">{g.label}</span>
              <span className="tabular-nums" style={{ color: short ? color : undefined }}>
                {g.value} of {g.max} {g.unit}
              </span>
            </p>
            <div className="relative mt-0.5 h-1.5 bg-rule">
              <div className="absolute inset-y-0 left-0 transition-[width] duration-700" style={{ width: `${Math.max(0, Math.min(100, (g.value / g.max) * 100))}%`, background: color }} />
              {g.low !== undefined && <div className="absolute -inset-y-0.5 w-px bg-paper-dim" style={{ left: `${Math.min(100, (g.low / g.max) * 100)}%` }} title="Short at or below this" />}
            </div>
          </div>
        );
      })}
      {parties.length > 0 && (
        <div className="border-t border-rule pt-1.5">
          {parties.map((f) => (
            <div key={f.forceId}>
              <p className="font-slab text-[0.65rem] tracking-[0.12em] uppercase">{f.label}</p>
              <ul>
                {roster
                  .filter((r) => r.forceId === f.forceId)
                  .map((r) => (
                    <li key={r.name} className={`flex justify-between gap-2 leading-[17px] ${r.gone ? 'text-paper-dim/60' : 'text-paper'}`}>
                      <span className={r.gone ? 'line-through' : undefined}>{r.name}</span>
                      <span className="text-right" style={{ color: r.gone ? undefined : r.fates.length ? 'var(--color-lamp)' : undefined }}>
                        {/* Each fate once, in the order it first befell them; the last two when there are more, so a line stays a line. */}
                        {[...new Set(r.fates)].slice(-2).map((x) => FATE_WORD[x]).join(', ')}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** A spirit thermometer: the reading, and a lower one (a night's minimum) as a blue index. */
function Thermometer({ t }: { t: NonNullable<Elements['temperature']> }) {
  const [lo, hi, step] = t.unit === 'F' ? [-70, 50, 20] : [-55, 10, 10];
  const [top, bottom] = [8, 96];
  const y = (v: number) => bottom - ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (bottom - top);
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  return (
    <div className="w-[52px] shrink-0 text-center">
      <svg width="52" height="112" aria-hidden="true">
        {ticks.map((v) => (
          <g key={v}>
            <path d={`M24 ${y(v)}H29`} stroke="var(--color-paper-dim)" strokeWidth="0.8" />
            <text x="31" y={y(v) + 3} fontSize="8" fill="var(--color-paper-dim)">
              {minus(v)}
            </text>
          </g>
        ))}
        <rect x="16" y={top - 4} width="7" height={bottom - top + 8} rx="3.5" fill="#0d1115" stroke="var(--color-paper-dim)" strokeWidth="0.8" />
        <circle cx="19.5" cy="104" r="6" fill="#b8352a" stroke="var(--color-paper-dim)" strokeWidth="0.8" />
        <rect x="18" y={y(t.value)} width="3" height={104 - y(t.value)} fill="#d0402f" />
        {t.low !== undefined && <path d={`M14 ${y(t.low)}l-5 -3.2v6.4z`} fill="#7fb6e0" />}
      </svg>
      <p className="-mt-0.5 font-slab text-sm leading-none text-paper tabular-nums">
        {minus(t.value)}°{t.unit}
      </p>
      {t.low !== undefined && (
        <p className="mt-0.5 text-[0.65rem] leading-none tabular-nums" style={{ color: '#7fb6e0' }}>
          low {minus(t.low)}°
        </p>
      )}
    </div>
  );
}

/** Where the wind came from, on a dial turned so that its north is the sheet's north; with no bearing recorded, no needle. */
function WindDial({ wind, north }: { wind: NonNullable<Elements['wind']>; north: number }) {
  const r = 30;
  const c = 38;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (deg: number, k: number) => [c + Math.sin(rad(deg)) * r * k, c - Math.cos(rad(deg)) * r * k] as const;
  const from = wind.fromDeg === undefined ? undefined : wind.fromDeg + north;
  const [nx, ny] = pt(north, 1.22);
  return (
    <div className="min-w-0 flex-1 text-center">
      <svg width="76" height="80" aria-hidden="true" className="mx-auto block">
        <circle cx={c} cy={c} r={r} fill="#0d1115" stroke="var(--color-paper-dim)" strokeWidth="0.8" />
        {Array.from({ length: 16 }, (_, i) => {
          const [ax, ay] = pt(north + i * 22.5, i % 4 === 0 ? 0.78 : 0.88);
          const [bx, by] = pt(north + i * 22.5, 1);
          return <path key={i} d={`M${ax} ${ay}L${bx} ${by}`} stroke="var(--color-paper-dim)" strokeWidth={i % 4 === 0 ? 1.2 : 0.6} />;
        })}
        <text x={nx} y={ny + 3} textAnchor="middle" fontSize="9" fill="var(--color-paper)">
          N
        </text>
        {from !== undefined && (
          <g stroke="var(--color-lamp)" fill="var(--color-lamp)" strokeLinecap="round">
            {/* From the quarter it blew from, the arrow flying downwind */}
            <path d={`M${pt(from, 0.92).join(' ')}L${pt(from + 180, 0.62).join(' ')}`} strokeWidth="1.6" />
            <path d={`M${pt(from + 180, 0.84).join(' ')}L${pt(from + 180 + 14, 0.5).join(' ')}L${pt(from + 180 - 14, 0.5).join(' ')}Z`} stroke="none" />
            {[0.92, 0.76].map((k) => (
              <path key={k} d={`M${pt(from, k).join(' ')}L${pt(from + 26, k + 0.08).join(' ')}`} strokeWidth="1.1" />
            ))}
          </g>
        )}
        {wind.force !== undefined && (
          <text x={c} y={from === undefined ? c + 5 : c + 4} textAnchor="middle" fontSize={from === undefined ? 15 : 10} fill="var(--color-paper)" style={{ paintOrder: 'stroke', stroke: '#0d1115', strokeWidth: 3 }}>
            {wind.force}
          </text>
        )}
      </svg>
      <p className="text-[0.68rem] leading-tight text-paper">
        {wind.force !== undefined ? `Force ${wind.force}, ${BEAUFORT[Math.round(wind.force)] ?? ''}` : 'Wind'}
      </p>
      {wind.fromDeg !== undefined && <p className="text-[0.65rem] leading-tight">from {POINTS[Math.round(wind.fromDeg / 22.5) % 16]}</p>}
    </div>
  );
}
