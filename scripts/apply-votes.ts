/**
 * Applies adversarial verification votes to a research dossier (step 5 of the
 * research-battle skill).
 *
 *   npm run apply:votes -- <briefingId>
 *
 * Reads research/<id>/verify/*.votes.json: each is one verifier's JSON
 * ({ votes: [{ claimId, vote, reason, suggestedText, extraEvidence }] }).
 * Per claim, with at least three votes:
 *   2+ SUPPORT  → VERIFIED; SUPPORT voters' extra evidence is added (sources too)
 *   2+ REFUTE   → left for you: see verify/rewrites.md (reword and re-verify, or cut)
 *   otherwise   → CUT, "not confirmable online"
 * Writes the dossier back and verify/summary.md. Rerun check:sources afterwards.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateDossier, type Dossier, type Vote } from './lib/dossier';

interface Ballot { claimId: string; vote: Vote; reason?: string; suggestedText?: string | null; extraEvidence?: { url: string; quote: string }[] }

const id = process.argv[2];
if (!id) {
  console.error('Usage: npm run apply:votes -- <briefingId>');
  process.exit(2);
}
const dir = resolve(import.meta.dirname, '..', 'research', id);
const d = JSON.parse(readFileSync(resolve(dir, 'dossier.json'), 'utf8')) as Dossier;
const files = readdirSync(resolve(dir, 'verify')).filter((f) => f.endsWith('.votes.json')).sort();

const ballots = new Map<string, Ballot[]>();
for (const f of files) {
  const raw = readFileSync(resolve(dir, 'verify', f), 'utf8');
  const json = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)) as { votes?: Ballot[] };
  for (const b of json.votes ?? []) ballots.set(b.claimId, [...(ballots.get(b.claimId) ?? []), b]);
}

const norm = (u: string) => u.trim().replace(/#.*$/, '').replace(/^http:\/\//, 'https://').replace(/^https:\/\/www\./, 'https://').replace(/\/+$/, '');
let added = 0;
function sourceIdFor(url: string): string {
  const key = norm(url);
  const hit = d.sources.find((s) => norm(s.url) === key);
  if (hit) return hit.sourceId;
  let host = key;
  try {
    host = new URL(key).hostname.replace(/^www\./, '');
  } catch {
    /* keep */
  }
  let sid = `extra_${host.split('.')[0]}`;
  for (let n = 2; d.sources.some((s) => s.sourceId === sid); n++) sid = `extra_${host.split('.')[0]}_${n}`;
  // Verifier-found sources start as SECONDARY; review kind and title by hand.
  d.sources.push({ sourceId: sid, title: key, url: key, publisher: host, kind: 'SECONDARY' });
  added++;
  return sid;
}

const lines: string[] = [];
const rewrites: string[] = [];
for (const [claimId, bs] of ballots) {
  const c = d.claims.find((x) => x.claimId === claimId);
  if (!c || c.status === 'CUT') continue;
  if (bs.length < 3) {
    lines.push(`- ${claimId}: only ${bs.length} vote(s), left as is`);
    continue;
  }
  const votes = bs.map((b) => b.vote);
  const support = votes.filter((v) => v === 'SUPPORT').length;
  const refute = votes.filter((v) => v === 'REFUTE').length;
  const notes = bs.map((b) => `${b.vote}: ${b.reason ?? ''}`).join(' | ');
  if (support >= 2) {
    c.status = 'VERIFIED';
    c.verification = { votes, notes };
    for (const b of bs.filter((x) => x.vote === 'SUPPORT'))
      for (const e of b.extraEvidence ?? [])
        if (e.url && e.quote) {
          const sid = sourceIdFor(e.url);
          if (!c.evidence.some((x) => x.sourceId === sid && x.quote === e.quote)) c.evidence.push({ sourceId: sid, quote: e.quote });
        }
    lines.push(`- ${claimId}: VERIFIED (${votes.join(', ')})`);
  } else if (refute >= 2) {
    c.verification = { votes, notes };
    rewrites.push(`## ${claimId}\nCurrent: ${c.text}\n${bs.map((b) => `- ${b.vote}: ${b.reason ?? ''}${b.suggestedText ? `\n  Suggested: ${b.suggestedText}` : ''}`).join('\n')}\n`);
    lines.push(`- ${claimId}: REFUTED (${votes.join(', ')}), see rewrites.md`);
  } else {
    c.status = 'CUT';
    c.cutReason = 'not confirmable online';
    c.verification = { votes, notes };
    lines.push(`- ${claimId}: CUT (${votes.join(', ')})`);
  }
}

const check = validateDossier(d);
writeFileSync(resolve(dir, 'dossier.json'), JSON.stringify(d, null, 2) + '\n');
writeFileSync(resolve(dir, 'verify', 'summary.md'), `# Verification summary\n\n${lines.join('\n')}\n`);
writeFileSync(resolve(dir, 'verify', 'rewrites.md'), `# Refuted claims to reword or cut\n\n${rewrites.join('\n') || '(none)'}\n`);
console.log(`${ballots.size} claims voted on from ${files.length} ballots; ${added} new sources from verifiers (review their kind and title).`);
console.log(lines.join('\n'));
if (!check.ok) console.log(`Dossier problems:\n  ${check.errors.join('\n  ')}`);
