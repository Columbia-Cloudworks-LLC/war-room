import type { GeoPoint } from '../../../../types/briefing';
import type { PersonMoment } from '../../../../lib/replay';
import WORLD from '../../../atlas/world.json';
import { Likeness } from '../Likeness';

/**
 * The people a replay follows after the action, by portrait: everyone in a row of small prints,
 * those the shot speaks of large beneath it. What the shot says became of each is played over the
 * print: prison bars come down for custody and lift on release, a red cross is stamped on the dead,
 * the print greys for any death. Fact-free: the marks are symbols of the replay's own sourced
 * fates, and say no more than its text.
 */

const PEOPLE = { top: 86, miniW: 30, miniH: 38, gap: 4, cardW: 104, cardH: 130 };
/** The block's size on the chart, which keeps its lettering clear of it. */
export function peopleBox(people: PersonMoment[]): { w: number; h: number } | undefined {
  if (people.length === 0 || !people.some((p) => p.shown)) return undefined;
  const shown = people.filter((p) => p.shown).length;
  return { w: Math.max(people.length * (PEOPLE.miniW + PEOPLE.gap), shown * (PEOPLE.cardW + 10)) + 12, h: PEOPLE.top + PEOPLE.miniH + 14 + PEOPLE.cardH + 46 };
}

function Marks({ p, small }: { p: PersonMoment; small?: boolean }) {
  const gone = p.cross > 0 || p.fates.includes('DIED');
  const stroke = small ? 5 : 9;
  // The two strokes of the cross are struck one after the other.
  const [a, b] = [Math.min(1, p.cross * 2), Math.max(0, p.cross * 2 - 1)];
  return (
    <>
      {gone && <div className="pointer-events-none absolute inset-0 bg-ink/30 mix-blend-multiply" style={{ opacity: Math.max(p.cross, p.fates.includes('DIED') ? 1 : 0) }} />}
      {p.bars > 0.01 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" style={{ height: `${p.bars * 100}%` }} aria-hidden="true">
          <div className="absolute inset-x-0 bottom-0" style={{ height: small ? PEOPLE.miniH : PEOPLE.cardH, background: `repeating-linear-gradient(90deg, transparent 0 ${small ? 5 : 15}px, #14171a ${small ? 5 : 15}px ${small ? 6.5 : 18.5}px, #6b737a ${small ? 6.5 : 18.5}px ${small ? 7.5 : 20}px)` }}>
            <div className="absolute inset-x-0 bg-[#14171a]" style={{ top: '30%', height: small ? 2 : 4 }} />
            <div className="absolute inset-x-0 bg-[#14171a]" style={{ top: '72%', height: small ? 2 : 4 }} />
          </div>
        </div>
      )}
      {p.cross > 0 && (
        <svg viewBox="0 0 80 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M9 10L71 90" stroke="#c0392b" strokeWidth={stroke} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - a} opacity="0.92" />
          <path d="M71 10L9 90" stroke="#c0392b" strokeWidth={stroke} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - b} opacity={b > 0 ? 0.92 : 0} />
        </svg>
      )}
      {p.fates.includes('MISSING') && <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-slab text-paper/90" style={{ fontSize: small ? 22 : 64, textShadow: '0 0 6px #000' }}>?</span>}
    </>
  );
}

