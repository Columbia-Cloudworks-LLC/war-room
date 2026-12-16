import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadBriefing } from '../lib/corpus';
import { campaigns, type Campaign } from '../lib/campaigns';
import type { BattleManifest, BattleSide, HistoricalConfidenceTier, TheaterId } from '../types/briefing';
import { AtlasMap, type AtlasDetail, type AtlasInset, type AtlasTarget, type GeoRect } from './atlas/AtlasMap';
import { FlagBand } from './FlagBand';
import { dockInset, NO_INSET, PANEL_PX, SHEET_FRACTION, useWide } from './dock';
// Map geometry only (frames and coastlines), so the zoom lands on the very map the briefing opens with.
import { BASEMAPS } from './skins/WWIIPlottingRoom/basemaps';

/**
 * Scenario picker: every battle in the manifest in date order, over a chart
 * of the world. Picking a battle moves the list into a side panel and the
 * chart closes in on the battle's region; picking a side closes in again on
 * that side's own map, and the briefing opens. Coming back from a briefing
 * (`returnFrom`) runs it backwards: the chart starts on that briefing's map
 * and, once released (`held` false), flies out to the world; the list fades
 * in whenever the chart is back on the world. A battle may offer one side
 * only (a surprise attack has no briefing room on the side that was surprised).
 * Skin-agnostic and fact-free: the list comes from manifest.json, and the
 * only thing read from the briefings is which map each side uses.
 */

/** How long the chart rests on the final map before the briefing takes over. */
const HANDOFF_MS = 450;

/** A theater's frame and its finer land, as the chart wants them. */
function theaterFrame(theaterId: TheaterId): { frame: GeoRect; scaleLat: number; detail?: AtlasDetail } {
  const { bounds, land, origin, polar } = BASEMAPS[theaterId];
  // A polar sheet cannot be laid on this flat chart: it closes in on the box that holds the sheet, with its own land, and
  // the briefing's chart fades in over it (scaled at the sheet's latitude the two are near enough alike for the fade).
  if (polar) return { frame: bounds, scaleLat: origin.lat };
  // The theater's land is cut off somewhere past its frame; outside what it reaches, the coarser land stays.
  const coverage = { west: Infinity, east: -Infinity, south: Infinity, north: -Infinity };
  for (const ring of land) {
    for (const [lon, lat] of ring) {
      coverage.west = Math.min(coverage.west, lon);
      coverage.east = Math.max(coverage.east, lon);
      coverage.south = Math.min(coverage.south, lat);
      coverage.north = Math.max(coverage.north, lat);
    }
  }
  // Scaled at the latitude the briefing's own map is, so the two charts agree to the pixel.
  return { frame: bounds, scaleLat: origin.lat, detail: { coverage, land } };
}

