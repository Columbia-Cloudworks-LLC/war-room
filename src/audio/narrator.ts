import type { Sentence } from '../lib/sentences';
import { toSpoken } from '../lib/speech';
import type { AdvisorRole, Casting, VoiceProfile } from '../types/briefing';

export { splitSentences } from '../lib/sentences';

/**
 * Narration is a chain of engines tried in order. Today:
 *   1. ClipEngine     pre-rendered clips on R2/S3 (only if VITE_AUDIO_BASE_URL is set)
 *   2. WebSpeechEngine the browser's built-in voices
 * To add ElevenLabs/OpenAI at runtime, implement NarrationEngine and put it
 * first in the chain; implement `prefetch` to start generation on hover. The preferred route is still offline rendering into the
 * clip bucket, so that no API key ever reaches the browser. Whatever renders
 * clips must speak `toSpoken(sentence.text)` (lib/speech.ts), as Web Speech does.
 */

// The three types below are the contract a new TTS backend implements (see README, "Narration").
// fallow-ignore-next-line unused-type
export interface NarrationRequest {
  briefingId: string;
  nodeId: string;
  /** NARRATOR: the replay's storyteller, who is no advisor. */
  role: AdvisorRole | 'NARRATOR';
  voice: VoiceProfile;
  sentences: Sentence[];
}

// fallow-ignore-next-line unused-type
export interface NarrationCallbacks {
  onSentence(index: number, duration?: number): void;
  onWord?(index: number, fraction: number): void;
  onEnd(): void;
}

// fallow-ignore-next-line unused-type
export interface NarrationEngine {
  readonly id: string;
  /** Resolve false to pass the request to the next engine in the chain. */
  speak(req: NarrationRequest, cb: NarrationCallbacks): Promise<boolean>;
  /**
   * Optional warm-up, called on intent (hover, focus, touch) before `speak`.
   * Fetch or generate the audio so the handoff is instant. Must be cheap to
   * call repeatedly for the same request, and must never start playback.
   */
  prefetch?(req: NarrationRequest): void;
  stop(): void;
}

/** Where a pre-rendered clip lives. One clip per node per voice. */
function clipUrl(baseUrl: string, req: Pick<NarrationRequest, 'briefingId' | 'nodeId' | 'voice'>): string {
  return `${baseUrl.replace(/\/+$/, '')}/${req.briefingId}/${req.nodeId}.${req.voice.voiceId}.mp3`;
}

/** Preloaded clips kept ready to play. Small: one node's anchors at a time. */
const PRELOAD_LIMIT = 8;

class ClipEngine implements NarrationEngine {
  readonly id = 'clip';
  private audio: HTMLAudioElement | null = null;
  private missing = new Set<string>();
  private preloaded = new Map<string, { audio: HTMLAudioElement; release: AbortController }>();

  constructor(private baseUrl: string) {}

  prefetch(req: NarrationRequest): void {
    const url = clipUrl(this.baseUrl, req);
    if (this.missing.has(url)) return;
    const hit = this.preloaded.get(url);
    if (hit) {
      // Refresh recency so it outlives older preloads.
      this.preloaded.delete(url);
      this.preloaded.set(url, hit);
      return;
    }
    const audio = new Audio();
    const release = new AbortController();
    audio.preload = 'auto';
    // A 404 found now means speak() can fall through to Web Speech without waiting.
    audio.addEventListener(
      'error',
      () => {
        this.missing.add(url);
        this.preloaded.delete(url);
      },
      { signal: release.signal },
    );
    audio.src = url;
    audio.load();
    this.preloaded.set(url, { audio, release });
    for (const [oldUrl, old] of this.preloaded) {
      if (this.preloaded.size <= PRELOAD_LIMIT) break;
      this.drop(oldUrl, old);
    }
  }

  private drop(url: string, entry: { audio: HTMLAudioElement; release: AbortController }) {
    entry.release.abort();
    entry.audio.removeAttribute('src');
    entry.audio.load(); // cancels the download
    this.preloaded.delete(url);
  }

