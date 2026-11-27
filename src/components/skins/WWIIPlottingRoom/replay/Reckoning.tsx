import type { ReplayReckoning } from '../../../../types/briefing';
import { tollOf, type Reckoning, type SiteMoment } from '../../../../lib/replay';

/**
 * The count beside the chart of a deportation: how many people the telling has so far counted as
 * murdered, drawn against a figure of the perpetrators' own; where they were murdered; and the Jews
 * of each country as a source counts them before, coming down as the telling counts them out.
 * Fact-free: every number is the replay's. The sums and what is "left" are subtractions made here
 * from sourced numbers, and the panel says so.
 */

export const RECKONING_W = 272;
const ROW = 13;
type Means = 'KILLING_CENTRES' | 'SHOOTINGS' | 'GHETTOS_AND_CAMPS' | 'OTHER';
/** Ash for gas, the enemy's red for shooting, the lamp's amber for the ghettos and camps, grey for the rest. */
const COLOR: Record<Means, string> = { KILLING_CENTRES: '#b9b9b2', SHOOTINGS: 'var(--color-enemy)', GHETTOS_AND_CAMPS: 'var(--color-lamp)', OTHER: '#6f736c' };
const WORD: Record<Means, string> = { KILLING_CENTRES: 'At killing centres', SHOOTINGS: 'Shot, and in massacres', GHETTOS_AND_CAMPS: 'In ghettos and camps', OTHER: 'In other violence' };
const ORDER: Means[] = ['KILLING_CENTRES', 'SHOOTINGS', 'GHETTOS_AND_CAMPS', 'OTHER'];
const meansOf = (x: SiteMoment): Means => (x.site.kind === 'KILLING_CENTRE' ? 'KILLING_CENTRES' : x.site.kind === 'SHOOTING_SITE' ? 'SHOOTINGS' : 'GHETTOS_AND_CAMPS');

const n0 = (n: number) => Math.round(n).toLocaleString('en-GB');
/** To the nearest thousand while it runs, so the digits do not flicker. */
const running = (n: number) => (n !== Math.round(n) ? Math.round(n / 1000) * 1000 : n);
const short = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')} m` : n >= 1000 ? `${Math.round(n / 1000)}k` : `${Math.round(n)}`);

function rows(reckoning: Reckoning, sites: SiteMoment[]) {
  const value: Record<Means, number> = { KILLING_CENTRES: reckoning.centres, SHOOTINGS: reckoning.shot, GHETTOS_AND_CAMPS: reckoning.held, OTHER: reckoning.other };
  const groups = ORDER.filter((m) => value[m] > 0).map((m) => ({ means: m, value: value[m], sourced: reckoning.sourced.includes(m), places: sites.filter((x) => x.site.kind !== 'POPULATION' && x.open && tollOf(x) > 0 && meansOf(x) === m) }));
  const peoples = sites.filter((x) => x.site.kind === 'POPULATION' && x.open && x.peak !== undefined);
  return { groups, peoples, value };
}

export function reckoningHeight(reckoning: Reckoning | undefined, sites: SiteMoment[], against?: ReplayReckoning): number {
  if (!reckoning) return 0;
  const { groups, peoples } = rows(reckoning, sites);
  if (!against && groups.length === 0 && peoples.length === 0) return 0;
  return 78 + (against ? 34 : 0) + groups.reduce((h, g) => h + 20 + g.places.length * ROW, groups.length ? 10 : 0) + (peoples.length ? 34 + peoples.length * ROW : 0) + 30;
}