function union(rects: GeoRect[]): GeoRect | null {
  const [first, ...rest] = rects;
  if (!first) return null;
  return rest.reduce(
    (a, b) => ({ west: Math.min(a.west, b.west), east: Math.max(a.east, b.east), south: Math.min(a.south, b.south), north: Math.max(a.north, b.north) }),
    first,
  );
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** How firmly the record holds, as a dot (green, amber, red) whose tooltip says what it means; the fourth and fifth tiers are spelt out on a chip. */
const TIER: Record<HistoricalConfidenceTier, { label: string; tone: string; chip?: string }> = {
  TIER_1_DOCUMENTED: { label: 'Documented: minutes, orders or diaries survive for this meeting.', tone: 'bg-role-ops' },
  TIER_2_RECONSTRUCTED: { label: 'Reconstructed: the event is well sourced, but what was said is reconstructed.', tone: 'bg-lamp' },
  TIER_3_CONTESTED: { label: 'Contested: the sources disagree on material points.', tone: 'bg-enemy' },
  TIER_4_SPECULATIVE: { label: 'Speculative: little survives. Built from fragments, finds and scholars’ readings, with every inference marked.', tone: 'bg-speculative', chip: 'Speculative' },
  TIER_5_LEGENDARY: { label: 'Legendary: epic tradition, not record. Every statement is what a named ancient text tells; the debrief sets the story beside what excavation shows.', tone: 'bg-legendary', chip: 'Legendary' },
};

/** "Waterloo: the morning of the battle" as the scenario's name and, beneath it, the decision. */
function splitTitle(title: string): { name: string; decision: string | null } {
  const at = title.indexOf(': ');
  if (at < 0) return { name: title, decision: null };
  const rest = title.slice(at + 2);
  return { name: title.slice(0, at), decision: rest.charAt(0).toUpperCase() + rest.slice(1) };
}

/** Each flag image once, for the credits under the list. */
function flagCredits(battles: BattleManifest[]): BattleSide['flag'][] {
  const byFile = new Map<string, BattleSide['flag']>();
  for (const battle of battles) for (const side of battle.sides ?? []) if (!byFile.has(side.flag.image.file)) byFile.set(side.flag.image.file, side.flag);
  return [...byFile.values()];
}

/** Parsed by hand: Date cannot be trusted with years before the common era. */
function parseDate(iso: string): { year: number; month: number; day: number } {
  // The day is optional: "1932-10" is a moment sourced only to the month (day 0).
  // So is the month: "-1456" is a year a scholar estimates (month 0).
  const m = /^(-?\d+)(?:-(\d{2}))?(?:-(\d{2}))?/.exec(iso);
  return m ? { year: Number(m[1]), month: Number(m[2] ?? 0), day: Number(m[3] ?? 0) } : { year: 0, month: 1, day: 1 };
}

const sortKey = (iso: string) => {
  const d = parseDate(iso);
  return d.year * 10000 + d.month * 100 + d.day;
};

const yearLabel = (year: number) => (year <= 0 ? `${1 - year} BC` : String(year));

function dayLabel(iso: string): string {
  const d = parseDate(iso);
  return `${d.day || ''} ${MONTHS[d.month - 1] ?? ''}`.trim();
}

interface TimelineProps {
  onCampaign(campaign: Campaign): void;
  manifest: BattleManifest[];
  onChoose: (battleId: string, factionId: string) => void;
  /** The briefing just left: the chart opens on its map instead of the world. Read once, on mount. */
  returnFrom?: { battleId: string; theaterId: TheaterId };
  /** With `returnFrom`: stay on that map (the briefing is still fading out underneath). */
  held?: boolean;
}

/** Which map each side of a battle opens on, read from its briefing. */
type Theaters = Record<string, TheaterId>;

export function Timeline({ manifest, onChoose, onCampaign, returnFrom, held = false }: TimelineProps) {
  const battles = useMemo(() => [...manifest].sort((a, b) => sortKey(a.date) - sortKey(b.date)), [manifest]);
  const [query, setQuery] = useState('');
  const featured = battles.find((b) => b.battleId === 'waterloo_1815');
  const visible = battles.filter((b) => [b.title, yearLabel(parseDate(b.date).year), ...b.availableFactions.map((f) => f.factionName)]
    .join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  /** Once a battle has been picked the list stays in its side panel. */
  const [docked, setDocked] = useState(false);
  const [pick, setPick] = useState<{ battleId: string; factionId: string } | null>(null);
  const [theaters, setTheaters] = useState<Record<string, Theaters>>({});
  const [from] = useState(returnFrom);
  /** The list is hidden until the chart first rests on the world, then fades in. */
  const [shown, setShown] = useState(false);
  const wide = useWide();
  const listRef = useRef<HTMLOListElement>(null);

  const open = (battle: BattleManifest) => {
    if (pick) return;
    if (battle.battleId === openId) return setOpenId(null);
    setOpenId(battle.battleId);
    setDocked(true);
    if (theaters[battle.battleId]) return;
    // A side whose briefing will not load has no entry; choosing it opens the app's error screen.
    void Promise.all(
      battle.availableFactions.map((side) =>
        loadBriefing(side.briefingFile).then(
          (briefing) => [side.factionId, briefing.theaterId] as const,
          () => null,
        ),
      ),
    ).then((found) => setTheaters((all) => ({ ...all, [battle.battleId]: Object.fromEntries(found.filter((f) => f !== null)) })));
  };

  const known = openId ? theaters[openId] : undefined;
  const target = useMemo<AtlasTarget>(() => {
    if (held && from) return { level: 'THEATER', key: from.battleId, focus: BASEMAPS[from.theaterId].bounds, frameKey: 'return', ...theaterFrame(from.theaterId) };
    if (!openId || !known) return { level: 'WORLD' };
    const focus = union(Object.values(known).map((id) => BASEMAPS[id].bounds));
    if (!focus) return { level: 'WORLD' };
    const theaterId = pick?.battleId === openId ? known[pick.factionId] : undefined;
    if (!pick || !theaterId) return { level: 'REGION', key: openId, focus };
    return { level: 'THEATER', key: openId, focus, frameKey: pick.factionId, ...theaterFrame(theaterId) };
  }, [openId, known, pick, held, from]);

  const choose = (battleId: string, factionId: string) => {
    if (pick) return;
    // Nothing to zoom to (the briefings did not load, or have not yet): open it directly.
    if (!theaters[battleId]?.[factionId]) return onChoose(battleId, factionId);
    setPick({ battleId, factionId });
  };

  const handoff = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(handoff.current), []);
  const arrive = useCallback(
    (at: AtlasTarget) => {
      if (at.level === 'WORLD') setShown(true);
      if (at.level !== 'THEATER' || !pick) return;
      window.clearTimeout(handoff.current);
      handoff.current = window.setTimeout(() => onChoose(pick.battleId, pick.factionId), HANDOFF_MS);
    },
    [pick, onChoose],
  );

  const inset: AtlasInset = docked ? dockInset(wide) : NO_INSET;
  const credits = useMemo(() => flagCredits(battles), [battles]);
  const markers = useMemo(() => battles.map((b) => ({ id: b.battleId, title: b.title, lat: b.coordinates.lat, lon: b.coordinates.lon })), [battles]);

  // Keep the chosen battle in sight once the panel has finished moving.
  useEffect(() => {
    if (!openId) return;
    const timer = window.setTimeout(() => listRef.current?.querySelector('[aria-expanded="true"]')?.closest('li')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 550);
    return () => window.clearTimeout(timer);
  }, [openId]);

  const panel = wide
    ? { top: 0, bottom: 0, left: docked ? '0%' : '50%', transform: docked ? 'translateX(0%)' : 'translateX(-50%)', width: docked ? `${PANEL_PX}px` : 'min(44rem, 100%)' }
    : { top: docked ? `${(1 - SHEET_FRACTION) * 100}%` : '0%', bottom: 0, left: 0, width: '100%' };
  const rail = docked ? 'left-[5.5rem]' : 'left-[5.5rem] sm:left-[7rem]';

  return (
    <div className="relative h-dvh overflow-hidden bg-sea text-paper">
      <AtlasMap target={target} inset={inset} markers={markers} activeId={openId ?? (shown ? null : (from?.battleId ?? null))} hoverId={hoverId} onArrive={arrive} />

      <div
        style={panel}
        inert={!shown}
        className={`no-scrollbar absolute overflow-y-auto border-rule transition-[top,left,width,transform,background-color,opacity] duration-500 ease-in-out motion-reduce:transition-none ${shown ? 'opacity-100' : 'pointer-events-none opacity-0'} ${wide ? 'border-x' : 'border-t'} ${docked ? 'bg-ink/95' : 'bg-ink/75'}`}
      >
        <header className={`border-b border-rule px-5 py-6 ${docked ? '' : 'sm:px-10'}`}>

          <h1 className="font-slab text-4xl leading-tight">War Room</h1>
          <p className="mt-1 font-type text-sm text-paper-dim">Choose a moment. Hear what the staff knew. Give the order.</p>
          {!docked && featured && (
            <button className="feature mt-6 w-full text-left" onClick={() => { setQuery(""); open(featured); }}>
              <span className="block font-type text-xs tracking-widest text-lamp uppercase">Featured · June 1815</span>
              <span className="my-2 block font-slab text-3xl">Waterloo</span>
              <span className="block max-w-80 font-slab text-lg leading-snug">The ground is wet. The Prussians are on the move. Whose command will you take?</span>
              <span className="order-btn mt-5 inline-block">Choose your side →</span>
            </button>
          )}
          {!docked && !query && <section aria-label="Campaigns" className="mt-5 grid grid-cols-2 gap-2">
            {campaigns.map(c => (
              <button key={c.id} type="button" className="campaign-cover" onClick={() => onCampaign(c)}
                style={{ backgroundImage: `linear-gradient(95deg,#071b29f5,#10293599),url("${import.meta.env.BASE_URL}exhibits/${c.cover}")` }}>
                <span className="block font-type text-xs text-lamp">Campaign · {c.chapters.length} chapters</span>
                <span className="mt-1 block font-slab text-lg leading-tight">{c.title} →</span>
              </button>
            ))}
          </section>}
          <label className="mt-6 block font-slab text-lg">Browse scenarios
            <input type="search" className="mt-2 block w-full rounded-sm border border-paper-dim/50 bg-ink px-3 py-2 font-type text-sm placeholder:text-paper-dim" placeholder="Search by name, year or side" value={query}
              onChange={(e) => { setQuery(e.target.value); setOpenId(null); }} disabled={!!pick} />
          </label>
          {!visible.length && <p className="mt-3 font-type text-sm">No matches. Try another name or year.</p>}
        </header>

        <ol ref={listRef} className={`px-5 py-8 ${docked ? '' : 'sm:px-10'}`}>
          {visible.map((battle, i) => {
            const isOpen = battle.battleId === openId;
            const sides = battle.availableFactions;
            const campaign = campaigns.find(c => c.chapters.some(entry => entry.battleId === battle.battleId));
            const year = parseDate(battle.date).year;
            // A year is printed once, at its first battle, so a busy year reads as one group on the rail.
            const prev = visible[i - 1];
            const sameYear = prev !== undefined && parseDate(prev.date).year === year;
            const flags = (battle.sides ?? []).map((side) => side.flag);
            const tier = TIER[battle.historicalConfidenceTier];
            const { name, decision } = splitTitle(battle.title);
            return (
              <li
                key={battle.battleId}
                className={`relative grid grid-cols-[5.5rem_1fr] gap-x-5 pb-8 last:pb-0 ${docked ? '' : 'sm:grid-cols-[7rem_1fr]'}`}
                onMouseEnter={() => setHoverId(battle.battleId)}
                onMouseLeave={() => setHoverId((id) => (id === battle.battleId ? null : id))}
              >
                {/* The rail: a rule down the column with a lamp-coloured stud at each battle. */}
                <span aria-hidden className={`absolute top-0 bottom-0 w-px bg-rule ${rail}`} />
                <span aria-hidden className={`absolute top-2.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border ${rail} ${isOpen ? 'border-lamp bg-lamp' : 'border-paper-dim bg-ink'}`} />

                <div className="pt-0.5 pr-3 text-right">
                  {!sameYear && <div className="font-slab text-xl leading-tight">{battle.dateApproximate ? 'c. ' : ''}{yearLabel(year)}</div>}
                  <div className="font-type text-xs text-paper-dim">{dayLabel(battle.date)}</div>
                </div>

                <div className="pl-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => open(battle)}
                    onFocus={() => setHoverId(battle.battleId)}
                    onBlur={() => setHoverId((id) => (id === battle.battleId ? null : id))}
                    className={`group relative flex min-h-24 w-full cursor-pointer flex-col items-start justify-center overflow-hidden rounded-sm border py-3 pr-8 pl-4 text-left transition-colors ${tier.chip ? "pb-10" : ""} ${isOpen ? 'border-lamp bg-panel' : 'border-rule bg-ink/60 hover:border-paper-dim'}`}
                  >
                    {flags.length > 0 && (
                      <>
                        <FlagBand flags={flags} />
                        {/* The flags sit back a little until the card is pointed at or open. */}
                        <span aria-hidden className={`absolute inset-0 bg-ink transition-opacity group-hover:opacity-10 ${isOpen ? 'opacity-10' : 'opacity-35'}`} />
                      </>
                    )}
                    <span className="on-flag relative block font-slab text-xl leading-snug">{name}</span>
                    {decision && <span className="on-flag relative mt-0.5 block font-slab text-base leading-snug text-lamp">{decision}</span>}
                    <span className="on-flag absolute top-2 right-3 text-xl" aria-hidden>{isOpen ? '−' : '+'}</span>
                    {tier.chip ? (
                      <span title={tier.label} className={`absolute left-4 bottom-2 rounded-sm border-2 border-ink px-1.5 font-type text-[0.68rem] leading-5 font-bold text-ink ${tier.tone}`}>
                        {tier.chip}
                        <span className="sr-only">: {tier.label}</span>
                      </span>
                    ) : (
                      <span role="img" aria-label={tier.label} title={tier.label} className={`absolute right-2.5 bottom-2.5 h-3.5 w-3.5 rounded-full border-2 border-ink ${tier.tone}`} />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-3 rounded-sm border border-rule bg-panel px-4 py-3">
                      <p className="font-type text-xs tracking-wide text-paper-dim uppercase">{sides.length === 1 ? 'Your command' : 'Choose your side'}</p>
                      <div className="mt-2 flex flex-col gap-2">
                        {sides.map((side) => {
                          const flag = battle.sides?.find((s) => s.factionId === side.factionId)?.flag;
                          return (
                            <button
                              key={side.factionId}
                              type="button"
                              className={flag ? 'flag-btn' : 'order-btn text-left'}
                              disabled={pick !== null && pick.factionId !== side.factionId}
                              aria-pressed={pick?.factionId === side.factionId}
                              onClick={() => choose(battle.battleId, side.factionId)}
                            >
                              {flag && <FlagBand flags={[flag]} />}
                              <span className={flag ? 'on-flag relative' : undefined}>Play as {side.factionName} →</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2 font-type text-xs text-paper-dim">{tier.label}</p>
                      {campaign && <button className="room-btn mt-3" disabled={!!pick} onClick={() => onCampaign(campaign)}>Open campaign · {campaign.title} →</button>}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <a className="room-btn mx-5 mb-4 inline-block" href="?editor">Replay editor →</a>

        {credits.length > 0 && (
          <details className={`border-t border-rule px-5 py-4 font-type text-xs text-paper-dim ${docked ? '' : 'sm:px-10'}`}>
            <summary className="cursor-pointer hover:text-paper">Flags</summary>
            <ul className="mt-2 space-y-1.5 leading-relaxed">
              {credits.map((flag) => (
                <li key={flag.image.file}>
                  <span className="text-paper">{flag.name}.</span>{' '}
                  <a href={flag.image.pageUrl} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-paper-dim">
                    {flag.image.credit}
                  </a>{' '}
                  ({flag.image.license})
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
