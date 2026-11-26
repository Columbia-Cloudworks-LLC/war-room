/**
 * Research dossier: the sourced evidence a briefing is written from.
 *
 * One per briefing, at research/<briefingId>/dossier.json. Every claim carries
 * verbatim quotes from free online sources so that `npm run check:sources`
 * can confirm the words are really on the page. A briefing may state only
 * what a usable claim in its dossier supports (see `usableClaims`).
 *
 * Dependency-free, like the briefing validator, so both scripts and skills
 * can rely on it.
 */
import { SOURCE_KINDS, type Source, type SourceKind } from '../../src/types/briefing';
import { isObj, isStr, oneOf } from '../../src/lib/guards';

export const CLAIM_TOPICS = [
  'SETTING', // place, date, time and circumstances of the decision moment
  'ADVISOR', // who held which appointment, and that they were present or reporting
  'BELIEF', // what this faction's staff believed AT THE TIME (fog of war)
  'PLOT', // a position on the map as plotted at the time (or as it actually was)
  'CHOICE', // an option that was open to, or discussed by, the commander
  'OUTCOME', // what happened after the decision
  'GROUND_TRUTH', // what was actually the case, known only afterwards
  'COUNTERFACTUAL', // a historian's assessment of an option not taken
] as const;
export type ClaimTopic = (typeof CLAIM_TOPICS)[number];

/** AT_THE_TIME claims may appear in transcripts and plots; HINDSIGHT only in the decision gate. */
export const TIMEFRAMES = ['AT_THE_TIME', 'HINDSIGHT'] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

/**
 * HIGH = numbers, clock times, exact dates, positions, motives, who knew
 * what, quotations, superlatives ("the only", "first"), and anything
 * historians dispute. Everything else is LOW.
 */
const RISKS = ['LOW', 'HIGH'] as const;
export type Risk = (typeof RISKS)[number];

/**
 * SOURCED   quote(s) found; enough for a LOW claim
 * VERIFIED  passed 3-vote adversarial verification; required for HIGH claims
 * CUT       not supportable from free online sources; must not be used
 */
const CLAIM_STATUSES = ['SOURCED', 'VERIFIED', 'CUT'] as const;
export type ClaimStatus = (typeof CLAIM_STATUSES)[number];

const VOTES = ['SUPPORT', 'REFUTE', 'UNCLEAR'] as const;
export type Vote = (typeof VOTES)[number];

export interface Evidence {
  sourceId: string;
  /** Copied character for character from the source page (8 to 60 words). */
  quote: string;
  /** Page, chapter or section, when the source has them. */
  locator?: string;
  /**
   * The quote is printed on an archive image (a map's imprint or title block,
   * a print's plate inscription), not written in the source page's text. The
   * source is the image's catalogue page; `imageUrl` is the free
   * full-resolution file the words can be read on, and `region` says where
   * (e.g. "bottom margin, left"). `check:sources` cannot read images, so such
   * evidence is ON_IMAGE: the claim must be VERIFIED by verifiers who open
   * the image, whatever its risk.
   */
  printedOn?: { imageUrl: string; region?: string };
}

export interface DossierClaim {
  claimId: string;
  topic: ClaimTopic;
  timeframe: Timeframe;
  /** One falsifiable statement, worded no more strongly than the evidence. */
  text: string;
  evidence: Evidence[];
  risk: Risk;
  status: ClaimStatus;
  /** For PLOT claims: the sourced (or gazetteer) position of the named place. */
  coordinates?: { lat: number; lon: number };
  verification?: { votes: Vote[]; notes: string };
  /** Why it was cut, for the research report. */
  cutReason?: string;
}

export interface Dossier {
  briefingId: string;
  battle: string;
  /** ISO date of the decision moment. */
  date: string;
  faction: string;
  /** One sentence: who decides what, where, and when. */
  decisionMoment: string;
  sources: Source[];
  claims: DossierClaim[];
}

const STRONG_KINDS: ReadonlySet<SourceKind> = new Set(['PRIMARY', 'OFFICIAL_HISTORY', 'ACADEMIC', 'INSTITUTIONAL']);


/**
 * Is this claim's sourcing strong enough for its risk? A HIGH claim needs a
 * strong-kind source, or SECONDARY sources from two different publishers.
 */
function strongEnough(claim: DossierClaim, sources: Map<string, Source>): boolean {
  if (claim.risk === 'LOW') return claim.evidence.length > 0;
  const cited = claim.evidence.map((e) => sources.get(e.sourceId)).filter((s): s is Source => !!s);
  if (cited.some((s) => STRONG_KINDS.has(s.kind))) return true;
  return new Set(cited.map((s) => s.publisher.trim().toLowerCase())).size >= 2;
}

