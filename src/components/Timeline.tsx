import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadBriefing } from '../lib/corpus';
import { campaigns, type Campaign } from '../lib/campaigns';
import type { BattleManifest, BattleSide, HistoricalConfidenceTier, TheaterId } from '../types/briefing';
import { AtlasMap, type AtlasDetail, type AtlasInset, type AtlasTarget, type GeoRect } from './atlas/AtlasMap';
import { FlagBand } from './FlagBand';
import { dockInset, PANEL_PX, SHEET_FRACTION, useWide } from './dock';
// Map geometry only (frames and coastlines), so the zoom lands on the very map the briefing opens with.
import { BASEMAPS } from './skins/WWIIPlottingRoom/basemaps';

/**
 * A world chart with a docked index. Pick a group of nearby decisions,
 * search by name, or browse by date. A scenario reveals only its sides,
 * then the camera hands over to the selected briefing's own chart.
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

/** Evidence classification, explained in full on expansion. */
const TIER: Record<HistoricalConfidenceTier, { label: string; tone: string; chip: string }> = {
  TIER_1_DOCUMENTED: { label: 'Documented: minutes, orders or diaries survive for this meeting.', tone: 'bg-role-ops', chip: 'Documented' },
  TIER_2_RECONSTRUCTED: { label: 'Reconstructed: the event is well sourced, but what was said is reconstructed.', tone: 'bg-lamp', chip: 'Reconstructed' },
  TIER_3_CONTESTED: { label: 'Contested: the sources disagree on material points.', tone: 'bg-enemy', chip: 'Contested' },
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
  const [area, setArea] = useState<string[] | null>(null);
  const [browse, setBrowse] = useState(false);
  const visible = battles.filter(b => !area || area.includes(b.battleId)).filter((b) => [b.title, yearLabel(parseDate(b.date).year), ...b.availableFactions.map((f) => f.factionName)]
    .join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pick, setPick] = useState<{ battleId: string; factionId: string } | null>(null);
  const [theaters, setTheaters] = useState<Record<string, Theaters>>({});
  const [from] = useState(returnFrom);
  /** The list is hidden until the chart first rests on the world, then fades in. */
  const [shown, setShown] = useState(false);
  const wide = useWide();
  const drawer = useRef<HTMLElement>(null);

  const open = (battle: BattleManifest) => {
    if (pick) return;
    if (battle.battleId === openId) return setOpenId(null);
    setOpenId(battle.battleId);
    setHoverId(null);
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
    const key = area?.join('|') ?? openId;
    if (!key) return { level: 'WORLD' };
    if (!openId || !known) {
      if (!area) return { level: 'WORLD' };
      const focus = union(battles.filter(b => area.includes(b.battleId)).map(({ coordinates: { lon, lat } }) =>
        ({ west: lon - 1, east: lon + 1, south: lat - 1, north: lat + 1 })));
      return focus ? {level: 'REGION', key, focus} : {level: 'WORLD'};
    }
    const focus = union(Object.values(known).map((id) => BASEMAPS[id].bounds));
    if (!focus) return { level: 'WORLD' };
    const theaterId = pick?.battleId === openId ? known[pick.factionId] : undefined;
    if (!pick || !theaterId) return { level: 'REGION', key, focus };
    return { level: 'THEATER', key, focus, frameKey: pick.factionId, ...theaterFrame(theaterId) };
  }, [openId, known, pick, held, from, area, battles]);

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

  const inset: AtlasInset = dockInset(wide);
  const credits = useMemo(() => flagCredits(battles), [battles]);
  const markers = visible.map(b => ({ id: b.battleId, title: b.title, lat: b.coordinates.lat, lon: b.coordinates.lon }));
  const panel = wide
    ? { top: 0, bottom: 0, left: 0, width: PANEL_PX }
    : { top: `${(1 - SHEET_FRACTION) * 100}%`, bottom: 0, left: 0, width: '100%' };
  const home = !browse && !query && !openId && !area;
  const reset = () => {
    setQuery(''); setOpenId(null); setArea(null); setBrowse(false); setHoverId(null);
  };
  const group = (ids: string[]) => {
    if (pick) return;
    setHoverId(null);
    if (ids.length === 1) {
      const match = battles.find(b => b.battleId === ids[0]);
      if (match) open(match);
    } else {
      setArea(ids);
      setBrowse(true);
    }
  };
  const current = battles.find(b => b.battleId === openId);
  const campaign = current && campaigns.find(c => c.chapters.some(entry => entry.battleId === current.battleId));
  useEffect(() => { if (drawer.current) drawer.current.scrollTop = 0; }, [openId, area, browse, query]);

  return (
    <main className="relative h-dvh overflow-hidden bg-sea text-paper">
      <AtlasMap target={target} inset={inset} markers={markers} activeId={openId ?? (shown ? null : (from?.battleId ?? null))}
        hoverId={hoverId} onArrive={arrive} onGroup={group} />

      <section ref={drawer} style={panel} inert={!shown || !!pick} aria-label="Choose a scenario"
        className={`atlas-drawer absolute border-rule transition-opacity motion-reduce:transition-none ${shown ? 'opacity-100' : 'opacity-0'} ${wide ? 'border-r' : 'border-t'}`}>
        <header>
          {home ? <h1><span aria-hidden>✧</span> War Room</h1> :
            <button className="quiet-action" onClick={() => {
              setHoverId(null);
              if (current) setOpenId(null);
              else reset();
            }}>← {current && (browse || query || area) ? 'Results' : 'World map'}</button>}
          {home && <p>Choose a point on the map or find a briefing.</p>}
          {!current && <input type="search" aria-label="Search scenarios" placeholder="Search by name, year or side" value={query}
            onChange={e => { setArea(null); setQuery(e.target.value); setHoverId(null); }} />}
        </header>

        {home ? <>
          {featured && <button className="feature w-full text-left" onClick={() => open(featured)}
            onMouseEnter={() => setHoverId(featured.battleId)} onMouseLeave={() => setHoverId(null)}>
            <span className="block font-type text-xs">June 1815</span>
            <span className="mt-1 block font-slab text-3xl">Waterloo</span>
            <span className="mt-2 block max-w-60 font-slab text-base leading-snug">The Prussians are on the move across rain-soaked ground.</span>
            <span className="mt-3 block font-type text-sm text-lamp">Choose your side →</span>
          </button>}
          <button className="atlas-all" onClick={() => setBrowse(true)}>All scenarios <span>{battles.length} ›</span></button>
          <h2 className="atlas-section">Campaigns</h2>
          {campaigns.map(c => (
            <button key={c.id} aria-label={`Campaign · ${c.chapters.length} chapters ${c.title}`} className="campaign-cover flex items-center" onClick={() => onCampaign(c)}>
              <img src={`${import.meta.env.BASE_URL}exhibits/${c.cover}`} alt="" />
              <span className="flex-1 font-slab text-base leading-tight">{c.title}</span>
              <span className="font-type text-xs text-paper-dim">{c.chapters.length} chapters</span>
            </button>
          ))}
          <details className="atlas-info">
            <summary>Credits &amp; tools</summary>
            <a className="room-btn" href="?editor">Replay editor</a>
            <details><summary>Flags</summary>
              <ul className="space-y-2">
                {credits.map(flag => <li key={flag.image.file}>
                  {flag.name}. <a href={flag.image.pageUrl} target="_blank" rel="noreferrer" className="underline">{flag.image.credit}</a> ({flag.image.license})
                </li>)}
              </ul>
            </details>
          </details>
        </> : current ? (
          <div className="atlas-choice" key={current.battleId}>
            <p className="font-type text-sm text-lamp">{dayLabel(current.date)} {current.dateApproximate ? 'c. ' : ''}{yearLabel(parseDate(current.date).year)}</p>
            <h2 className="mt-3 font-slab text-3xl leading-tight">{splitTitle(current.title).name}</h2>
            <p className="mt-1 font-slab text-lg">{splitTitle(current.title).decision}</p>
            <p className="my-4 font-type text-xs leading-relaxed text-paper-dim">{TIER[current.historicalConfidenceTier].label}</p>
            <h3 className="atlas-section">{current.availableFactions.length === 1 ? 'Your command' : 'Choose your side'}</h3>
            {current.availableFactions.map(side => {
              const flag = current.sides?.find(s => s.factionId === side.factionId)?.flag;
              return <button key={side.factionId} className={`mb-2 w-full ${flag ? 'flag-btn' : 'order-btn text-left'}`}
                disabled={!!pick} aria-pressed={pick?.factionId === side.factionId} onClick={() => choose(current.battleId, side.factionId)}>
                {flag && <FlagBand flags={[flag]} />}
                <span className={flag ? 'on-flag relative' : undefined}>Play as {side.factionName}</span>
              </button>;
            })}
            {campaign && <button className="quiet-action mt-3" onClick={() => onCampaign(campaign)}>Open {campaign.title} →</button>}
          </div>
        ) : <>
          <h2 className="atlas-section" aria-live="polite">{area ? 'In this region' : 'Scenarios'} · {visible.length}</h2>
          {!visible.length && <p className="font-type text-sm text-paper-dim">No matches. Try another name or year.</p>}
          <ol>
            {visible.map(battle => {
              const { name, decision } = splitTitle(battle.title);
              const tier = TIER[battle.historicalConfidenceTier];
              return <li key={battle.battleId}>
                <button className="atlas-row" onClick={() => open(battle)}
                  onFocus={() => setHoverId(battle.battleId)} onBlur={() => setHoverId(null)}
                  onMouseEnter={() => setHoverId(battle.battleId)} onMouseLeave={() => setHoverId(null)}>
                  <span className="atlas-year">{battle.dateApproximate ? 'c. ' : ''}{yearLabel(parseDate(battle.date).year)}</span>
                  <span>{name}{decision && <small>{decision}</small>}
                    <small className="flex items-center gap-1"><span className={`inline-block h-2 w-1 ${tier.tone}`} /> {tier.chip}</small>
                  </span>
                  <span aria-hidden>›</span>
                </button>
              </li>;
            })}
          </ol>
        </>}
      </section>
    </main>
  );
}
