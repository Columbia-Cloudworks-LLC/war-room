import type { FlatShot } from '../../../../lib/replay';
import type { FactionBriefing, ReplayClock, ReplayScene, TheaterId } from '../../../../types/briefing';

/**
 * A telling that cuts between places: which chart each act is played on (or none), and the clock
 * as each place kept it. Presentation only; the places and times are the replay's.
 */

/** The chart an act is played on, or OFF when its place is on no chart of the briefing. */
export type Chart = TheaterId | 'OFF';

export function chartOf(briefing: FactionBriefing, scene: ReplayScene | undefined): Chart {
  if (scene?.offChart) return 'OFF';
  return scene?.theaterId ?? briefing.replay?.theaterId ?? briefing.theaterId;
}

/** Every chart a replay is played on, its own first. */
export function chartsOf(briefing: FactionBriefing): TheaterId[] {
  const own = briefing.replay?.theaterId ?? briefing.theaterId;
  const out = new Set<TheaterId>([own]);
  for (const sc of briefing.replay?.scenes ?? []) if (!sc.offChart && sc.theaterId) out.add(sc.theaterId);
  return [...out];
}

/** How long the outgoing chart takes to fade when the telling cuts to another. */
export const CUT_S = 1.1;

/** The share of the map area a shot's exhibit takes beside the telling, and the most it takes. */
export const EXHIBIT_SHARE = 0.42;
export const EXHIBIT_MAX_PX = 540;
export const exhibitWidth = (w: number) => Math.min(w * EXHIBIT_SHARE, EXHIBIT_MAX_PX);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "6 August 1945, 08:15:17, Japanese time": the moment as the place kept it, seconds only when given. */
export function clockLine(c: ReplayClock): { date: string; time: string; zone: string } | undefined {
  const m = /^(-?\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(c.local);
  if (!m) return undefined;
  const year = Number(m[1]);
  const date = `${Number(m[3])} ${MONTHS[Number(m[2]) - 1] ?? ''} ${year < 0 ? `${-year} BC` : year}`;
  return { date, time: `${m[4]}:${m[5]}${m[6] !== undefined ? `:${m[6]}` : ''}`, zone: c.zone };
}

const unit = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

/** "45 seconds after the bomb's release", "16 hours after", "2 minutes before": in plain words, to the nearest sensible unit. */
export function sinceLine(seconds: number, label: string): string {
  const s = Math.abs(Math.round(seconds));
  if (s === 0) return `The moment of ${label}`;
  let amount: string;
  if (s < 90) amount = unit(s, 'second');
  else if (s < 90 * 60) amount = unit(Math.round(s / 60), 'minute');
  else if (s < 48 * 3600) {
    const hours = Math.floor(s / 3600);
    const minutes = Math.round((s - hours * 3600) / 60);
    amount = hours < 10 && minutes > 0 && minutes < 60 ? `${unit(hours, 'hour')} ${unit(minutes, 'minute')}` : unit(Math.round(s / 3600), 'hour');
  } else {
    const days = Math.floor(s / 86400);
    const hours = Math.round((s - days * 86400) / 3600);
    amount = days < 4 && hours > 0 && hours < 24 ? `${unit(days, 'day')} ${unit(hours, 'hour')}` : unit(Math.round(s / 86400), 'day');
  }
  return `${amount} ${seconds < 0 ? 'before' : 'after'} ${label}`;
}

/** The place an act is headed with, and whether the telling has just cut to it from somewhere else. */
export function placeOf(shots: FlatShot[], index: number): { place?: string; cut: boolean } {
  const fs = shots[index];
  if (!fs) return { cut: false };
  const prev = shots.slice(0, index).reverse().find((x) => x.sceneIndex !== fs.sceneIndex);
  return { place: fs.scene.place, cut: fs.shotIndex === 0 && !!fs.scene.place && (index === 0 || prev?.scene.place !== fs.scene.place) };
}