  /** Hand over a preloaded element (it now belongs to playback), or a fresh one. */
  private take(url: string): HTMLAudioElement {
    const hit = this.preloaded.get(url);
    if (!hit) return new Audio(url);
    hit.release.abort();
    this.preloaded.delete(url);
    return hit.audio;
  }

  speak(req: NarrationRequest, cb: NarrationCallbacks): Promise<boolean> {
    const url = clipUrl(this.baseUrl, req);
    if (this.missing.has(url)) return Promise.resolve(false);

    return new Promise((resolve) => {
      const audio = this.take(url);
      this.audio = audio;
      let started = false;
      const total = req.sentences.at(-1)?.end ?? 1;

      audio.addEventListener('timeupdate', () => {
        // Without word timings, place the highlight by share of characters.
        if (!audio.duration) return;
        const at = (audio.currentTime / audio.duration) * total;
        const s = req.sentences.find((x) => at < x.end) ?? req.sentences.at(-1);
        if (s) cb.onSentence(s.index);
      });
      audio.addEventListener('ended', () => cb.onEnd());
      audio.addEventListener('error', () => {
        if (!started) {
          this.missing.add(url);
          resolve(false);
        } else cb.onEnd();
      });
      audio.play().then(
        () => {
          started = true;
          resolve(true);
        },
        () => {
          this.missing.add(url);
          resolve(false);
        },
      );
    });
  }

  stop(): void {
    this.audio?.pause();
    this.audio = null;
  }
}

/**
 * System voices do not report gender or age, so tell them apart by name.
 * Covers the stock English voices of macOS/iOS, Windows/Edge and Chrome
 * (whose "Google US English" names no gender and is a woman's voice).
 */
const FEMALE_VOICES = /\b(female|woman|google us english|samantha|victoria|karen|moira|tessa|fiona|kate|serena|martha|stephanie|hazel|susan|libby|sonia|maisie|abbi|bella|hollie|olivia|jenny|aria|ava|allison|zira|catherine|natasha|emma|michelle|nancy|joanna|salli|kimberly|ivy|amy|ana|clara|emily|sara|veena|isha|neerja|heera|zoe|nicky|siri female)\b/i;
const MALE_VOICES = /\b(male|man|daniel|george|arthur|oliver|ryan|thomas|elliot|ethan|noah|alex|fred|tom|evan|aaron|guy|davis|christopher|eric|roger|steffan|andrew|brian|david|mark|james|gordon|lee|rishi|prabhat|ravi|william|liam|connor|siri male)\b/i;
/** Child voices (Edge ships several British ones): never right for a staff officer. */
const CHILD_VOICES = /\b(maisie|bella|alfie|ana|ivy|junior|kid|child)\b/i;

function systemVoiceGender(name: string): 'MALE' | 'FEMALE' | null {
  if (FEMALE_VOICES.test(name)) return 'FEMALE';
  if (MALE_VOICES.test(name)) return 'MALE';
  return null;
}

function isChildVoice(name: string): boolean {
  return CHILD_VOICES.test(name);
}

const opposite = (g: VoiceProfile['gender']) => (g === 'MALE' ? 'FEMALE' : 'MALE');

/** "en-GB-scotland" → ["en-gb-scotland", "en-gb", "en"]. */
function accentFallbacks(accent: string): string[] {
  const parts = accent.toLowerCase().split('-');
  return parts.map((_, i) => parts.slice(0, parts.length - i).join('-'));
}

const normLang = (lang: string) => lang.replace(/_/g, '-').toLowerCase();

/** Accents that pass unremarked on a speaker the machine has no voice for; a regional one (Australian, Indian) does not. */
const PLAIN_ACCENTS = new Set(['en-gb', 'en-us']);
/** Neural voices (Edge's online ones, Apple's downloads), as against the old robotic system voices. */
const NATURAL_VOICES = /\b(natural|neural|enhanced|premium)\b/i;

