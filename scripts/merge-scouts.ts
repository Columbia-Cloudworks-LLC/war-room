/**
 * Merges scout results into a research dossier (step 3 of the research-battle skill).
 *
 *   npm run merge:scouts -- <briefingId>
 *
 * Reads research/<id>/scouts/*.json (each the JSON a scout agent returned) and
 * research/<id>/scope.md, and writes research/<id>/dossier.json and not-found.md.
 * Sources are deduplicated by URL and given stable ids; claims get ids,
 * evidence is re-keyed to source ids, exact duplicate claims are merged, and
 * risk is pre-set by a cautious heuristic for you to review. Everything starts
 * SOURCED. An existing dossier is never overwritten: delete it first to re-merge.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SOURCE_KINDS, type Source, type SourceKind } from '../src/types/briefing';
import { CLAIM_TOPICS, TIMEFRAMES, validateDossier, type ClaimTopic, type Dossier, type DossierClaim, type Timeframe } from './lib/dossier';

interface ScoutSource { url: string; title?: string; publisher?: string; kind?: string }
interface ScoutClaim {
  topic?: string;
  timeframe?: string;
  text: string;
  evidence?: { url: string; quote: string; locator?: string }[];
  coordinates?: { lat: number; lon: number } | null;
}
interface ScoutResult { sources?: ScoutSource[]; claims?: ScoutClaim[]; notFound?: string[] }

const id = process.argv[2];
if (!id) {
  console.error('Usage: npm run merge:scouts -- <briefingId>');
  process.exit(2);
}
const dir = resolve(import.meta.dirname, '..', 'research', id);
const out = resolve(dir, 'dossier.json');
if (existsSync(out)) {
  console.error(`✗ ${out} exists. Delete it to re-merge (this would discard verification work).`);
  process.exit(1);
}

/** Lenient: scouts sometimes wrap JSON in prose or a code fence. */
function parseScout(text: string): ScoutResult {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  return JSON.parse(text.slice(start, end + 1)) as ScoutResult;
}