/** Claims a briefing may draw on: not cut, sourced strongly enough, and HIGH ones verified. */
export function usableClaims(d: Dossier): DossierClaim[] {
  const sources = new Map(d.sources.map((s) => [s.sourceId, s]));
  return d.claims.filter((c) => c.status !== 'CUT' && (c.risk === 'LOW' || c.status === 'VERIFIED') && strongEnough(c, sources));
}

export function validateDossier(input: unknown): { ok: true; dossier: Dossier } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const err = (m: string) => errors.push(m);
  if (!isObj(input)) return { ok: false, errors: ['dossier: expected an object'] };
  const d = input;
  for (const k of ['briefingId', 'battle', 'date', 'faction', 'decisionMoment']) if (!isStr(d[k])) err(`dossier.${k}: expected non-empty string`);

  const sources = new Map<string, Source>();
  if (!Array.isArray(d.sources)) err('dossier.sources: expected an array');
  else
    d.sources.forEach((s, i) => {
      const at = `sources[${i}]`;
      if (!isObj(s)) return err(`${at}: expected an object`);
      for (const k of ['sourceId', 'title', 'publisher']) if (!isStr(s[k])) err(`${at}.${k}: expected non-empty string`);
      if (!isStr(s.url) || !/^https?:\/\/\S+$/.test(s.url)) err(`${at}.url: expected an http(s) URL`);
      if (!oneOf(s.kind, SOURCE_KINDS)) err(`${at}.kind: expected one of ${SOURCE_KINDS.join(', ')}`);
      if (isStr(s.sourceId)) {
        if (sources.has(s.sourceId)) err(`${at}.sourceId: duplicate "${s.sourceId}"`);
        sources.set(s.sourceId, s as unknown as Source);
      }
    });

  const ids = new Set<string>();
  if (!Array.isArray(d.claims)) err('dossier.claims: expected an array');
  else
    d.claims.forEach((c, i) => {
      const at = `claims[${i}]`;
      if (!isObj(c)) return err(`${at}: expected an object`);
      if (!isStr(c.claimId)) err(`${at}.claimId: expected non-empty string`);
      else if (ids.has(c.claimId)) err(`${at}.claimId: duplicate "${c.claimId}"`);
      else ids.add(c.claimId);
      if (!isStr(c.text)) err(`${at}.text: expected non-empty string`);
      if (!oneOf(c.topic, CLAIM_TOPICS)) err(`${at}.topic: expected one of ${CLAIM_TOPICS.join(', ')}`);
      if (!oneOf(c.timeframe, TIMEFRAMES)) err(`${at}.timeframe: expected one of ${TIMEFRAMES.join(', ')}`);
      if (!oneOf(c.risk, RISKS)) err(`${at}.risk: expected LOW or HIGH`);
      if (!oneOf(c.status, CLAIM_STATUSES)) err(`${at}.status: expected one of ${CLAIM_STATUSES.join(', ')}`);
      if (c.status === 'CUT') {
        if (!isStr(c.cutReason)) err(`${at}.cutReason: say why the claim was cut`);
      } else if (!Array.isArray(c.evidence) || c.evidence.length === 0) err(`${at}.evidence: a claim that is not CUT needs evidence`);
      if (Array.isArray(c.evidence))
        c.evidence.forEach((e, j) => {
          const eat = `${at}.evidence[${j}]`;
          if (!isObj(e)) return err(`${eat}: expected an object`);
          if (!isStr(e.sourceId) || !sources.has(e.sourceId)) err(`${eat}.sourceId: unknown source`);
          if (!isStr(e.quote)) err(`${eat}.quote: expected the verbatim words from the source`);
          if (e.printedOn !== undefined) {
            const po = e.printedOn;
            if (!isObj(po) || !isStr(po.imageUrl) || !/^https:\/\//.test(po.imageUrl)) err(`${eat}.printedOn.imageUrl: expected the https URL of the full-resolution image`);
            else if (po.region !== undefined && !isStr(po.region)) err(`${eat}.printedOn.region: expected a string`);
          }
        });
      if (c.status === 'VERIFIED') {
        const v = c.verification;
        if (!isObj(v) || !Array.isArray(v.votes) || v.votes.length < 3 || !v.votes.every((x) => oneOf(x, VOTES)))
          err(`${at}.verification: VERIFIED needs at least three votes`);
        else if (v.votes.filter((x) => x === 'SUPPORT').length < 2) err(`${at}.verification: VERIFIED needs at least two SUPPORT votes`);
      }
    });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, dossier: d as unknown as Dossier };
}
