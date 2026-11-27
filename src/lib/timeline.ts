import type { Replay } from '../types/briefing';

/**
 * A replay's acts laid on the calendar, for a skin to draw as a ruler: how long each act lasted
 * beside the others, which ran at the same time, and where the shot being told falls. Pure and
 * presentation-agnostic. It reads only `span` (see `ReplaySpan`): an act without one is left off,
 * and a replay whose acts mostly have none, or all fall in one span, has no timeline at all.
 */

const MOMENT = /^(-?\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

/** Seconds from 1970 of a `ReplaySpan` moment, read as it stands (no zone); NaN when it cannot be read. */
export function spanSeconds(moment: string): number {
  const m = MOMENT.exec(moment);
  if (!m) return NaN;
  // Built by setting the year outright: Date.UTC takes 0 to 99 for 1900 to 1999.
  const d = new Date(0);
  d.setUTCFullYear(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  d.setUTCHours(Number(m[4]), Number(m[5]), 0, 0);
  return d.getTime() / 1000;
}

/** The moment `seconds` from 1970, as a `ReplaySpan` writes it. */
export function spanMoment(seconds: number): string {
  const d = new Date(seconds * 1000);
  const y = d.getUTCFullYear();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${y < 0 ? '-' : ''}${String(Math.abs(y)).padStart(4, '0')}-${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())}T${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
}

export interface TimelineBar {
  /** The acts this bar stands for: several when their headings give the same span. */
  scenes: number[];
  from: number;
  to: number;
  approximate: boolean;
  /** Which row it is drawn on: acts that overlap in time lie on different rows. */
  lane: number;
}

export interface Timeline {
  from: number;
  to: number;
  bars: TimelineBar[];
  lanes: number;
  /** For each shot in the replay's order: when it falls, if its own `span` says. */
  shots: ({ from: number; to: number } | undefined)[];
}

const YEAR_S = 365.25 * 86400;
const MAX_LANES = 3;

export function timelineOf(replay: Replay): Timeline | undefined {
  const spans = replay.scenes.map((sc) => {
    if (!sc.span) return undefined;
    const [from, to] = [spanSeconds(sc.span.from), spanSeconds(sc.span.to)];
    return Number.isFinite(from) && Number.isFinite(to) && to >= from ? { from, to, approximate: !!sc.span.approximate } : undefined;
  });
  const known = spans.flatMap((s, i) => (s ? [{ ...s, i }] : []));
  if (known.length < 2 || known.length < replay.scenes.length * 0.6) return undefined;
  const [from, to] = [Math.min(...known.map((s) => s.from)), Math.max(...known.map((s) => s.to))];
  // A strip from the Bronze Age to an excavation, or of one day told six times, says nothing.
  if (to - from > 30 * YEAR_S || to <= from) return undefined;
  const groups = new Map<string, TimelineBar>();
  for (const s of known) {
    const key = `${s.from}|${s.to}`;
    const bar = groups.get(key);
    if (bar) bar.scenes.push(s.i);
    else groups.set(key, { scenes: [s.i], from: s.from, to: s.to, approximate: s.approximate, lane: 0 });
  }
  const bars = [...groups.values()].sort((a, b) => a.from - b.from || a.to - b.to);
  if (bars.length < Math.max(2, Math.ceil(replay.scenes.length / 2))) return undefined;
  // Rows: a bar takes the first row whose last bar has ended, counting a short bar as wide enough to see.
  const least = (to - from) * 0.012;
  const ends: number[] = [];
  for (const bar of bars) {
    let lane = ends.findIndex((end) => end <= bar.from);
    if (lane < 0) lane = ends.length < MAX_LANES ? ends.length : ends.indexOf(Math.min(...ends));
    ends[lane] = Math.max(bar.to, bar.from + least);
    bar.lane = lane;
  }
  const shots = replay.scenes.flatMap((sc) =>
    sc.shots.map((sh) => {
      if (!sh.span) return undefined;
      const [a, b] = [spanSeconds(sh.span.from), spanSeconds(sh.span.to)];
      return Number.isFinite(a) && Number.isFinite(b) ? { from: a, to: b } : undefined;
    }),
  );
  return { from, to, bars, lanes: ends.length, shots };
}

export interface TimelineTick {
  at: number;
  label: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const yearLabel = (y: number) => (y <= 0 ? `${1 - y} BC` : String(y));

/** A moment as a ruler's end is lettered: the day, with the hour when the ruler is short enough to need it. */
export function timelineLabel(seconds: number, hours: boolean): string {
  const d = new Date(seconds * 1000);
  const day = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${yearLabel(d.getUTCFullYear())}`;
  return hours ? `${day}, ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}` : day;
}

/** Marks along the ruler, a handful of them, at round hours, days, months or years. */
export function timelineTicks(from: number, to: number, most = 8): TimelineTick[] {
  const span = to - from;
  const out: TimelineTick[] = [];
  const two = (n: number) => String(n).padStart(2, '0');
  /** The smallest of `steps` (each so many `unit` seconds) that gives no more marks than `most`. */
  const stepOf = (steps: number[], unit: number) => (steps.find((s) => span / (s * unit) <= most) ?? steps.at(-1)!) * unit;
  if (span <= 3 * 86400) {
    const step = stepOf([1, 2, 3, 6, 12, 24], 3600);
    for (let t = Math.ceil(from / step) * step; t <= to; t += step) {
      const d = new Date(t * 1000);
      out.push({ at: t, label: d.getUTCHours() === 0 ? `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` : `${two(d.getUTCHours())}:00` });
    }
  } else if (span <= 75 * 86400) {
    const step = stepOf([1, 2, 5, 7, 14], 86400);
    for (let t = Math.ceil(from / 86400) * 86400; t <= to; t += step) {
      const d = new Date(t * 1000);
      out.push({ at: t, label: `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` });
    }
  } else {
    const months = span / (YEAR_S / 12);
    const step = [1, 2, 3, 6, 12, 24, 60].find((s) => months / s <= most) ?? 120;
    const d = new Date(from * 1000);
    d.setUTCHours(0, 0, 0, 0);
    d.setUTCDate(1);
    if (step >= 12) d.setUTCMonth(0);
    for (; d.getTime() / 1000 <= to; d.setUTCMonth(d.getUTCMonth() + step)) {
      const t = d.getTime() / 1000;
      if (t < from) continue;
      out.push({ at: t, label: step >= 12 ? yearLabel(d.getUTCFullYear()) : d.getUTCMonth() === 0 ? `${MONTHS[0]} ${yearLabel(d.getUTCFullYear())}` : MONTHS[d.getUTCMonth()]! });
    }
  }
  return out;
}
