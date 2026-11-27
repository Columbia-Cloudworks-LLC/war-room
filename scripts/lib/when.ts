/**
 * Reads the heading an act or a shot is dated by ("13 to 14 September, 22:30 to 04:00", "25 August
 * to late September 1941", "Night of 13 to 14 November") into the earliest and latest moment it
 * allows: a `ReplaySpan`. Used by `npm run stage`, which sets `span` wherever an author has not.
 *
 * It reads only what the heading says. A date is taken whole (a day, a third of a month for "early",
 * "mid" or "late", a month, a year); an hour written HH:MM is taken as written; a part of the day
 * ("morning", "after dark") is given nominal hours and the span is marked approximate, as it is for
 * "about", "and after" and any date looser than a day. A heading that names no date ("That night",
 * "After the battle") has no span. A year the heading leaves out is the one given in `context`.
 */
import { spanMoment } from '../../src/lib/timeline';
import type { ReplaySpan } from '../../src/types/briefing';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const MONTH = MONTHS.join('|');

/** Seconds from 1970 of midnight starting a day (proleptic Gregorian; the year is astronomical). */
function dayStart(y: number, m: number, d: number): number {
  const date = new Date(0);
  date.setUTCFullYear(y, m, d);
  return date.getTime() / 1000;
}
const daysIn = (y: number, m: number) => Math.round((dayStart(y, m + 1, 1) - dayStart(y, m, 1)) / 86400);

interface Atom {
  /** Where in the heading it was found. */
  at: number;
  end: number;
  day?: number;
  month?: number;
  year?: number;
  part?: 'early' | 'mid' | 'late' | 'end';
}

function dateAtoms(text: string): Atom[] {
  const atoms: Atom[] = [];
  const taken = (at: number, end: number) => atoms.some((a) => at < a.end && end > a.at);
  const add = (re: RegExp, make: (m: RegExpExecArray) => Omit<Atom, 'at' | 'end'> | undefined) => {
    for (let m = re.exec(text); m; m = re.exec(text)) {
      const [at, end] = [m.index, m.index + m[0].length];
      if (taken(at, end)) continue;
      const atom = make(m);
      if (atom) atoms.push({ at, end, ...atom });
    }
  };
  const yearOf = (digits: string | undefined, bc: string | undefined) => (digits === undefined ? undefined : bc ? 1 - Number(digits) : Number(digits));
  // "2 August 216 BC", "25 February", "9 August 1945"
  add(new RegExp(`\\b(\\d{1,2}) (${MONTH})(?: (\\d{3,4})( BC)?)?\\b`, 'gi'), (m) => ({ day: Number(m[1]), month: MONTHS.indexOf(m[2]!.toLowerCase()), year: yearOf(m[3], m[4]) }));
  // "late September 1941", "mid-February", "the end of October 1942"
  add(new RegExp(`\\b(early|mid|late|the end of)[- ](${MONTH})(?: (\\d{4}))?\\b`, 'gi'), (m) => ({ part: ({ early: 'early', mid: 'mid', late: 'late', 'the end of': 'end' } as const)[m[1]!.toLowerCase() as 'early'], month: MONTHS.indexOf(m[2]!.toLowerCase()), year: yearOf(m[3], undefined) }));
  // "February 1943", "October"; not "may" the verb, which no heading uses but a sentence might
  add(new RegExp(`\\b(${MONTH})(?: (\\d{4}))?\\b`, 'gi'), (m) => (m[1] === 'may' ? undefined : { month: MONTHS.indexOf(m[1]!.toLowerCase()), year: yearOf(m[2], undefined) }));
  // "21 to 25 August", "20 and 21 November": a day that takes its month from the date after it
  add(/\b(\d{1,2})(?= (?:to|and) \d{1,2} [A-Z])/g, (m) => ({ day: Number(m[1]) }));
  // "1933 and 1934", "About 1250 BC"
  add(/\b(\d{3,4})( BC)?\b(?!:)/g, (m) => (m[2] || Number(m[1]) >= 1000 ? { year: yearOf(m[1], m[2]) } : undefined));
  return atoms.sort((a, b) => a.at - b.at);
}

/** The first and last moment of a date atom, and whether it is looser than a day. */
function extent(a: Required<Pick<Atom, 'year'>> & Atom): { from: number; to: number; loose: boolean } {
  const y = a.year;
  if (a.month === undefined) return { from: dayStart(y, 0, 1), to: dayStart(y + 1, 0, 1), loose: true };
  const n = daysIn(y, a.month);
  if (a.day !== undefined) return { from: dayStart(y, a.month, a.day), to: dayStart(y, a.month, a.day + 1), loose: false };
  const [d0, d1] = a.part === 'early' ? [1, 10] : a.part === 'mid' ? [11, 20] : a.part === 'late' ? [21, n] : a.part === 'end' ? [n - 5, n] : [1, n];
  return { from: dayStart(y, a.month, d0), to: dayStart(y, a.month, d1 + 1), loose: true };
}