export function ReckoningPanel({ reckoning, sites, against }: { reckoning?: Reckoning; sites: SiteMoment[]; against?: ReplayReckoning }) {
  if (!reckoning) return null;
  const { groups, peoples, value } = rows(reckoning, sites);
  if (!against && groups.length === 0 && peoples.length === 0) return null;
  const sum = reckoning.centres + reckoning.shot + reckoning.held + reckoning.other;
  const counted = reckoning.counted;
  // Where a source's own figure for everyone is larger than its parts as given, the difference is shown as such.
  const beyond = Math.max(0, counted - sum);
  const scale = Math.max(against?.of ?? 0, counted, 1);
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / scale) * 100)).toFixed(2)}%`;
  const most = Math.max(1, ...groups.flatMap((g) => g.places.map(tollOf)));
  const largest = Math.max(1, ...peoples.map((x) => Math.max(x.peak ?? 0, x.site.tabled ?? 0)));
  let across = 0;
  return (
    <div className="hud-panel pointer-events-none absolute top-3 right-3 hidden px-3! py-2.5! font-type text-xs text-paper-dim sm:block" style={{ width: RECKONING_W }} aria-label="The count of the murdered so far" data-reckoning>
      <p className="font-slab text-[0.62rem] tracking-[0.14em] uppercase">Murdered, as counted so far</p>
      <p className="mt-0.5 font-slab text-[1.7rem] leading-none text-paper tabular-nums">
        {reckoning.floor && counted > 0 && <span className="mr-1 align-middle font-type text-xs text-paper-dim">at least</span>}
        {n0(running(counted))}
      </p>
      <p className="mt-1 leading-tight">{reckoning.overall?.text ? reckoning.overall.text : 'The sum of the numbers told so far, each a source’s. People, every one.'}</p>

      {against && (
        <div className="mt-2">
          <div className="relative h-3 border border-paper-dim/70">
            {ORDER.map((m) => {
              const left = across;
              across += value[m];
              return value[m] > 0 ? <div key={m} className="absolute inset-y-0" style={{ left: pct(left), width: pct(value[m]), background: COLOR[m] }} /> : null;
            })}
            {beyond > 0 && <div className="absolute inset-y-0" style={{ left: pct(sum), width: pct(beyond), background: 'repeating-linear-gradient(135deg, #b9b9b2 0 2px, transparent 2px 5px)' }} />}
          </div>
          <p className="mt-0.5 flex justify-between gap-2 leading-tight">
            <span>0</span>
            <span className="text-right">
              {n0(against.of)}: {against.label}
            </span>
          </p>
        </div>
      )}

      {groups.length > 0 && (
        <div className="mt-2 border-t border-rule pt-1.5">
          {groups.map((g) => (
            <div key={g.means}>
              <p className="flex items-center justify-between gap-2 font-slab text-[0.66rem] tracking-[0.06em] text-paper" style={{ height: 20 }}>
                <span className="flex items-center gap-1.5">
                  <i className="inline-block h-2 w-2" style={{ background: COLOR[g.means] }} />
                  {WORD[g.means]}
                </span>
                <span className="tabular-nums">{n0(running(g.value))}</span>
              </p>
              {g.places.map((x) => {
                const toll = tollOf(x);
                return (
                  <div key={x.site.siteId} className="relative flex items-center justify-between gap-2 pl-3.5 text-[0.68rem]" style={{ height: ROW }}>
                    <div className="absolute inset-y-[3px] left-3.5 opacity-35" style={{ width: `${(toll / most) * 88}%`, background: COLOR[g.means] }} />
                    <span className="relative truncate">{x.site.name}</span>
                    <span className="relative shrink-0 tabular-nums">{n0(running(toll))}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {peoples.length > 0 && (
        <div className="mt-2 border-t border-rule pt-1.5">
          <p className="mb-0.5 flex justify-between gap-2 leading-tight text-[0.62rem]">
            <span>Jews of each country: before (outline), left (filled){peoples.some((x) => x.site.tabled !== undefined) ? ', tabled in the minutes (mark)' : ''}</span>
            <span className="shrink-0 self-end text-paper">{peoples.some((x) => x.dead !== undefined) ? 'murdered' : 'left'}</span>
          </p>
          {peoples.map((x) => {
            const [before, left] = [x.peak ?? 0, x.held ?? 0];
            return (
              <div key={x.site.siteId} className="flex items-center gap-2 text-[0.68rem]" style={{ height: ROW }}>
                <span className="w-[5.6rem] shrink-0 truncate text-paper">{x.site.name}</span>
                <div className="relative h-2 flex-1">
                  <div className="absolute inset-y-0 left-0 border border-paper-dim/70" style={{ width: `${(before / largest) * 100}%` }} />
                  <div className="absolute inset-y-0 left-0 bg-paper/80" style={{ width: `${(left / largest) * 100}%` }} />
                  {x.site.tabled !== undefined && <div className="absolute -inset-y-0.5 w-0.5 bg-lamp" style={{ left: `${(x.site.tabled / largest) * 100}%` }} title="The figure the minutes tabled" />}
                </div>
                <span className="w-[3.1rem] shrink-0 text-right tabular-nums" style={{ color: x.dead !== undefined || left < before ? 'var(--color-paper)' : undefined }}>{short(x.dead ?? left)}</span>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-2 text-[0.6rem] leading-tight opacity-80">Each number is a source’s. A heading’s figure is the source’s own total once it is told; before that, and for what is shown as left of a country, the sum is this project’s.</p>
    </div>
  );
}
