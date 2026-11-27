/**
 * Sentence splitting: the one unit that narration, transcript highlighting
 * and per-sentence staging (`BriefingNode.beats`) all count in. Pure and
 * dependency-free, so the validator can use it too.
 */
export interface Sentence {
  index: number;
  text: string;
  start: number; // char offset in the transcript
  end: number;
}

/**
 * Abbreviations that stand before a name or number, so their full stop never
 * ends a sentence ("Mont St. Jean", "Gen. Lee", "No. 3"). Keep in step with
 * the expansions in `speech.ts`.
 */
const NAME_ABBREVIATIONS = [
  'St', 'Ste', 'Mt', 'Ft', 'Mr', 'Mrs', 'Messrs', 'Dr', 'Rev', 'Hon', 'Gov', 'Prof',
  'Gen', 'Lt', 'Col', 'Capt', 'Maj', 'Sgt', 'Cpl', 'Pvt', 'Adm', 'Brig', 'Cmdr', 'Cdr', 'No', 'Nos',
] as const;

const ABBREVIATION_BEFORE = new RegExp(`(?:^|[\\s("'])(?:${NAME_ABBREVIATIONS.join('|')})$`);
/**
 * One initial inside a name ("George G. Meade", "Charles W. Sweeney"): a capital letter after a capitalised
 * word. A letter that names a thing ends its sentence all the same ("Army Group B. His word…"), so it is
 * not an initial after a noun that takes a letter, nor before a word that only ever opens a sentence.
 */
const NAME_BEFORE_INITIAL = /(?:^|[\s("'])(\p{Lu}[\p{L}'’-]+)\s[A-Z]$/u;
const LETTERED = new Set(['Group', 'Company', 'Battery', 'Troop', 'Platoon', 'Squadron', 'Flight', 'Force', 'Corps', 'Army', 'Division', 'Plan', 'Case', 'Operation', 'Beach', 'Sector', 'Section', 'Point', 'Hill', 'Zone', 'Route', 'Phase', 'Camp', 'Depot', 'Hut', 'Block', 'Vitamin', 'Type', 'Class', 'Mark', 'Exhibit', 'Appendix', 'Annex', 'Table', 'Map', 'Sheet']);
const OPENERS = /^(?:The|This|That|These|Those|There|Then|He|His|She|Her|It|Its|They|Their|We|Our|You|Your|I|In|At|On|By|From|To|Of|For|With|After|Before|When|If|But|And|So|As|A|An|No|Not|Nothing|Nobody)\b/;

/** "U.S." or "J. E. B." before a capitalised word: initials, not a sentence end. */
const INITIALS_BEFORE = /(?:^|[\s("'])(?:[A-Z]\.\s?)+[A-Z]$/;

export function splitSentences(text: string): Sentence[] {
  const out: Sentence[] = [];
  const terminal = /[.!?]+["')\]]*\s*/g;
  let start = 0;
  let m: RegExpExecArray | null;
  while ((m = terminal.exec(text)) !== null) {
    const end = m.index + m[0].length;
    // The point of a decimal figure ("1.1 million", "4.4 square miles") ends nothing.
    if (m[0] === '.' && /\d$/.test(text.slice(start, m.index)) && /^\d/.test(text.slice(end))) continue;
    // A single full stop (not "!", "?" or an ellipsis) followed by a name or number.
    if (/^\.(?![.!?])/.test(m[0]) && /^[A-Z0-9]/.test(text.slice(end))) {
      const before = text.slice(start, m.index);
      const initial = /(?:^|[\s("'])[A-Z]$/.test(before) && /^[A-Z]\.\s/.test(text.slice(end));
      const named = NAME_BEFORE_INITIAL.exec(before);
      const inName = !!named && !LETTERED.has(named[1]!) && /^\p{Lu}\p{Ll}/u.test(text.slice(end)) && !OPENERS.test(text.slice(end));
      if (initial || inName || ABBREVIATION_BEFORE.test(before) || INITIALS_BEFORE.test(before)) continue;
    }
    if (text.slice(start, end).trim().length > 0) out.push({ index: out.length, text: text.slice(start, end), start, end });
    start = end;
  }
  if (text.slice(start).trim().length > 0) out.push({ index: out.length, text: text.slice(start), start, end: text.length });
  return out;
}
