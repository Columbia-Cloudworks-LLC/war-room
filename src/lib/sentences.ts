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
/** "U.S." or "J. E. B." before a capitalised word: initials, not a sentence end. */
const INITIALS_BEFORE = /(?:^|[\s("'])(?:[A-Z]\.\s?)+[A-Z]$/;

export function splitSentences(text: string): Sentence[] {
  const out: Sentence[] = [];
  const terminal = /[.!?]+["')\]]*\s*/g;
  let start = 0;
  let m: RegExpExecArray | null;
  while ((m = terminal.exec(text)) !== null) {
    const end = m.index + m[0].length;
    // A single full stop (not "!", "?" or an ellipsis) followed by a name or number.
    if (/^\.(?![.!?])/.test(m[0]) && /^[A-Z0-9]/.test(text.slice(end))) {
      const before = text.slice(start, m.index);
      const initial = /(?:^|[\s("'])[A-Z]$/.test(before) && /^[A-Z]\.\s/.test(text.slice(end));
      if (initial || ABBREVIATION_BEFORE.test(before) || INITIALS_BEFORE.test(before)) continue;
    }
    if (text.slice(start, end).trim().length > 0) out.push({ index: out.length, text: text.slice(start, end), start, end });
    start = end;
  }
  if (text.slice(start).trim().length > 0) out.push({ index: out.length, text: text.slice(start), start, end: text.length });
  return out;
}