export function PeopleStrip({ people }: { people: PersonMoment[] }) {
  if (!peopleBox(people)) return null;
  const shown = people.filter((p) => p.shown).sort((a, b) => a.order - b.order);
  return (
    <div className="pointer-events-none absolute left-3 hidden sm:block" style={{ top: PEOPLE.top }} data-people>
      <div className="flex" style={{ gap: PEOPLE.gap }}>
        {people.map((p) => (
          <div key={p.person.personId} className="relative" style={{ width: PEOPLE.miniW, height: PEOPLE.miniH, opacity: p.shown ? 1 : 0.82, outline: p.shown ? '2px solid var(--color-lamp)' : undefined, outlineOffset: 1 }} title={`${p.person.name}${p.word ? `: ${p.word}` : ''}`}>
            <Likeness portrait={p.person.portrait} name={p.person.name} bevel className="h-full w-full" />
            <Marks p={p} small />
          </div>
        ))}
      </div>
      <div className="mt-3.5 flex gap-2.5">
        {shown.map((p) => (
          <div key={p.person.personId} style={{ width: PEOPLE.cardW }}>
            <div className="relative" style={{ width: PEOPLE.cardW, height: PEOPLE.cardH }}>
              <Likeness portrait={p.person.portrait} name={p.person.name} bevel className="h-full w-full" />
              <Marks p={p} />
            </div>
            <p className="mt-1 font-slab text-[0.78rem] leading-tight text-paper" style={{ textShadow: '0 1px 3px #000, 0 0 8px #000' }} data-ink="plot">{p.person.name}</p>
            {p.word && <p className="font-type text-[0.66rem] leading-tight text-lamp" style={{ textShadow: '0 1px 3px #000, 0 0 8px #000' }}>{p.word}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The window of the world the small sheet shows: from the Americas to the Urals, the Cape to the Arctic. */
const SHEET = { west: -85, east: 50, south: -52, north: 66, w: 210, h: 0 };
SHEET.h = Math.round((SHEET.w * (SHEET.north - SHEET.south)) / (SHEET.east - SHEET.west));
const sx = (lon: number) => ((lon - SHEET.west) / (SHEET.east - SHEET.west)) * SHEET.w;
const sy = (lat: number) => ((SHEET.north - lat) / (SHEET.north - SHEET.south)) * SHEET.h;
const LAND = (WORLD as number[][][]).map((ring) => `M${ring.map(([lon, lat]) => `${sx(lon!).toFixed(1)} ${sy(lat!).toFixed(1)}`).join('L')}Z`).join('');

/**
 * A place the shot names that lies off the chart, on a small sheet of the world: the chart's own
 * extent boxed, the place ringed, a dotted line between them. The line is not a route.
 */
export function AbroadSheet({ places, home, left }: { places: { at: GeoPoint; text: string; p: number; key: string }[]; home: { west: number; east: number; south: number; north: number }; left: number }) {
  if (places.length === 0) return null;
  const [hx, hy] = [sx((home.west + home.east) / 2), sy((home.south + home.north) / 2)];
  return (
    <div className="hud-panel pointer-events-none absolute bottom-3 hidden p-1! sm:block" style={{ left }} aria-label={`Off the chart: ${places.map((x) => x.text).join('; ')}`}>
      <svg width={SHEET.w} height={SHEET.h} className="block font-type">
        <rect width={SHEET.w} height={SHEET.h} fill="var(--color-sea, #0d1620)" />
        <path d={LAND} fill="#3a3f33" stroke="#8d927f" strokeWidth="0.4" />
        <rect x={sx(home.west)} y={sy(home.north)} width={sx(home.east) - sx(home.west)} height={sy(home.south) - sy(home.north)} fill="none" stroke="var(--color-paper-dim)" strokeWidth="0.8" />
        {places.map((x) => {
          const [px, py] = [sx(x.at.lon), sy(x.at.lat)];
          const anchor = px > SHEET.w * 0.6 ? 'end' : 'start';
          return (
            <g key={x.key}>
              <line x1={hx} y1={hy} x2={hx + (px - hx) * x.p} y2={hy + (py - hy) * x.p} stroke="var(--color-lamp)" strokeWidth="1" strokeDasharray="2 3" />
              {x.p > 0.6 && (
                <>
                  <circle cx={px} cy={py} r="6.5" fill="none" stroke="var(--color-lamp)" strokeWidth="1.6" />
                  <text x={px + (anchor === 'end' ? -10 : 10)} y={py + 3.5} textAnchor={anchor} fontSize="10.5" fill="var(--color-lamp)" stroke="#0b0c0a" strokeWidth="2.6" paintOrder="stroke">{x.text}</text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