/** System voices report "en-GB", "en_GB" or, for Fiona on Apple, "en-scotland". */
function langMatches(lang: string, tag: string): boolean {
  const l = normLang(lang);
  if (l === tag || l.startsWith(`${tag}-`)) return true;
  // Apple's "en-scotland" is the en-GB-scotland variety.
  return tag === 'en-gb-scotland' && l === 'en-scotland';
}

class WebSpeechEngine implements NarrationEngine {
  readonly id = 'web-speech';
  private token = 0;
  private assigned = new Map<string, SpeechSynthesisVoice | null>();
  private assignedFor = -1;

  /** `extra`: voices beyond the cast (the storyteller). They take what the cast leaves free. */
  constructor(private casting: Casting, private extra: VoiceProfile[] = []) {
    if (WebSpeechEngine.supported()) {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => (this.assignedFor = -1));
    }
  }

  static supported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  /**
   * Give each cast voice its own system voice where the machine has enough of
   * them. Where it does not, voices are shared and told apart by pitch and rate.
   * Never hands a man's part to a woman's or a child's system voice (or the
   * reverse) while a better one exists: accent is relaxed before gender is.
   */
  private resolveSystemVoice(profile: VoiceProfile): SpeechSynthesisVoice | null {
    const system = window.speechSynthesis.getVoices();
    if (this.assignedFor !== system.length) {
      this.assigned.clear();
      this.assignedFor = system.length;
      const taken = new Set<SpeechSynthesisVoice>();
      const cast = [...Object.values(this.casting).sort((a, b) => a.voiceId.localeCompare(b.voiceId)), ...this.extra];
      for (const p of cast) {
        const fits = system.filter((v) => systemVoiceGender(v.name) !== opposite(p.gender) && !isChildVoice(v.name));
        const known = fits.filter((v) => systemVoiceGender(v.name) === p.gender);
        // Where no hinted voice is free, the hints still say what was meant: the
        // accent of the hinted voices this machine has (en-GB for a German
        // officer narrated in English). Take the nearest free voice to that,
        // not whichever the browser happens to list first.
        const home = new Set(fits.filter((v) => p.webSpeechHints.some((h) => v.name.includes(h))).map((v) => normLang(v.lang)));
        const nearness = (v: SpeechSynthesisVoice) =>
          (home.has(normLang(v.lang)) ? 4 : 0) + (PLAIN_ACCENTS.has(normLang(v.lang)) ? 2 : 0) + (NATURAL_VOICES.test(v.name) ? 1 : 0);
        // A free voice before a shared one, then the nearest; ties keep the browser's order.
        const fresh = (vs: SpeechSynthesisVoice[]) => {
          let best: SpeechSynthesisVoice | undefined;
          let bestScore = -1;
          for (const v of vs) {
            const score = (taken.has(v) ? 0 : 8) + nearness(v);
            if (score > bestScore) {
              best = v;
              bestScore = score;
            }
          }
          return best;
        };
        let pick: SpeechSynthesisVoice | undefined;
        // en-GB-scotland, then en-GB, then en: the closest accent the machine has.
        for (const tag of accentFallbacks(p.accent)) {
          const accent = (vs: SpeechSynthesisVoice[]) => vs.filter((v) => langMatches(v.lang, tag));
          pick =
            p.webSpeechHints.map((h) => accent(fits).find((v) => v.name.includes(h) && !taken.has(v))).find(Boolean) ??
            fresh(accent(known)) ??
            fresh(accent(fits));
          if (pick) break;
        }
        if (pick) taken.add(pick);
        this.assigned.set(p.voiceId, pick ?? null);
      }
      // Which system voice each part got: the first thing to look at when one sounds wrong.
      if (import.meta.env.DEV && system.length > 0) {
        console.debug('[narration] system voices', Object.fromEntries([...this.assigned].map(([id, v]) => [id, v ? `${v.name} (${v.lang})` : 'browser default'])));
      }
    }
    return this.assigned.get(profile.voiceId) ?? null;
  }

  /** Nothing to download; resolving the system voice early is the only warm-up. */
  prefetch(req: NarrationRequest): void {
    if (WebSpeechEngine.supported()) this.resolveSystemVoice(req.voice);
  }

  speak(req: NarrationRequest, cb: NarrationCallbacks): Promise<boolean> {
    if (!WebSpeechEngine.supported()) return Promise.resolve(false);
    const synth = window.speechSynthesis;
    const token = ++this.token;
    synth.cancel();

    // One utterance per sentence: gives reliable sentence sync on every
    // browser and sidesteps Chrome cutting off long utterances.
    // `plain` drops the chosen voice: a system voice that fails (an online one
    // with no network) must not leave one advisor silent among the others.
    const speakFrom = (i: number, plain = false) => {
      if (token !== this.token) return;
      const s = req.sentences[i];
      if (!s) return cb.onEnd();
      const u = new SpeechSynthesisUtterance(toSpoken(s.text).trim());
      const voice = plain ? null : this.resolveSystemVoice(req.voice);
      if (voice) u.voice = voice;
      // "en-DE" is English with a German accent, which no browser has; asking for it can fetch a German voice.
      u.lang = voice?.lang ?? 'en';
      u.pitch = req.voice.pitch;
      u.rate = req.voice.rate;
      u.onstart = () => token === this.token && cb.onSentence(i);
      if (cb.onWord) u.onboundary = event => {
        if (token === this.token && event.name === 'word' && u.text.length)
          cb.onWord?.(i, event.charIndex/u.text.length);
      };
      u.onend = () => speakFrom(i + 1, plain);
      u.onerror = () => {
        if (token !== this.token) return;
        if (voice) speakFrom(i, true);
        else cb.onEnd();
      };
      synth.speak(u);
    };
    // Chrome drops a speak() issued in the same tick as cancel().
    window.setTimeout(() => speakFrom(0), 60);
    return Promise.resolve(true);
  }

  stop(): void {
    this.token++;
    if (WebSpeechEngine.supported()) window.speechSynthesis.cancel();
  }
}