/** A part of the day, in nominal hours from midnight (past 24: into the next morning). `instant`: a moment and not a stretch. */
const PARTS: [RegExp, [number, number], boolean?][] = [
  [/\bbefore (?:dawn|sunrise|daybreak)\b/i, [3, 6]],
  [/\b(?:dawn|daybreak|sunrise|first light)\b/i, [6, 6], true],
  [/\bearly afternoon\b/i, [12, 15]],
  [/\blate afternoon\b/i, [15, 18]],
  [/\bmorning\b/i, [6, 12]],
  [/\b(?:noon|midday)\b/i, [12, 12], true],
  [/\bafternoon\b/i, [12, 18]],
  [/\bdaylight\b/i, [6, 18]],
  [/\bevening\b/i, [18, 22]],
  [/\b(?:sunset|dusk|nightfall|twilight|dark)\b/i, [20, 20], true],
  [/\bmidnight\b/i, [24, 24], true],
  [/\bnights?\b/i, [20, 29]],
];

interface TimeAtom {
  at: number;
  hours: [number, number];
  /** Written as a clock time. */
  exact: boolean;
  instant: boolean;
}

function timeAtoms(text: string): TimeAtom[] {
  const out: TimeAtom[] = [];
  for (const m of text.matchAll(/\b(\d{1,2}):(\d{2})\b/g)) {
    const h = Number(m[1]) + Number(m[2]) / 60;
    out.push({ at: m.index, hours: [h, h], exact: true, instant: true });
  }
  let rest = text;
  for (const [re, hours, instant] of PARTS) {
    const m = re.exec(rest);
    if (!m) continue;
    out.push({ at: m.index, hours, exact: false, instant: !!instant });
    // Blanked, so "before dawn" is not read again as "dawn".
    rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
  }
  return out.sort((a, b) => a.at - b.at);
}

/** `context`: the year a heading without one belongs to, and, when known, a moment it should not fall long before (the act before it). */
export function parseWhen(text: string, context: { year: number; notBefore?: number }): ReplaySpan | undefined {
  const atoms = dateAtoms(text);
  if (atoms.length === 0) return undefined;
  const [first, last] = [{ ...atoms[0]! }, { ...atoms.at(-1)! }];
  // A day or a month takes what it lacks from the date that closes the heading; the year failing that from the context.
  const stated = atoms.find((a) => a.year !== undefined)?.year;
  if (first.month === undefined && first.day !== undefined) first.month = last.month;
  if (first.day !== undefined && first.month === undefined) return undefined;
  let yearFirst = first.year ?? (last.year !== undefined && last.month !== undefined && first.month !== undefined && first.month > last.month ? last.year - 1 : last.year) ?? context.year;
  let yearLast = last.year ?? (first.year !== undefined && first.month !== undefined && last.month !== undefined && last.month < first.month ? first.year + 1 : first.year) ?? context.year;
  // No year anywhere in it: the context's, or the next if that would set it months before the act it follows.
  if (stated === undefined && context.notBefore !== undefined && extent({ ...first, year: yearFirst }).to < context.notBefore - 60 * 86400) {
    yearFirst++;
    yearLast++;
  }
  const [a, b] = [extent({ ...first, year: yearFirst }), extent({ ...last, year: yearLast })];
  let [from, to] = [a.from, b.to];
  if (/\band the day after\b/i.test(text)) to += 86400;
  let approximate = a.loose || b.loose || /\b(?:about|around|after|and after|onward|or soon)\b/i.test(text) || /^to\b/i.test(text.trim());
  const twoDays = atoms.length > 1 && b.from > a.from;
  // Hours refine a heading dated to the day; a looser one keeps its whole extent.
  const times = !a.loose && !b.loose ? timeAtoms(text) : [];
  if (times.length > 0) {
    const [t0, t1] = [times[0]!, times.at(-1)!];
    const open = /\b(?:from|after)\b/i.test(text.slice(0, t0.at)) && times.length === 1;
    const joined = /\band\b/i.test(text.slice(atoms[0]!.end, atoms.at(-1)!.at));
    from = a.from + t0.hours[0] * 3600;
    if (times.length === 1 && t0.instant && !open && !twoDays) {
      to = from;
      // "05:35 to H Hour": it ran on to a moment the heading does not give as an hour.
      if (/^\W*to\b/i.test(text.slice(t0.at).replace(/^\d{1,2}:\d{2}/, ''))) approximate = true;
    } else if (open) {
      to = b.to;
      approximate = true;
    }
    else {
      // The last hour falls on the last date; a stretch that runs past midnight has already crossed into it, unless the dates are a list ("12 and 15").
      const h = t1.instant ? t1.hours[0] : t1.hours[1];
      to = b.from + (twoDays && !joined && h > 24 ? h - 24 : h) * 3600;
      if (to < from) to += 86400;
    }
    if (times.some((t) => !t.exact)) approximate = true;
  }
  if (!(to >= from)) return undefined;
  return { from: spanMoment(from), to: spanMoment(to), ...(approximate && { approximate: true }) };
}