/** Dedupe key only. The stored url is the scout's own: some hosts (nps.gov) answer only with www. */
const normUrl = (u: string) => u.trim().replace(/#.*$/, '').replace(/^http:\/\//, 'https://').replace(/^https:\/\/www\./, 'https://').replace(/\/+$/, '');
const slug = (s: string) => s.normalize('NFKD').replace(/[^\w\s-]/g, '').toLowerCase().trim().split(/[\s_-]+/).filter(Boolean);

const sources = new Map<string, Source>(); // by normalized URL
const usedIds = new Set<string>();
function sourceFor(s: ScoutSource): Source {
  const key = normUrl(s.url);
  const hit = sources.get(key);
  if (hit) {
    // Keep the most informative metadata any scout gave.
    if ((!hit.title || hit.title === key) && s.title) hit.title = s.title;
    return hit;
  }
  let host = key;
  try {
    host = new URL(key).hostname.replace(/^www\./, '');
  } catch {
    /* keep raw */
  }
  const words = slug(s.title ?? '').filter((w) => !['the', 'a', 'an', 'of', 'and', 'in', 'on', 'to', 'for'].includes(w));
  const base = [slug(host.split('.')[0] ?? 'src')[0] ?? 'src', ...words.slice(0, 3)].join('_').slice(0, 40) || 'src';
  let sid = base;
  for (let n = 2; usedIds.has(sid); n++) sid = `${base}_${n}`;
  usedIds.add(sid);
  const kind = (SOURCE_KINDS as readonly string[]).includes(s.kind ?? '') ? (s.kind as SourceKind) : 'SECONDARY';
  const src: Source = { sourceId: sid, title: s.title?.trim() || key, url: s.url.trim().replace(/#.*$/, ''), publisher: s.publisher?.trim() || host, kind };
  sources.set(key, src);
  return src;
}

/** Cautious first pass at the rubric in references/dossier.md; review by hand. */
const HIGH_WORDS = /\b(only|first|last|largest|decisive|believed|knew|unaware|expected|intended|because|ordered|said|wrote|told|estimated|about|approximately|some|nearly|almost|more than|fewer than|dispute|disputed|contested)\b/i;
function risk(c: ScoutClaim): 'LOW' | 'HIGH' {
  if (['PLOT', 'GROUND_TRUTH', 'COUNTERFACTUAL'].includes(c.topic ?? '')) return 'HIGH';
  if (/\d/.test(c.text) || /["“”]/.test(c.text) || HIGH_WORDS.test(c.text)) return 'HIGH';
  return 'LOW';
}

const claims: DossierClaim[] = [];
const byText = new Map<string, DossierClaim>();
const notFound: string[] = [];
const files = readdirSync(resolve(dir, 'scouts')).filter((f) => f.endsWith('.json')).sort();

for (const file of files) {
  const scout = parseScout(readFileSync(resolve(dir, 'scouts', file), 'utf8'));
  for (const s of scout.sources ?? []) if (s.url) sourceFor(s);
  for (const n of scout.notFound ?? []) notFound.push(`- (${file.replace(/\.json$/, '')}) ${n}`);
  for (const c of scout.claims ?? []) {
    if (!c.text?.trim()) continue;
    const evidence = (c.evidence ?? [])
      .filter((e) => e.url && e.quote?.trim())
      .map((e) => ({ sourceId: sourceFor({ url: e.url }).sourceId, quote: e.quote.trim(), ...(e.locator ? { locator: e.locator } : {}) }));
    const key = c.text.trim().toLowerCase().replace(/\s+/g, ' ');
    const dupe = byText.get(key);
    if (dupe) {
      for (const e of evidence) if (!dupe.evidence.some((d) => d.sourceId === e.sourceId && d.quote === e.quote)) dupe.evidence.push(e);
      continue;
    }
    const claim: DossierClaim = {
      claimId: `c${String(claims.length + 1).padStart(3, '0')}`,
      topic: (CLAIM_TOPICS as readonly string[]).includes(c.topic ?? '') ? (c.topic as ClaimTopic) : 'OUTCOME',
      timeframe: (TIMEFRAMES as readonly string[]).includes(c.timeframe ?? '') ? (c.timeframe as Timeframe) : 'HINDSIGHT',
      text: c.text.trim(),
      evidence,
      risk: risk(c),
      status: evidence.length ? 'SOURCED' : 'CUT',
      ...(evidence.length ? {} : { cutReason: 'scout returned no quoted evidence' }),
      ...(c.coordinates ? { coordinates: c.coordinates } : {}),
    };
    claims.push(claim);
    byText.set(key, claim);
  }
}

const scope = existsSync(resolve(dir, 'scope.md')) ? readFileSync(resolve(dir, 'scope.md'), 'utf8') : '';
const field = (label: string) => scope.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`))?.[1]?.trim() ?? '';
const dossier: Dossier = {
  briefingId: id,
  battle: field('Battle') || id,
  date: field('Date') || (id.match(/_(\d{4})__/)?.[1] ?? ''),
  faction: field('Faction') || id.split('__')[1] || '',
  decisionMoment: field('Decision moment') || '',
  sources: [...sources.values()],
  claims,
};
const check = validateDossier(dossier);
writeFileSync(out, JSON.stringify(dossier, null, 2) + '\n');
writeFileSync(resolve(dir, 'not-found.md'), `# Not found online by the scouts\n\n${notFound.join('\n') || '(nothing reported)'}\n`);
const high = claims.filter((c) => c.risk === 'HIGH').length;
console.log(`Wrote dossier: ${files.length} scout files, ${sources.size} sources, ${claims.length} claims (${high} HIGH by heuristic), ${notFound.length} not-found notes.`);
if (!check.ok) console.log(`Fix before checking sources:\n  ${check.errors.join('\n  ')}`);
