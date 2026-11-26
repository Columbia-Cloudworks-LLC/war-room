/**
 * One shared, on-disk web cache for every research script and agent.
 *
 * Research agents used to fetch with their own curl loops, each into its own
 * scratch directory, so the two sides of a battle, the verifiers and the
 * fact-checker all downloaded the same pages again, and several agents at once
 * tripped the archives' rate limits. Everything now goes through `cachedFetch`:
 *
 *   - responses are stored under research/.cache/http/ (git-ignored), keyed by
 *     method + URL + body, and shared by all briefings and all processes;
 *   - requests to one host are spaced out ACROSS processes (a lock file per
 *     host), so parallel agents queue politely instead of collecting 429s;
 *   - the client identifies itself honestly and never impersonates a browser.
 *
 * Only successful responses are cached. `WAR_ROOM_CACHE` moves the cache.
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
export const CACHE_ROOT = process.env.WAR_ROOM_CACHE ? resolve(process.env.WAR_ROOM_CACHE) : resolve(ROOT, 'research/.cache');
const HTTP_DIR = resolve(CACHE_ROOT, 'http');
const HOSTS_DIR = resolve(CACHE_ROOT, 'hosts');

const USER_AGENT = 'war-room-research-script';

/** Minimum gap between two requests to one host, in ms, whoever sends them. From each service's published limits, with room to spare. */
const HOST_GAP_MS: [RegExp, number][] = [
  [/(^|\.)overpass|kumi\.systems|private\.coffee/, 4000],
  [/nominatim\.openstreetmap\.org$/, 1500],
  [/^upload\.wikimedia\.org$/, 1500],
  [/wikimedia\.org$|wikipedia\.org$/, 300],
  [/^tile\.loc\.gov$/, 700],
  [/loc\.gov$/, 1500],
  [/archive\.org$/, 700],
  [/perseus\.tufts\.edu$/, 3000],
  [/metmuseum\.org$/, 1000],
];
const DEFAULT_GAP_MS = 500;

export interface Fetched {
  ok: boolean;
  status: number;
  contentType: string;
  /** Final URL after redirects. */
  url: string;
  body: Buffer;
  fromCache: boolean;
  fetchedAt: string;
}

