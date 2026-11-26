import {
  ADVISOR_ROLES,
  ageBand,
  AGE_BANDS,
  type AdvisorProfile,
  type AdvisorRole,
  type Casting,
  type CastingDirector,
  type FactionBriefing,
  type VoiceProfile,
} from '../types/briefing';

/**
 * The repertory company. Casting matches each advisor's `speaker` (gender,
 * accent, age) to these, so the pool needs enough of each kind for the
 * briefings in the corpus: two Scots in one room need two Scottish voices.
 *
 * Web Speech: `webSpeechHints` name system voices of the right gender and
 * accent, in preference order (macOS, Windows/Edge, Chrome). Men stay at or
 * below pitch 1.0, and older voices speak lower and slower; raising the pitch
 * of a man's voice makes it sound like a boy. Browsers rarely ship regional
 * British voices, so a Scot falls back to a British voice of the same gender.
 *
 * Hosted TTS: `providerVoiceIds.openai` are OpenAI voice names of the right
 * gender; `direction` carries accent and age as instructions. ElevenLabs ids
 * are account-specific, so fill those in when you wire up clip rendering.
 */
const GB_MALE = ['Daniel', 'Arthur', 'George', 'Google UK English Male', 'Microsoft Ryan', 'Microsoft Thomas', 'Microsoft Elliot', 'Microsoft Ethan', 'Microsoft Noah', 'Microsoft Oliver'];
const GB_FEMALE = ['Serena', 'Kate', 'Martha', 'Google UK English Female', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Hazel', 'Microsoft Olivia', 'Microsoft Hollie'];
const AU_MALE = ['Lee', 'Gordon', 'Microsoft William', 'Microsoft Darren', 'Microsoft Duncan', 'Microsoft Ken', 'Microsoft Neil', 'Microsoft Tim', 'Microsoft James'];
const US_MALE = ['Fred', 'Alex', 'Tom', 'Evan', 'Aaron', 'Google US English', 'Microsoft Guy', 'Microsoft Davis', 'Microsoft Christopher', 'Microsoft Eric', 'Microsoft Roger', 'Microsoft Steffan', 'Microsoft Andrew', 'Microsoft Brian', 'Microsoft David'];
const US_FEMALE = ['Samantha', 'Allison', 'Ava', 'Susan', 'Microsoft Jenny', 'Microsoft Aria', 'Microsoft Michelle', 'Microsoft Emma', 'Microsoft Zira'];
/** Put the given names first, keeping the rest of the list as fallbacks. */
const prefer = (first: string[], rest: string[]) => [...first, ...rest.filter((h) => !first.includes(h))];

const VOICE_POOL: readonly VoiceProfile[] = [
  // England
  { voiceId: 'gb-ashdown', displayName: 'Ashdown', accent: 'en-GB', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.74, rate: 0.88,
    direction: 'An Englishman of about sixty with a clipped, measured received-pronunciation accent, a senior officer: low, unhurried and dry.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'gb-penrose', displayName: 'Penrose', accent: 'en-GB', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.92, rate: 0.96,
    direction: 'An Englishman in his late forties or fifties with a received-pronunciation accent, a staff officer: brisk, precise, matter-of-fact.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'fable' } },
  { voiceId: 'gb-hartwell', displayName: 'Hartwell', accent: 'en-GB', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.84, rate: 0.94,
    direction: 'An Englishman in his forties or fifties with a received-pronunciation accent: deep, steady and businesslike.',
    webSpeechHints: prefer(['George', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'gb-wetherby', displayName: 'Wetherby', accent: 'en-GB', gender: 'FEMALE', ageBand: 'MIDDLE', register: 'MID', pitch: 1.0, rate: 0.96,
    direction: 'An Englishwoman in her thirties or forties with a received-pronunciation accent: composed and exact.',
    webSpeechHints: prefer(['Serena', 'Microsoft Sonia', 'Google UK English Female'], GB_FEMALE), providerVoiceIds: { openai: 'sage' } },
  { voiceId: 'gb-linton', displayName: 'Linton', accent: 'en-GB', gender: 'FEMALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.04, rate: 1.0,
    direction: 'A young Englishwoman in her twenties with a received-pronunciation accent: quick and clear.',
    webSpeechHints: prefer(['Kate', 'Microsoft Libby', 'Google UK English Female'], GB_FEMALE), providerVoiceIds: { openai: 'coral' } },
  // Scotland
  { voiceId: 'gb-calder', displayName: 'Calder', accent: 'en-GB-scotland', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.94, rate: 0.95,
    direction: 'A Scotsman in his early forties from the Lothians with a soft, educated Scottish accent: careful, earnest and plain-spoken.',
    webSpeechHints: prefer(['Microsoft Ryan', 'Daniel', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
  { voiceId: 'gb-strathmore', displayName: 'Strathmore', accent: 'en-GB-scotland', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.82, rate: 0.93,
    direction: 'A Scotsman in his forties from the east coast with a light, educated Scottish accent overlaid with army formality: low and deliberate.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'gb-kinross', displayName: 'Kinross', accent: 'en-GB-scotland', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A Scotsman of about sixty with an educated Scottish accent: gravelly, slow and authoritative.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  // United States
  { voiceId: 'us-harlan', displayName: 'Harlan', accent: 'en-US', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.9,
    direction: 'An American man of about sixty with a general American accent, a senior officer: low, plain and unhurried.',
    webSpeechHints: prefer(['Fred', 'Microsoft Guy', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'us-prescott', displayName: 'Prescott', accent: 'en-US', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.94, rate: 0.98,
    direction: 'An American man in his forties or fifties with a general American accent, a staff officer: crisp and direct.',
    webSpeechHints: prefer(['Tom', 'Microsoft Davis', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'us-quincy', displayName: 'Quincy', accent: 'en-US', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.0, rate: 1.03,
    direction: 'A young American man in his late twenties with a general American accent: energetic and quick.',
    webSpeechHints: prefer(['Evan', 'Microsoft Andrew', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'verse' } },
  // United States, Southern. Browsers ship no Southern voices, so Web Speech falls back to a general American one.
  { voiceId: 'us-ravenel', displayName: 'Ravenel', accent: 'en-US-south', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.8, rate: 0.9,
    direction: 'An American man in his forties from the South with a slow Southern drawl: deep, blunt and deliberate.',
    webSpeechHints: prefer(['Fred', 'Microsoft Guy', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'us-tolliver', displayName: 'Tolliver', accent: 'en-US-south', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.92, rate: 0.95,
    direction: 'An American man in his thirties or forties from the South with a soft, educated Southern accent: courteous, precise and confident.',
    webSpeechHints: prefer(['Tom', 'Microsoft Davis', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'us-mercer', displayName: 'Mercer', accent: 'en-US-south', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.86, rate: 0.9,
    direction: 'An American man in his fifties from the South with an old-fashioned Southern accent: grave, measured and a little formal.',
    webSpeechHints: prefer(['Alex', 'Microsoft Christopher', 'Google US English'], US_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'us-delacey', displayName: 'Delacey', accent: 'en-US', gender: 'FEMALE', ageBand: 'MIDDLE', register: 'MID', pitch: 1.0, rate: 0.97,
    direction: 'An American woman in her thirties or forties with a general American accent: calm and authoritative.',
    webSpeechHints: prefer(['Allison', 'Microsoft Jenny', 'Samantha'], US_FEMALE), providerVoiceIds: { openai: 'nova' } },
  // Australia. A machine with no en-AU system voice falls back to another English man's voice.
  { voiceId: 'au-meldrum', displayName: 'Meldrum', accent: 'en-AU', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.9, rate: 0.96,
    direction: 'An Australian regular officer in his forties with an educated, lightly clipped Australian accent of the 1930s: level, exact and entirely serious.',
    webSpeechHints: prefer(['Lee', 'Microsoft William'], [...AU_MALE, ...GB_MALE]), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'au-carmody', displayName: 'Carmody', accent: 'en-AU', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.78, rate: 0.9,
    direction: 'An Australian man in his sixties from the country, a farmer turned statesman, with a broad but dignified Australian accent: slow, warm and stubborn.',
    webSpeechHints: prefer(['Gordon', 'Microsoft Duncan'], [...AU_MALE, ...GB_MALE]), providerVoiceIds: { openai: 'onyx' } },
  // Continental officers, whose reports are narrated in English: `en-FR` and
  // `en-DE` mean English spoken with that accent. Browsers have no such system
  // voice, so Web Speech falls back to an English one; hosted TTS takes the
  // accent from `direction`.
  { voiceId: 'fr-marchand', displayName: 'Marchand', accent: 'en-FR', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.82, rate: 0.93,
    direction: 'A Frenchman in his forties speaking fluent English with a marked French accent, a senior soldier: deep, blunt and deliberate.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'fr-lefort', displayName: 'Lefort', accent: 'en-FR', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.92, rate: 0.97,
    direction: 'A Frenchman of about forty speaking fluent English with a French accent, a general officer: quick, dry and precise.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'fr-vauclair', displayName: 'Vauclair', accent: 'en-FR', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.88, rate: 0.92,
    direction: 'A Frenchman in his early forties speaking careful English with a French accent: grave, modest and exact.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'fr-delorme', displayName: 'Delorme', accent: 'en-FR', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.0, rate: 1.02,
    direction: 'A Frenchman of about thirty speaking fluent English with a French accent: confident, eager and a little hasty.',
    webSpeechHints: prefer(['Microsoft Oliver', 'Arthur', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'verse' } },
  { voiceId: 'de-brandt', displayName: 'Brandt', accent: 'en-DE', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.84, rate: 0.93,
    direction: 'A Prussian staff officer of about forty speaking correct, formal English with a German accent: methodical and measured.',
    webSpeechHints: prefer(['Microsoft Thomas', 'George', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
  { voiceId: 'de-falkenberg', displayName: 'Falkenberg', accent: 'en-DE', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A German general of the old school in his late fifties speaking formal English with a German accent: low, reserved and careful.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'de-reinhardt', displayName: 'Reinhardt', accent: 'en-DE', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.93, rate: 0.98,
    direction: 'A German general staff officer of about fifty speaking precise, schoolmasterly English with a German accent: dry, exact and a little sharp.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'de-lindner', displayName: 'Lindner', accent: 'en-DE', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.89, rate: 1.0,
    direction: 'A German official in his mid-forties speaking fluent English with a German accent: assured, emphatic and impatient of doubt.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  // Japanese officers, narrated in English: `en-JP` is English spoken with a Japanese accent
  // (see the note on `en-FR` above for how Web Speech and hosted TTS treat it).
  { voiceId: 'jp-arisaka', displayName: 'Arisaka', accent: 'en-JP', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A Japanese flag officer in his late fifties speaking formal, careful English with a Japanese accent: low, restrained and grave.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'jp-kuroda', displayName: 'Kuroda', accent: 'en-JP', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.84, rate: 0.93,
    direction: 'A Japanese general officer of about fifty speaking correct English with a Japanese accent: deep, deliberate and formal.',
    webSpeechHints: prefer(['George', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'jp-shimada', displayName: 'Shimada', accent: 'en-JP', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.93, rate: 0.97,
    direction: 'A Japanese staff officer in his forties speaking fluent, precise English with a Japanese accent: brisk, exact and deferential.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'jp-nomura', displayName: 'Nomura', accent: 'en-JP', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.0, rate: 1.02,
    direction: 'A Japanese officer of about thirty speaking quick, clipped English with a Japanese accent: eager and confident.',
    webSpeechHints: prefer(['Microsoft Oliver', 'Arthur', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'verse' } },
  { voiceId: 'gb-farleigh', displayName: 'Farleigh', accent: 'en-GB', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 0.99, rate: 1.01,
    direction: 'An Englishman of about thirty with a received-pronunciation accent, a junior officer: clear, steady and a little formal.',
    webSpeechHints: prefer(['Microsoft Oliver', 'Microsoft Ethan', 'Daniel', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'verse' } },
  // Ireland (browsers rarely ship an Irish voice, so Web Speech falls back to a British one)
  { voiceId: 'ie-kinsella', displayName: 'Kinsella', accent: 'en-IE', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 0.98, rate: 1.0,
    direction: 'An Irishman in his early thirties from Dublin with a soft, educated Irish accent, an army surgeon: calm, observant and exact.',
    webSpeechHints: prefer(['Microsoft Connor', 'Daniel', 'Microsoft Ryan'], GB_MALE), providerVoiceIds: { openai: 'verse' } },
  // Zulu commanders, narrated in English: `en-ZA` here is English spoken with a Zulu accent
  // (see the note on `en-FR` above for how Web Speech and hosted TTS treat it).
  { voiceId: 'za-mkhize', displayName: 'Mkhize', accent: 'en-ZA', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.84, rate: 0.92,
    direction: 'A Zulu commander of about fifty speaking clear, formal English with a Zulu accent: deep, composed and deliberate.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'za-ndlovu', displayName: 'Ndlovu', accent: 'en-ZA', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A Zulu elder and royal counsellor of about sixty speaking measured English with a Zulu accent: low, grave and unhurried.',
    webSpeechHints: prefer(['Microsoft Thomas', 'George', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
  // Soviet commanders and officials, narrated in English: `en-RU` is English spoken with a Russian accent
  // (see the note on `en-FR` above for how Web Speech and hosted TTS treat it).
  { voiceId: 'ru-sokolov', displayName: 'Sokolov', accent: 'en-RU', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.82, rate: 0.92,
    direction: 'A Soviet general in his late forties speaking correct English with a Russian accent: deep, blunt and unhurried.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'ru-voronin', displayName: 'Voronin', accent: 'en-RU', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.92, rate: 0.97,
    direction: 'A Soviet general staff officer of about forty-five speaking fluent, careful English with a Russian accent: even, exact and courteous.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'ru-melnikov', displayName: 'Melnikov', accent: 'en-RU', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.88, rate: 1.0,
    direction: 'A Soviet party official in his late thirties or forties speaking plain English with a Russian accent: energetic, practical and direct.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'ru-zhdanko', displayName: 'Zhdanko', accent: 'en-RU', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.77, rate: 0.89,
    direction: 'A Soviet marshal or senior commissar in his fifties speaking formal English with a Russian accent: low, heavy and deliberate.',
    webSpeechHints: prefer(['Microsoft Thomas', 'George', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
  // Mongol commanders of the thirteenth century, narrated in English: `en-MN` is English spoken with a
  // Mongolian accent (see the note on `en-FR` above for how Web Speech and hosted TTS treat it).
  { voiceId: 'mn-batbayar', displayName: 'Batbayar', accent: 'en-MN', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.83, rate: 0.92,
    direction: 'A Mongol commander in his early forties speaking plain, direct English with a Mongolian accent: deep, sure and sparing of words.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'mn-ganzorig', displayName: 'Ganzorig', accent: 'en-MN', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.92, rate: 0.97,
    direction: 'A Mongol officer of about forty speaking clear English with a Mongolian accent: level, watchful and exact.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'mn-temuulen', displayName: 'Temuulen', accent: 'en-MN', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.0, rate: 1.02,
    direction: 'A Mongol officer of about thirty speaking quick English with a Mongolian accent: keen and confident.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'mn-dorj', displayName: 'Dorj', accent: 'en-MN', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A Mongol elder of about sixty speaking measured English with a Mongolian accent: low, grave and unhurried.',
    webSpeechHints: prefer(['Microsoft Thomas', 'George', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
  // Officers and ministers of the Jurchen Jin state (Jurchen, Khitan and Han), narrated in English:
  // `en-CN` here is English spoken with a north Chinese accent, a staging convention and not a claim
  // about the languages they spoke.
  { voiceId: 'cn-liang', displayName: 'Liang', accent: 'en-CN', gender: 'MALE', ageBand: 'MIDDLE', register: 'LOW', pitch: 0.84, rate: 0.92,
    direction: 'A senior officer of a north Chinese court in his late forties speaking formal English with a Chinese accent: deep, guarded and deliberate.',
    webSpeechHints: prefer(['George', 'Microsoft Thomas', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'onyx' } },
  { voiceId: 'cn-shen', displayName: 'Shen', accent: 'en-CN', gender: 'MALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.93, rate: 0.97,
    direction: 'A frontier officer of about forty speaking correct English with a Chinese accent: brisk, blunt and practical.',
    webSpeechHints: prefer(['Arthur', 'Microsoft Ryan', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'echo' } },
  { voiceId: 'cn-wei', displayName: 'Wei', accent: 'en-CN', gender: 'MALE', ageBand: 'YOUNG', register: 'MID', pitch: 1.0, rate: 1.02,
    direction: 'A young officer of about thirty speaking quick English with a Chinese accent: earnest and urgent.',
    webSpeechHints: prefer(['Daniel', 'Microsoft Elliot', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ash' } },
  { voiceId: 'cn-gao', displayName: 'Gao', accent: 'en-CN', gender: 'MALE', ageBand: 'SENIOR', register: 'LOW', pitch: 0.76, rate: 0.88,
    direction: 'A minister of about sixty speaking formal, careful English with a Chinese accent: low, dry and precise.',
    webSpeechHints: prefer(['Microsoft Thomas', 'George', 'Google UK English Male'], GB_MALE), providerVoiceIds: { openai: 'ballad' } },
];

/** FNV-1a, 32-bit. Stable across runtimes, unlike anything Math.random-based. */
function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32: small, fast, well-distributed seeded PRNG. */
function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function accentMatches(voiceAccent: string, pool: string[]): boolean {
  if (pool.length === 0) return true;
  const v = voiceAccent.toLowerCase();
  return pool.some((tag) => {
    const t = tag.toLowerCase();
    return v === t || v.startsWith(`${t}-`) || t.startsWith(`${v}-`);
  });
}

const language = (tag: string) => tag.toLowerCase().split('-')[0]!;

/**
 * 3 same accent; 2 the voice is the broader form of the speaker's (en-GB for
 * en-GB-scotland); 1 the voice is a narrower variety (en-GB-scotland for
 * en-GB); 0 same language only.
 */
function accentScore(voice: string, speaker: string): number {
  const v = voice.toLowerCase();
  const s = speaker.toLowerCase();
  if (v === s) return 3;
  if (s.startsWith(`${v}-`)) return 2;
  if (v.startsWith(`${s}-`)) return 1;
  return 0;
}

function ageScore(voice: VoiceProfile, age: number): number {
  return 2 - Math.abs(AGE_BANDS.indexOf(voice.ageBand) - AGE_BANDS.indexOf(ageBand(age)));
}

/** Accent outweighs age: a Scot should sound Scottish before sounding exactly forty-three. */
function fit(voice: VoiceProfile, advisor: AdvisorProfile): number {
  return accentScore(voice.accent, advisor.speaker.accent) * 3 + Math.max(0, ageScore(voice, advisor.speaker.age)) * 2;
}

function createCastingDirector(pool: readonly VoiceProfile[] = VOICE_POOL): CastingDirector {
  return {
    cast({ briefingId, accentPool, advisors }) {
      // Canonical role order, so the result does not depend on corpus ordering.
      const byRole = new Map(advisors.map((a) => [a.role, a]));
      const cast: AdvisorProfile[] = ADVISOR_ROLES.flatMap((r) => byRole.get(r) ?? []);

      // Seeded Fisher–Yates over a voiceId-sorted copy: the tiebreak between equally good voices.
      const deck = pool.filter((v) => accentMatches(v.accent, accentPool)).sort((a, b) => a.voiceId.localeCompare(b.voiceId));
      const rand = seededRandom(hashSeed(briefingId));
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const a = deck[i]!;
        deck[i] = deck[j]!;
        deck[j] = a;
      }

      // Hard constraints: same gender, same language. Everything else is scored.
      const candidates = cast.map((adv) => {
        const ok = deck.filter((v) => v.gender === adv.speaker.gender && language(v.accent) === language(adv.speaker.accent));
        if (ok.length === 0)
          throw new Error(
            `CastingDirector: no ${adv.speaker.gender.toLowerCase()} ${language(adv.speaker.accent)} voice in accentPool [${accentPool.join(', ')}] for ${adv.role} (${adv.name}). Add one to VOICE_POOL.`,
          );
        return ok;
      });

      // Best total fit over every assignment of distinct voices. At most four
      // advisors, so exhaustive search is cheap; ties keep the earliest in deck order.
      let best: VoiceProfile[] | null = null;
      let bestScore = -1;
      const chosen: VoiceProfile[] = [];
      const used = new Set<string>();
      const search = (i: number, score: number) => {
        if (i === cast.length) {
          if (score > bestScore) {
            bestScore = score;
            best = [...chosen];
          }
          return;
        }
        for (const v of candidates[i]!) {
          if (used.has(v.voiceId)) continue;
          used.add(v.voiceId);
          chosen.push(v);
          search(i + 1, score + fit(v, cast[i]!));
          chosen.pop();
          used.delete(v.voiceId);
        }
      };
      search(0, 0);
      const picked: VoiceProfile[] | null = best;
      if (!picked) {
        throw new Error(
          `CastingDirector: not enough distinct voices to cast ${cast.map((a) => `${a.role} (${a.speaker.gender} ${a.speaker.accent})`).join(', ')}. Add voices to VOICE_POOL.`,
        );
      }

      const casting: Casting = {};
      cast.forEach((adv, i) => {
        casting[adv.role as AdvisorRole] = picked[i]!;
      });
      return casting;
    },
  };
}

export const castingDirector = createCastingDirector();

/**
 * The storyteller of the replay: one voice that is nobody in the room. A
 * woman's, so that it is never mistaken for an advisor's (almost all of whom
 * are men), British or American as the briefing's own voices are. Kept out of
 * `VOICE_POOL`, so casting the advisors is unaffected.
 */
const STORYTELLERS: Record<'GB' | 'US', VoiceProfile> = {
  GB: { voiceId: 'story-gb', displayName: 'The storyteller', accent: 'en-GB', gender: 'FEMALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.96, rate: 1.0,
    direction: 'An Englishwoman in her forties narrating a documentary: warm, unhurried authority, with a storyteller\'s sense of pace.',
    webSpeechHints: prefer(['Microsoft Sonia', 'Serena', 'Google UK English Female'], GB_FEMALE), providerVoiceIds: { openai: 'sage' } },
  US: { voiceId: 'story-us', displayName: 'The storyteller', accent: 'en-US', gender: 'FEMALE', ageBand: 'MIDDLE', register: 'MID', pitch: 0.96, rate: 1.0,
    direction: 'An American woman in her forties narrating a documentary: warm, unhurried authority, with a storyteller\'s sense of pace.',
    webSpeechHints: prefer(['Microsoft Ava', 'Microsoft Jenny', 'Samantha', 'Ava'], US_FEMALE), providerVoiceIds: { openai: 'coral' } },
};

/** Deterministic: American where the briefing's voices are, British everywhere else. */
export function storytellerFor({ accentPool }: Pick<FactionBriefing, 'accentPool'>): VoiceProfile {
  return STORYTELLERS[accentPool.some((t) => t.toLowerCase().startsWith('en-us')) ? 'US' : 'GB'];
}