class Narrator {
  private run = 0;
  /** How many times `speak` has been called: tells a speak that was stopped from one that was overtaken by a newer speak. */
  private calls = 0;

  constructor(private engines: NarrationEngine[]) {}

  async speak(req: NarrationRequest, cb: NarrationCallbacks): Promise<boolean> {
    const call = ++this.calls;
    this.stop();
    const run = ++this.run;
    for (const engine of this.engines) {
      const handled = await engine.speak(req, {
        onSentence: (i,duration) => run === this.run && cb.onSentence(i,duration),
        onWord: cb.onWord && ((i,p) => { if (run === this.run) cb.onWord?.(i,p); }),
        onEnd: () => run === this.run && cb.onEnd(),
      });
      if (run !== this.run) {
        // Stopped while the engine was starting: silence what it started. But if a newer speak has
        // since begun, the engine is already saying that one, and stopping it here would silence it.
        if (handled && call === this.calls) engine.stop();
        return false;
      }
      if (handled) return true;
    }
    return false;
  }

  /**
   * Warm every engine, not just the first: if the clip turns out to be
   * missing, the fallback engine is then ready too.
   */
  prefetch(req: NarrationRequest): void {
    for (const engine of this.engines) engine.prefetch?.(req);
  }

  /** Stops every engine, not only one known to be speaking: a speak may still be starting. */
  stop(): void {
    this.run++;
    for (const engine of this.engines) engine.stop();
  }
}

export function createNarrator(casting: Casting, extra: VoiceProfile[] = [], local?: NarrationEngine): Narrator {
  const engines: NarrationEngine[] = [];
  const base = import.meta.env.VITE_AUDIO_BASE_URL as string | undefined;
  if (local) engines.push(local);
  if (base && !local) engines.push(new ClipEngine(base));
  engines.push(new WebSpeechEngine(casting, extra));
  return new Narrator(engines);
}
