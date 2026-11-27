/**
 * Written form → spoken form, for text-to-speech only. The transcript on
 * screen stays exactly as authored (and as sourced); only what is handed to a
 * speech engine is rewritten. Pure and dependency-free: the browser's Web
 * Speech engine uses it, and so must any offline clip renderer, so that clips
 * and the fallback voice say the same words.
 *
 * Two jobs:
 *  - `toSpoken` expands abbreviations a speech engine misreads ("Mont St. Jean"
 *    is otherwise read "S-T", with a sentence break after it; so are the
 *    hyphenated "St-Laurent" and the dotless "Lt Cdr"), and reads a
 *    24-hour time written HH:MM the military way: "04:45" → "zero four,
 *    forty-five", "16:00" → "sixteen hundred".
 *    It also says a decimal figure in words ("1.1 million" → "1 point 1 million") and speaks an initial
 *    inside a name as the bare letter ("George G. Meade" → "George G Meade"), since engines take
 *    either full stop for the end of a sentence. `splitSentences` keeps both inside one sentence.
 *  - `speechHazards` finds wording that has no reliable spoken form and must be
 *    rewritten in the transcript itself. A single-letter unit designation is
 *    the main case: "Company A" comes out as "company uh". Write what the
 *    speaker would have said, which depends on the era and the service: US
 *    forces from 1941 used the Joint Army/Navy phonetic alphabet (`JAN_PHONETIC`),
 *    so "Able Company", "Item Company". The modern NATO alphabet (Alfa, Bravo)
 *    dates from the 1950s and is wrong for the Second World War. For an era
 *    without a phonetic alphabet, reword. The other case is a 24-hour time
 *    written as four bare digits ("at 0445"), which engines read as a number
 *    and which cannot be told from a year ("1600"): write it HH:MM ("04:45").
 *    Last, any abbreviation `toSpoken` could not expand ("the Gen.-in-chief").
 */

/** Joint Army/Navy phonetic alphabet, in US service 1941–1956. */
const JAN_PHONETIC: Readonly<Record<string, string>> = {
  A: 'Able', B: 'Baker', C: 'Charlie', D: 'Dog', E: 'Easy', F: 'Fox', G: 'George', H: 'How', I: 'Item',
  J: 'Jig', K: 'King', L: 'Love', M: 'Mike', N: 'Nan', O: 'Oboe', P: 'Peter', Q: 'Queen', R: 'Roger',
  S: 'Sugar', T: 'Tare', U: 'Uncle', V: 'Victor', W: 'William', X: 'X-ray', Y: 'Yoke', Z: 'Zebra',
};

/** Abbreviations standing before a name or number (see `NAME_ABBREVIATIONS` in sentences.ts). */
const BEFORE_NAME: Readonly<Record<string, string>> = {
  St: 'Saint', Ste: 'Sainte', Mt: 'Mount', Ft: 'Fort', Dr: 'Doctor', Rev: 'Reverend', Hon: 'Honourable',
  Gov: 'Governor', Prof: 'Professor', Gen: 'General', Lt: 'Lieutenant', Col: 'Colonel', Capt: 'Captain',
  Maj: 'Major', Sgt: 'Sergeant', Cpl: 'Corporal', Pvt: 'Private', Adm: 'Admiral', Brig: 'Brigadier',
  Cmdr: 'Commander', Cdr: 'Commander',
};

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];

/** 0–59 in words; below ten as "zero n", the way a two-digit clock field is read. */
function twoDigits(n: number): string {
  if (n < 10) return `zero ${ONES[n]}`;
  if (n < 20) return ONES[n]!;
  const t = TENS[Math.floor(n / 10)]!;
  return n % 10 ? `${t}-${ONES[n % 10]}` : t;
}

/**
 * A 24-hour time, HH:MM with a two-digit hour, not followed by a.m./p.m.
 * (a 12-hour "4:45 a.m." is left for the engine, which reads it well).
 */
const MILITARY_TIME = /\b([01]\d|2[0-3]):([0-5]\d)\b(?!\s*[ap]\.?m\b)/gi;

/** "04:45" → "zero four, forty-five"; "16:00" → "sixteen hundred"; "00:00" → "zero zero hundred". */
function militaryTimeSpoken(hh: number, mm: number): string {
  return mm === 0 ? `${twoDigits(hh)} hundred` : `${twoDigits(hh)}, ${twoDigits(mm)}`;
}

/**
 * An abbreviation and whatever joins it to the next word: a full stop
 * ("St. Jean"), a hyphen as in French place names ("St-Laurent"), both
 * ("Brig.-Gen."), or only a space ("Lt Cdr"). The last capture peeks at the
 * character that follows, which decides whether a name comes next.
 */
