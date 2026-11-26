/**
 * Quote checker: fetches every source in a research dossier and confirms each
 * claim's quoted evidence really appears on the page. The cheap, deterministic
 * guard against invented or misremembered citations.
 *
 *   npm run check:sources -- <briefingId>            check research/<id>/dossier.json
 *   npm run check:sources -- <briefingId> --refresh  ignore the page cache
 *
 * Writes research/<id>/quote-check.json. Pages are fetched through the shared
 * cache (research/.cache/http, scripts/lib/webcache.ts); failures, and page text
 * from earlier runs, are kept in research/<id>/.cache/ (both git-ignored). Exit code 1 if any usable claim has no
 * quote that could be found or otherwise trusted.
 *
 * Statuses per evidence item:
 *   FOUND        the quote is on the page
 *   MISSING      the page loaded but the quote is not on it: fix or cut
 *   UNCHECKABLE  a scanned PDF with no text layer, or a page that needs a browser;
 *                only VERIFIED claims may rest on it
 *   UNREACHABLE  the fetch failed (404, blocked, timeout); as UNCHECKABLE, only VERIFIED claims may rest on it.
 *   ON_IMAGE     the quote is printed on an archive image (`printedOn`), which this script cannot read;
 *                as UNCHECKABLE, only VERIFIED claims may rest on it (verifiers open the image).
 *                The checker identifies itself honestly and never impersonates a browser.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { usableClaims, validateDossier, type Dossier } from './lib/dossier';
import { cachedFetch, decodeText, htmlToText, pdfText } from './lib/webcache';

type Status = 'FOUND' | 'MISSING' | 'UNCHECKABLE' | 'UNREACHABLE' | 'ON_IMAGE';
type Page = { status: 'OK'; text: string } | { status: 'UNCHECKABLE' | 'UNREACHABLE'; reason: string };

const ROOT = resolve(import.meta.dirname, '..');
const id = process.argv[2];
const refresh = process.argv.includes('--refresh');
if (!id || id.startsWith('--')) {
  console.error('Usage: npm run check:sources -- <briefingId> [--refresh]');
  process.exit(2);
}
const dir = resolve(ROOT, 'research', id);
const parsed = validateDossier(JSON.parse(readFileSync(resolve(dir, 'dossier.json'), 'utf8')));
if (!parsed.ok) {
  console.error(`✗ dossier.json is malformed:\n  ${parsed.errors.join('\n  ')}`);
  process.exit(1);
}
const dossier: Dossier = parsed.dossier;

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: '-', mdash: '-', hellip: '...', shy: '', deg: '°' };

const MARKS: Record<string, string> = { acute: '\u0301', grave: '\u0300', circ: '\u0302', uml: '\u0308', tilde: '\u0303', cedil: '\u0327', ring: '\u030A' };
/** &eacute; &ocirc; &uuml; … → the accented letter (place names are full of them). */
function accented(name: string): string | undefined {
  if (name === 'szlig') return 'ß';
  const m = name.match(/^([a-zA-Z])(acute|grave|circ|uml|tilde|cedil|ring)$/);
  return m ? (m[1]! + MARKS[m[2]!]!).normalize('NFC') : undefined;
}

