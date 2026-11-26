/**
 * Cached, polite fetch for research agents: use this instead of curl.
 *
 *   npm run -s fetch -- <url> [<url> …]            body to stdout (several URLs: a header line before each)
 *   npm run -s fetch -- <url> --text               readable text: HTML stripped of tags, a PDF's text layer
 *   npm run -s fetch -- <url> --text --grep "Culp's Hill" [--context 200]   only the passages that mention it
 *   npm run -s fetch -- <url> -o file.jpg          save the body (images, PDFs)
 *   npm run -s fetch -- <url> --refresh            ignore the cached copy
 *   npm run -s fetch -- --stats                    what the shared cache holds
 *
 * Responses are cached in research/.cache/http/ and shared by every briefing
 * and agent; requests to one host are spaced out across processes. See
 * scripts/lib/webcache.ts. Exit code 1 if any URL failed.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { CACHE_ROOT, cachedFetch, decodeText, htmlToText, pdfText } from './lib/webcache';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    text: { type: 'boolean', default: false },
    grep: { type: 'string', multiple: true },
    context: { type: 'string', default: '240' },
    out: { type: 'string', short: 'o' },
    refresh: { type: 'boolean', default: false },
    stats: { type: 'boolean', default: false },
  },
});

if (values.stats) {
  const dir = resolve(CACHE_ROOT, 'http');
  const hosts = new Map<string, { n: number; bytes: number }>();
  for (const sub of existsSync(dir) ? readdirSync(dir) : [])
    for (const f of readdirSync(resolve(dir, sub)).filter((f) => f.endsWith('.json'))) {
      const meta = JSON.parse(readFileSync(resolve(dir, sub, f), 'utf8')) as { requested: string };
      const host = new URL(meta.requested).host;
      const h = hosts.get(host) ?? { n: 0, bytes: 0 };
      h.n++;
      h.bytes += statSync(resolve(dir, sub, f.replace(/\.json$/, '.bin'))).size;
      hosts.set(host, h);
    }
  for (const [host, h] of [...hosts].sort((a, b) => b[1].bytes - a[1].bytes)) console.log(`${String(h.n).padStart(5)}  ${(h.bytes / 1e6).toFixed(1).padStart(8)} MB  ${host}`);
  console.log(`${CACHE_ROOT}`);
  process.exit(0);
}

if (positionals.length === 0) {
  console.error('usage: npm run -s fetch -- <url> [...] [--text] [--grep words] [-o file] [--refresh] | --stats');
  process.exit(2);
}
if (values.out && positionals.length > 1) throw new Error('-o takes one URL');

let failed = 0;
for (const url of positionals) {
  let res;
  try {
    res = await cachedFetch(url, { refresh: values.refresh });
  } catch (e) {
    console.error(`✗ ${url}: ${e instanceof Error ? e.message : String(e)}`);
    failed++;
    continue;
  }
  console.error(`${res.ok ? '✓' : '✗'} ${res.status} ${res.fromCache ? 'cached' : 'fetched'} ${res.body.length} bytes ${res.contentType.split(';')[0]} ${url}`);
  if (!res.ok) {
    failed++;
    continue;
  }
  if (values.out) {
    writeFileSync(resolve(values.out), res.body);
    continue;
  }
  if (positionals.length > 1) console.log(`\n===== ${url}`);
  const wantsText = values.text || values.grep;
  if (!wantsText) {
    process.stdout.write(res.body);
    continue;
  }
  const isPdf = res.contentType.includes('pdf') || res.body.subarray(0, 5).toString('latin1') === '%PDF-';
  const raw = isPdf ? await pdfText(url, res.body) : decodeText(res.body);
  const text = (isPdf || !/<html|<body|<p\b/i.test(raw) ? raw : htmlToText(raw)).replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*/g, '\n\n');
  if (!values.grep) {
    console.log(text);
    continue;
  }
  const span = Number(values.context);
  for (const needle of values.grep) {
    const lower = text.toLowerCase();
    let hits = 0;
    for (let at = lower.indexOf(needle.toLowerCase()); at >= 0 && hits < 12; at = lower.indexOf(needle.toLowerCase(), at + needle.length + span)) {
      console.log(`--- "${needle}" @${at}\n${text.slice(Math.max(0, at - span), at + needle.length + span).trim()}`);
      hits++;
    }
    if (!hits) console.log(`--- "${needle}": not on the page`);
  }
}
process.exit(failed ? 1 : 0);