const ABBREVIATION = new RegExp(String.raw`\b(${Object.keys(BEFORE_NAME).join('|')})\b(\.-|[.-])?(\s*)(?=(\S?))`, 'g');

/** An abbreviation `toSpoken` left as it was: joined to a word it did not recognise as a name. */
const LEFTOVER_ABBREVIATION = new RegExp(String.raw`\b(${Object.keys(BEFORE_NAME).join('|')})\b(?:\.-|[.-])\S*`, 'g');

/** A decimal figure: "1.1" → "1 point 1", "2.25" → "2 point 2 5". Not a dotted date or reference ("8.505.2"). */
const DECIMAL = /(?<![\d.])(\d+)\.(\d+)(?![\d]*\.\d)/g;
/**
 * An initial inside a name, written with its full stop and a space ("George G. Meade", "L. E. G. Oates"):
 * engines stop at the full stop as if the sentence had ended, so it is spoken as the bare letter. A dotted
 * abbreviation without spaces ("U.S.") is left for the engine, which reads it well.
 */
const INITIAL = /(?<![\p{L}.])([A-Z])\.(?=\s+\p{Lu})/gu;

export function toSpoken(text: string): string {
  return (
    text
      .replace(DECIMAL, (_m, whole: string, part: string) => `${whole} point ${part.split('').join(' ')}`)
      .replace(INITIAL, '$1')
      .replace(MILITARY_TIME, (_m, hh: string, mm: string) => militaryTimeSpoken(Number(hh), Number(mm)))
      // "No. 3" → "Number 3"; "No." before anything else is left alone.
      .replace(/\bNos?\.\s?(?=\d)/g, (m) => (m.startsWith('Nos') ? 'Numbers ' : 'Number '))
      .replace(ABBREVIATION, (m, abbr: string, punct: string | undefined, space: string, next: string) => {
        if (/\p{Lu}/u.test(next)) {
          // "St-Laurent" → "Saint-Laurent", "Brig.-Gen." → "Brigadier-General".
          if (punct?.endsWith('-')) return space ? m : `${BEFORE_NAME[abbr]}-`;
          // "St. Jean" → "Saint Jean"; British dotless "Lt Cdr Smith" → "Lieutenant Commander Smith".
          return `${BEFORE_NAME[abbr]}${space || ' '}`;
        }
        // "Main St." (no name after it) → "Main Street."
        if (abbr === 'St' && punct === '.') return `Street.${space}`;
        return m;
      })
  );
}

/** Unit nouns that, followed by a lone letter, make a designation no engine reads right. */
const LETTER_DESIGNATION = /\b(Company|Battery|Troop|Platoon)\s+([A-Z])\b(?![.'’]\w)/g;

/**
 * A 24-hour time written as four bare digits. A leading zero ("0445") is always
 * a time; otherwise only where the wording around it makes it one ("at 1600",
 * "1500 this afternoon", "1800 hours"), since "in 1600" is a year.
 */
const BARE_TIME = new RegExp(
  [
    String.raw`\b0\d[0-5]\d\b(?![.,]\d)`,
    String.raw`\bat\s+(?:about\s+)?(?:[01]\d|2[0-3])[0-5]\d\b(?![.,]\d)`,
    String.raw`\b(?:[01]\d|2[0-3])[0-5]\d\s+(?:hours?\b|this\s+(?:morning|afternoon|evening)|tonight|tomorrow|today|next\s+(?:morning|day)|on\s+the\s+\w+(?:th|st|nd|rd)\b)`,
  ].join('|'),
  'g',
);

export interface SpeechHazard {
  text: string;
  advice: string;
}

/** Wording in a transcript that speech engines cannot be trusted to read. */
export function speechHazards(text: string): SpeechHazard[] {
  const out: SpeechHazard[] = [];
  for (const m of text.matchAll(LETTER_DESIGNATION)) {
    const [whole, noun, letter] = m as unknown as [string, string, string];
    out.push({
      text: whole,
      advice: `write the period's spoken name (US 1941–56: "${JAN_PHONETIC[letter]} ${noun}"; not NATO "Alfa/Bravo") or reword`,
    });
  }
  for (const m of text.matchAll(BARE_TIME)) {
    out.push({ text: m[0], advice: 'write a 24-hour time as HH:MM ("04:45", "16:00") so it is read as a time' });
  }
  for (const m of toSpoken(text).matchAll(LEFTOVER_ABBREVIATION)) {
    const abbr = m[1]!;
    out.push({ text: m[0], advice: `"${abbr}" would be spelled out letter by letter: write "${BEFORE_NAME[abbr]}" in full` });
  }
  return out;
}