/** Lower-case, unify quotes and dashes, drop soft hyphens, collapse whitespace. */
export function normalize(s: string): string {
  return s
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
      e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e.toLowerCase()] ?? accented(e) ?? m),
    )
    .normalize('NFKC')
    .replace(/[‘’‚‛′`´]/g, "'")
    .replace(/[“”„‟″«»]/g, '"')
    .replace(/[‐-―−]/g, '-')
    .replace(/­/g, '')
    .replace(/…/g, '...')
    .replace(/-\s*\n\s*/g, '') // words hyphenated across lines in scanned texts
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}

/**
 * A quote with "..." must have its fragments appear in order. If the exact
 * spacing differs (small-caps markup renders as "M ULBERRY" in one tool and
 * "MULBERRY" in another), compare again with all whitespace removed.
 */
function contains(page: string, quote: string): boolean {
  if (containsExact(page, quote)) return true;
  const squeeze = (s: string) => s.replace(/\s+/g, '');
  if (containsExact(squeeze(page), squeeze(normalize(quote)))) return true;
  // OCR full texts break words across lines ("an- nouncing"); the page side is
  // rejoined by normalize, but a quote copied from a reflowed view keeps the
  // hyphen. Last resort: compare with hyphens dropped as well. Same words, same order.
  const bare = (s: string) => squeeze(s).replace(/-/g, '');
  if (containsExact(bare(page), bare(normalize(quote)))) return true;
  // Scanned editions also mark a word split at a line end with "=", "*" or a stray guillemet, or
  // with nothing at all ("Ar mee", "Lenin* grad"). Compare letters and digits only: the same
  // characters in the same order, whatever the scan put between them. An ellipsis in the quote
  // still splits it into fragments that must appear in order.
  const letters = (s: string) => s.replace(/\.\.\./g, '\u0000').replace(/[^\p{L}\p{N}\u0000]+/gu, '').replace(/\u0000/g, ' ... ');
  return containsExact(letters(page), letters(normalize(quote)));
}

function containsExact(page: string, quote: string): boolean {
  const parts = normalize(quote)
    .split(/\s*(?:\.\.\.|\[\.\.\.\])\s*/)
    .map((p) => p.replace(/^["']|["']$/g, '').trim())
    .filter((p) => p.length > 0);
  let from = 0;
  for (const part of parts) {
    const at = page.indexOf(part, from);
    if (at < 0) return false;
    from = at + part.length;
  }
  return parts.length > 0;
}

async function load(sourceId: string, url: string): Promise<Page> {
  const cacheDir = resolve(dir, '.cache');
  const cache = resolve(cacheDir, `${sourceId}.json`);
  if (!refresh && existsSync(cache)) return JSON.parse(readFileSync(cache, 'utf8')) as Page;
  let page: Page;
  try {
    // Raw pages live in the shared cache (research/.cache/http), so the other side of a battle,
    // the verifiers and the next run do not download them again.
    const res = await cachedFetch(url, { refresh, timeoutMs: 30_000, userAgent: 'Mozilla/5.0 (compatible; war-room-source-check)', accept: 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5' });
    const type = res.contentType;
    if (!res.ok) page = { status: 'UNREACHABLE', reason: `HTTP ${res.status}` };
    // Some servers send a PDF as binary/octet-stream from a URL with no .pdf in it: go by the file's own header too.
    else if (type.includes('pdf') || /\.pdf($|\?)/i.test(url) || res.body.subarray(0, 5).toString('latin1') === '%PDF-') {
      const clean = normalize(await pdfText(url, res.body));
      // A scanned PDF with no text layer extracts to almost nothing; there is no OCR here.
      page = clean.length < 400 ? { status: 'UNCHECKABLE', reason: 'PDF has no text layer (scanned image)' } : { status: 'OK', text: clean };
    } else {
      const raw = decodeText(res.body);
      // HyperWar marks printed page breaks inline ("--182-against"); drop them so quotes match.
      const text = normalize(type.includes('html') || /<html|<body/i.test(raw) ? htmlToText(raw) : raw).replace(/\s?--\d{1,4}--?\s?/g, ' ').replace(/\s+/g, ' ');
      // Script-rendered pages arrive nearly empty.
      page = text.length < 400 ? { status: 'UNCHECKABLE', reason: 'page text is empty without a browser' } : { status: 'OK', text };
    }
  } catch (e) {
    page = { status: 'UNREACHABLE', reason: e instanceof Error ? e.message : String(e) };
  }
  // Only failures are remembered per briefing (delete the entry to try again); good pages are re-read from the shared cache.
  if (page.status !== 'OK') {
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(cache, JSON.stringify(page));
  }
  return page;
}

const pages = new Map<string, Page>();
// A few at a time: polite to small archive sites, still quick.
const queue = [...dossier.sources];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let s = queue.shift(); s; s = queue.shift()) pages.set(s.sourceId, await load(s.sourceId, s.url));
  }),
);

const usable = new Set(usableClaims(dossier).map((c) => c.claimId));
const report = dossier.claims
  .filter((c) => c.status !== 'CUT')
  .map((c) => {
    const evidence = c.evidence.map((e) => {
      if (e.printedOn) return { sourceId: e.sourceId, status: 'ON_IMAGE' as Status, reason: `printed on ${e.printedOn.imageUrl}` };
      const page = pages.get(e.sourceId);
      const status: Status = !page ? 'UNREACHABLE' : page.status === 'OK' ? (contains(page.text, e.quote) ? 'FOUND' : 'MISSING') : page.status;
      return { sourceId: e.sourceId, status, ...(page && page.status !== 'OK' ? { reason: page.reason } : {}) };
    });
    // Trusted: a quote was found, or the claim passed adversarial verification.
    // Verifiers read pages this script cannot: scanned PDFs, script-rendered
    // pages, and sites that refuse automated fetches (some .mil hosts).
    const trusted =
      evidence.some((e) => e.status === 'FOUND') || (c.status === 'VERIFIED' && evidence.some((e) => e.status === 'UNCHECKABLE' || e.status === 'UNREACHABLE' || e.status === 'ON_IMAGE'));
    return { claimId: c.claimId, usable: usable.has(c.claimId), trusted, evidence };
  });

writeFileSync(resolve(dir, 'quote-check.json'), JSON.stringify({ checkedAt: new Date().toISOString(), claims: report }, null, 2) + '\n');

const sourceLine = [...pages].map(([sid, p]) => (p.status === 'OK' ? null : `  ${p.status.padEnd(11)} ${sid}: ${p.reason}`)).filter(Boolean);
if (sourceLine.length) console.log(`Sources that could not be text-checked:\n${sourceLine.join('\n')}`);

const failing = report.filter((r) => r.usable && !r.trusted);
const missing = report.flatMap((r) => r.evidence.filter((e) => e.status === 'MISSING').map((e) => `${r.claimId} ← ${e.sourceId}`));
if (missing.length) console.log(`Quotes not found on their page (fix the quote or drop the evidence):\n  ${missing.join('\n  ')}`);
console.log(`${report.length} live claims, ${usable.size} usable, ${failing.length} usable but untrusted.`);
if (failing.length) {
  console.error(`✗ Cut these, or find a quote that checks out, before writing the briefing:\n  ${failing.map((r) => r.claimId).join('\n  ')}`);
  process.exit(1);
}
console.log('✓ Every usable claim rests on a quote that was found, or on adversarial verification.');