export interface FetchOptions {
  method?: 'GET' | 'POST';
  /** Form-encoded body for a POST. */
  body?: string;
  accept?: string;
  userAgent?: string;
  timeoutMs?: number;
  /** Ignore a cached copy and fetch again. */
  refresh?: boolean;
  /** Cache key to use instead of the URL (Overpass: the query, whichever mirror answered). */
  cacheKey?: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const sha = (s: string) => createHash('sha1').update(s).digest('hex');

function keyFor(url: string, o: FetchOptions): string {
  return sha(o.cacheKey ?? `${o.method ?? 'GET'} ${url}\n${o.body ?? ''}`);
}

function paths(key: string) {
  const dir = resolve(HTTP_DIR, key.slice(0, 2));
  return { dir, meta: resolve(dir, `${key}.json`), body: resolve(dir, `${key}.bin`) };
}

/** A cached response, if there is one. */
function readCache(url: string, o: FetchOptions = {}): Fetched | undefined {
  const p = paths(keyFor(url, o));
  if (!existsSync(p.meta) || !existsSync(p.body)) return undefined;
  const meta = JSON.parse(readFileSync(p.meta, 'utf8')) as Omit<Fetched, 'body' | 'fromCache'>;
  return { ...meta, body: readFileSync(p.body), fromCache: true };
}

function writeCache(key: string, f: Fetched, requested: string): void {
  const p = paths(key);
  mkdirSync(p.dir, { recursive: true });
  // Write then rename, so a parallel reader never sees half a file.
  const tmp = `${p.body}.${process.pid}.tmp`;
  writeFileSync(tmp, f.body);
  renameSync(tmp, p.body);
  writeFileSync(`${p.meta}.${process.pid}.tmp`, JSON.stringify({ ok: f.ok, status: f.status, contentType: f.contentType, url: f.url, requested, fetchedAt: f.fetchedAt }));
  renameSync(`${p.meta}.${process.pid}.tmp`, p.meta);
}

/**
 * Waits for this process's turn to call `host`. A directory is the lock (mkdir
 * is atomic); the file beside it holds the time the next request may start.
 */
async function takeTurn(host: string): Promise<void> {
  const gap = HOST_GAP_MS.find(([re]) => re.test(host))?.[1] ?? DEFAULT_GAP_MS;
  mkdirSync(HOSTS_DIR, { recursive: true });
  const lock = resolve(HOSTS_DIR, `${host}.lock`);
  const slot = resolve(HOSTS_DIR, `${host}.next`);
  for (;;) {
    try {
      mkdirSync(lock);
      break;
    } catch {
      // A process that died holding the lock must not block the rest for ever.
      try {
        if (Date.now() - statSync(lock).mtimeMs > 5000) rmSync(lock, { recursive: true, force: true });
      } catch {
        /* released meanwhile */
      }
      await sleep(40 + Math.random() * 60);
    }
  }
  let at = Date.now();
  try {
    if (existsSync(slot)) at = Math.max(at, Number(readFileSync(slot, 'utf8')) || 0);
    writeFileSync(slot, String(at + gap));
  } finally {
    rmSync(lock, { recursive: true, force: true });
  }
  if (at > Date.now()) await sleep(at - Date.now());
}

/** Some old hosts fail Node's fetch at the TLS or HTTP layer but answer curl. Same request, same honest user agent. */
function viaCurl(url: string, o: FetchOptions, ua: string, timeoutMs: number): Promise<Fetched> {
  const args = ['-sS', '-L', '--max-time', String(Math.ceil(timeoutMs / 1000)), '-A', ua, '-H', `Accept: ${o.accept ?? '*/*'}`, '-o', '-', '-w', '\n%{http_code} %{content_type}\n%{url_effective}'];
  if (o.method === 'POST') args.push('--data', o.body ?? '');
  args.push(url);
  return new Promise((done, fail) => {
    execFile('curl', args, { encoding: 'buffer', maxBuffer: 1 << 30 }, (err, stdout) => {
      if (err) return fail(err);
      const tailAt = stdout.lastIndexOf('\n', stdout.lastIndexOf('\n') - 1);
      const [statusLine = '', finalUrl = url] = stdout.subarray(tailAt + 1).toString('utf8').split('\n');
      const status = Number(statusLine.split(' ')[0]);
      done({ ok: status >= 200 && status < 300, status, contentType: statusLine.slice(statusLine.indexOf(' ') + 1), url: finalUrl, body: stdout.subarray(0, tailAt), fromCache: false, fetchedAt: new Date().toISOString() });
    });
  });
}

async function fetchOnce(url: string, o: FetchOptions): Promise<Fetched> {
  const ua = o.userAgent ?? USER_AGENT;
  const timeoutMs = o.timeoutMs ?? 60_000;
  await takeTurn(new URL(url).host);
  try {
    const res = await fetch(url, {
      method: o.method ?? 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: { 'user-agent': ua, accept: o.accept ?? '*/*', ...(o.method === 'POST' ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
      ...(o.method === 'POST' ? { body: o.body ?? '' } : {}),
    });
    const body = Buffer.from(await res.arrayBuffer());
    return { ok: res.ok, status: res.status, contentType: res.headers.get('content-type') ?? '', url: res.url || url, body, fromCache: false, fetchedAt: new Date().toISOString(), ...retryAfter(res) };
  } catch (e) {
    if (e instanceof Error && e.name === 'TimeoutError') throw e;
    return viaCurl(url, o, ua, timeoutMs);
  }
}

function retryAfter(res: Response): { retryAfterMs?: number } {
  const s = Number(res.headers.get('retry-after'));
  return Number.isFinite(s) && s > 0 ? { retryAfterMs: s * 1000 } : {};
}

/**
 * GET or POST through the shared cache. Never throws for an HTTP error (see
 * `ok` and `status`); throws only when the host cannot be reached at all.
 * A 429 or 503 is retried twice, waiting as the server asks (at most a minute).
 */
export async function cachedFetch(url: string, o: FetchOptions = {}): Promise<Fetched> {
  if (!o.refresh) {
    const hit = readCache(url, o);
    if (hit) return hit;
  }
  let res = await fetchOnce(url, o);
  for (let attempt = 0; attempt < 2 && (res.status === 429 || res.status === 503); attempt++) {
    await sleep(Math.min((res as Fetched & { retryAfterMs?: number }).retryAfterMs ?? 8000 * (attempt + 1), 60_000));
    res = await fetchOnce(url, o);
  }
  if (res.ok && res.body.length > 0) writeCache(keyFor(url, o), res, url);
  return res;
}

export async function cachedJson<T>(url: string, o: FetchOptions = {}): Promise<T> {
  const res = await cachedFetch(url, { accept: 'application/json', ...o });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return JSON.parse(res.body.toString('utf8')) as T;
}

/**
 * Old pages often send Windows-1252 without saying so; others name their encoding only in a
 * `<meta>` tag (vostlit.info is windows-1251). A page that is not valid UTF-8 is read in the
 * charset it declares, and as Windows-1252 when it declares none.
 */
export function decodeText(body: Buffer): string {
  const utf8 = new TextDecoder('utf-8').decode(body);
  if (!utf8.includes('�')) return utf8;
  const declared = /charset\s*=\s*["']?([\w-]+)/i.exec(body.subarray(0, 4096).toString('latin1'))?.[1]?.toLowerCase();
  if (declared && declared !== 'utf-8' && declared !== 'utf8') {
    try {
      return new TextDecoder(declared).decode(body);
    } catch {
      // an unknown label: fall through
    }
  }
  return new TextDecoder('windows-1252').decode(body);
}

export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|td|blockquote)>/gi, '\n')
    // Inline tags join their text: HyperWar sets code names in small caps as M<font size=-1>ULBERRY</font>.
    .replace(/<\/?(font|span|b|i|em|strong|small|big|u|sup|sub|a|abbr|cite|q|tt|code|mark)\b[^>]*>/gi, '')
    .replace(/<[^>]+>/g, ' ');
}

/** The text of a PDF with a text layer, extracted once and kept beside the cached file. */
export async function pdfText(url: string, body: Buffer, o: FetchOptions = {}): Promise<string> {
  const p = paths(keyFor(url, o));
  const file = resolve(p.dir, `${keyFor(url, o)}.txt`);
  if (existsSync(file) && existsSync(p.body) && statSync(file).mtimeMs >= statSync(p.body).mtimeMs) return readFileSync(file, 'utf8');
  const { extractText } = await import('unpdf');
  const { text } = await extractText(new Uint8Array(body), { mergePages: true });
  if (existsSync(p.dir)) writeFileSync(file, text);
  return text;
}

const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

/**
 * Runs an Overpass query, cached by the query text. The public servers are
 * often at capacity, so it goes round the mirrors, backing off between rounds.
 */
export async function overpass<T = unknown>(query: string, o: { refresh?: boolean; log?: (s: string) => void } = {}): Promise<T> {
  const cacheKey = `overpass ${query}`;
  let last = '';
  for (let round = 0; round < 4; round++) {
    if (round) await sleep(15_000 * 2 ** (round - 1));
    for (const url of OVERPASS) {
      try {
        const res = await cachedFetch(url, { method: 'POST', body: `data=${encodeURIComponent(query)}`, cacheKey, timeoutMs: round ? 300_000 : 180_000, ...(o.refresh ? { refresh: true } : {}) });
        const text = res.body.toString('utf8');
        if (res.ok && text.trimStart().startsWith('{')) {
          const json = JSON.parse(text) as T & { remark?: string };
          if (!json.remark) return json;
          last = json.remark;
          // A cached error remark must not be served again.
          const p = paths(sha(cacheKey));
          rmSync(p.meta, { force: true });
        } else last = `HTTP ${res.status}`;
      } catch (e) {
        last = e instanceof Error ? e.message : String(e);
      }
      o.log?.(`Overpass ${new URL(url).host}: ${last}`);
    }
  }
  throw new Error(`Overpass failed on every mirror: ${last}`);
}

/** Width and height of a JPEG, PNG, GIF or WebP from its header, with no image library. */
export function imageSize(b: Buffer): { width: number; height: number } | undefined {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b.length > 10 && b.toString('ascii', 0, 3) === 'GIF') return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
  if (b.length > 30 && b.toString('ascii', 8, 12) === 'WEBP' && b.toString('ascii', 12, 16) === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) return undefined;
      const marker = b[i + 1]!;
      // SOF0..SOF15, except DHT (C4), JPG (C8) and DAC (CC), carry the frame size.
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return undefined;
}
