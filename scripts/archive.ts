/**
 * Archive search and download for exhibits: Wikimedia Commons and the Library
 * of Congress through their public APIs, cached (scripts/lib/webcache.ts).
 * One command replaces the search loops every archive agent used to write.
 *
 *   npm run -s archive -- search "Leister house Gettysburg" "Meade headquarters 1863" [--source commons,loc] [--maps] [--limit 10]
 *        (loc searches photographs, prints and drawings; with --maps, the map collections instead)
 *        every query on every source at once; one block per candidate: ref, date, maker, licence, size, description
 *   npm run -s archive -- info loc:2004629148 "commons:File:Some name.jpg"
 *        the catalogue record's own words (to quote in a dossier claim), the files on offer, a dossier source stub
 *   npm run -s archive -- get loc:2004629148 --long 900
 *        a preview in research/.cache/archive/preview/ to open and judge (Read tool)
 *   npm run -s archive -- get loc:2004629148 --out public/exhibits/<battleId>/adams-county-1858.jpg --long 3200 [--region 5500,6300,2548,3150]
 *        the delivered image, scaled by the archive's own server; prints the exhibit `image` block
 *
 * A ref is `loc:<item id>`, `commons:File:<name>`, or the item's URL. --region
 * (x,y,w,h in full-resolution pixels) needs the archive's IIIF service, which
 * most Library of Congress maps have. "OPEN" on a licence is a first reading
 * of the rights statement, not a ruling: read the statement itself.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { CACHE_ROOT, cachedFetch, cachedJson, imageSize } from './lib/webcache';

const ROOT = resolve(import.meta.dirname, '..');
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    source: { type: 'string', default: 'commons,loc' },
    maps: { type: 'boolean', default: false },
    limit: { type: 'string', default: '10' },
    out: { type: 'string', short: 'o' },
    long: { type: 'string' },
    region: { type: 'string' },
    refresh: { type: 'boolean', default: false },
    json: { type: 'boolean', default: false },
  },
});
const [command, ...args] = positionals;
const refresh = values.refresh;

interface Candidate {
  ref: string;
  title: string;
  date: string;
  maker: string;
  license: string;
  open: boolean;
  width?: number;
  height?: number;
  description: string;
  pageUrl: string;
  queries: string[];
}

const strip = (v: unknown) =>
  String(v ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const list = (v: unknown): string[] => (Array.isArray(v) ? v.flatMap(list) : v === undefined || v === null || v === '' ? [] : [typeof v === 'object' ? Object.keys(v as object).join(', ') : String(v)]);
const isOpen = (license: string) => /public domain|^pd\b|cc0|cc[ -]by(-sa)?[ -]\d|no known (copyright )?restrictions|free to use and reuse|no restrictions/i.test(license) && !/\b(nc|nd)\b|non-?commercial/i.test(license);

// ---------- Wikimedia Commons ----------

interface CommonsPage {
  title: string;
  index?: number;
  imageinfo?: { url: string; descriptionurl: string; width: number; height: number; mime: string; thumburl?: string; thumbwidth?: number; thumbheight?: number; extmetadata?: Record<string, { value: unknown }> }[];
}
const COMMONS = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url|size|mime|extmetadata';
const meta = (p: CommonsPage, key: string) => strip(p.imageinfo?.[0]?.extmetadata?.[key]?.value);

function commonsCandidate(p: CommonsPage, query: string): Candidate | undefined {
  const ii = p.imageinfo?.[0];
  if (!ii) return undefined;
  const license = [meta(p, 'LicenseShortName'), meta(p, 'UsageTerms')].filter((s, i, a) => s && a.indexOf(s) === i).join(' / ');
  return { ref: `commons:${p.title}`, title: p.title.replace(/^File:/, ''), date: meta(p, 'DateTimeOriginal') || meta(p, 'DateTime'), maker: meta(p, 'Artist') || meta(p, 'Credit'), license, open: isOpen(license), width: ii.width, height: ii.height, description: meta(p, 'ImageDescription'), pageUrl: ii.descriptionurl, queries: [query] };
}

async function searchCommons(query: string, limit: number): Promise<Candidate[]> {
  const url = `${COMMONS}&generator=search&gsrnamespace=6&gsrlimit=${limit}&gsrsearch=${encodeURIComponent(`${query} filetype:bitmap`)}`;
  const data = await cachedJson<{ query?: { pages?: CommonsPage[] } }>(url, { refresh });
  return (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).flatMap((p) => commonsCandidate(p, query) ?? []);
}

/**
 * Wikimedia serves only these thumbnail widths freely (https://w.wiki/GHai). Anything else, the
 * original file included, is answered with HTTP 429 and "use thumbnail images in sizes listed".
 */
const COMMONS_WIDTHS = [20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920, 3840];
/** The standard width whose long side comes nearest the one asked for, never wider than the original. */
function commonsWidth(long: number, width: number, height: number): number {
  const longSide = (w: number) => Math.max(w, (w * height) / width);
  const fit = COMMONS_WIDTHS.filter((w) => w < width);
  if (fit.length === 0) return COMMONS_WIDTHS[0]!;
  return fit.reduce((best, w) => (Math.abs(longSide(w) - long) < Math.abs(longSide(best) - long) ? w : best));
}

async function commonsPage(title: string, width?: number): Promise<CommonsPage> {
  const scale = width ? `&iiurlwidth=${width}` : '';
  const data = await cachedJson<{ query?: { pages?: (CommonsPage & { missing?: boolean })[] } }>(`${COMMONS}${scale}&titles=${encodeURIComponent(title)}`, { refresh });
  const page = data.query?.pages?.[0];
  if (!page || page.missing || !page.imageinfo) throw new Error(`no Commons file "${title}"`);
  return page;
}

// ---------- Library of Congress ----------

interface LocFile {
  url: string;
  mimetype: string;
  width?: number | null;
  height?: number | null;
  size?: number;
  info?: string;
}
interface LocItem {
  item: Record<string, unknown> & { id?: string; title?: string; date?: string };
  resources?: { files?: LocFile[][]; url?: string }[];
  cite_this?: { chicago?: string };
}
interface LocResult {
  id: string;
  title?: string;
  date?: string;
  contributor?: string[];
  description?: string[];
  image_url?: string[];
  item?: Record<string, unknown>;
  original_format?: string[];
}
const locId = (ref: string) => ref.match(/(?:loc:|loc\.gov\/(?:pictures\/)?item\/)([a-z0-9.]+)/i)?.[1];

async function searchLoc(query: string, limit: number, maps: boolean): Promise<Candidate[]> {
  const url = `https://www.loc.gov/${maps ? 'maps' : 'photos'}/?q=${encodeURIComponent(query)}&fa=online-format:image&fo=json&c=${limit}&at=results`;
  const data = await cachedJson<{ results?: LocResult[] }>(url, { refresh, timeoutMs: 120_000 });
  return (data.results ?? [])
    .filter((r) => /\/item\//.test(r.id))
    .map((r) => {
      const item = r.item ?? {};
      const license = strip(list(item.rights_advisory)[0] ?? list(item.rights_information)[0] ?? list(item.rights)[0] ?? '');
      const big = (r.image_url ?? []).map((u) => u.match(/#h=(\d+)&w=(\d+)/)).filter((m) => m !== null).sort((a, b) => Number(b[2]) - Number(a[2]))[0];
      return {
        ref: `loc:${locId(r.id) ?? r.id}`,
        title: strip(r.title),
        date: strip(list(item.created_published_date)[0] ?? list(item.date)[0] ?? r.date),
        maker: (list(item.contributors).length ? list(item.contributors) : (r.contributor ?? [])).join('; '),
        license: license || '(see item record)',
        open: isOpen(license),
        ...(big ? { width: Number(big[2]), height: Number(big[1]) } : {}),
        description: [strip((r.description ?? []).join(' ')) || strip(list(item.summary).join(' ')), (r.original_format ?? []).join(', ')].filter(Boolean).join(' | '),
        pageUrl: `https://www.loc.gov/item/${locId(r.id)}/`,
        queries: [query],
      };
    });
}

async function locItem(id: string): Promise<LocItem> {
  return cachedJson<LocItem>(`https://www.loc.gov/item/${id}/?fo=json`, { refresh, timeoutMs: 120_000 });
}
const locFiles = (it: LocItem) => (it.resources ?? []).flatMap((r) => (r.files ?? []).flat());
const iiifBases = (it: LocItem) => locFiles(it).filter((f) => f.info).map((f) => ({ base: f.info!.replace(/\/info\.json$/, ''), width: f.width ?? 0, height: f.height ?? 0 }));

// ---------- commands ----------

function print(c: Candidate): void {
  const size = c.width && c.height ? `${c.width}x${c.height}` : 'size ?';
  console.log(`\n${c.ref}\n  ${clip(c.title, 150)}\n  date: ${c.date || '(not given: reject unless the record dates it)'} | maker: ${clip(c.maker || '?', 90)}\n  licence: ${c.open ? 'OPEN' : 'CHECK'} ${clip(c.license, 130)} | ${size}`);
  if (c.description) console.log(`  ${clip(c.description, 420)}`);
  console.log(`  ${c.pageUrl}${c.queries.length > 1 ? `  (matched ${c.queries.length} queries)` : ''}`);
}

async function search(queries: string[]): Promise<void> {
  if (!queries.length) throw new Error('search needs at least one query');
  const limit = Number(values.limit);
  const sources = values.source!.split(',');
  const jobs = queries.flatMap((q) => [
    ...(sources.includes('commons') ? [{ q, s: 'commons', run: () => searchCommons(q, limit) }] : []),
    ...(sources.includes('loc') ? [{ q, s: 'loc', run: () => searchLoc(q, limit, values.maps!) }] : []),
  ]);
  const found = new Map<string, Candidate>();
  await Promise.all(
    jobs.map(async (j) => {
      try {
        for (const c of await j.run()) {
          const seen = found.get(c.ref);
          if (seen) seen.queries.push(j.q);
          else found.set(c.ref, c);
        }
      } catch (e) {
        console.error(`! ${j.s} "${j.q}": ${e instanceof Error ? e.message : String(e)}`);
      }
    }),
  );
  const all = [...found.values()].sort((a, b) => b.queries.length - a.queries.length);
  if (values.json) return console.log(JSON.stringify(all, null, 1));
  console.log(`${all.length} candidates from ${jobs.length} searches (${sources.join(', ')}). Next: \`archive info <ref>\` for the record, \`archive get <ref> --long 900\` to look at one.`);
  all.forEach(print);
}

async function info(refs: string[]): Promise<void> {
  for (const ref of refs) {
    console.log(`\n===== ${ref}`);
    const id = locId(ref);
    if (id) {
      const it = await locItem(id);
      const item = it.item;
      for (const key of ['title', 'date', 'created_published', 'contributor_names', 'medium', 'summary', 'notes', 'call_number', 'repository', 'rights_advisory', 'rights_information', 'rights', 'access_advisory', 'subject_headings', 'location']) {
        const v = list(item[key]).map(strip).filter(Boolean);
        if (v.length) console.log(`${key}: ${v.join(' | ')}`);
      }
      if (it.cite_this?.chicago) console.log(`cite (Chicago): ${strip(it.cite_this.chicago)}`);
      console.log('files:');
      for (const f of locFiles(it)) console.log(`  ${f.mimetype.padEnd(11)} ${f.width && f.height ? `${f.width}x${f.height}` : 'size ?'}${f.size ? ` ${(f.size / 1e6).toFixed(1)} MB` : ''}${f.info ? '  IIIF (crops and scales: --region, --long)' : ''}  ${f.url}`);
      console.log(`dossier source: ${JSON.stringify({ sourceId: `loc_${id}`, title: `${strip(item.title)} (${strip(item.date)}): catalogue record`, url: `https://www.loc.gov/item/${id}/?fo=json`, publisher: 'Library of Congress', kind: 'INSTITUTIONAL' })}`);
      console.log(`image.pageUrl: https://www.loc.gov/item/${id}/   (quote the record's words above; check:sources reads the ?fo=json URL)`);
    } else {
      const title = commonsTitle(ref);
      const p = await commonsPage(title);
      const ii = p.imageinfo![0]!;
      for (const key of ['ObjectName', 'ImageDescription', 'DateTimeOriginal', 'Artist', 'Credit', 'LicenseShortName', 'UsageTerms', 'AttributionRequired', 'Permission', 'Restrictions', 'Categories']) {
        const v = meta(p, key);
        if (v) console.log(`${key}: ${v}`);
      }
      console.log(`file: ${ii.mime} ${ii.width}x${ii.height}  ${ii.url}`);
      console.log(`dossier source: ${JSON.stringify({ sourceId: `commons_${title.replace(/^File:/, '').replace(/\.[a-z]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40)}`, title: `${title.replace(/^File:/, '')}: Wikimedia Commons file page`, url: ii.descriptionurl, publisher: 'Wikimedia Commons', kind: 'INSTITUTIONAL' })}`);
      console.log('(the API strips markup: copy quotes from the file page itself, `npm run -s fetch -- <url> --text --grep "…"`, so check:sources finds them)');
    }
  }
}

function commonsTitle(ref: string): string {
  const raw = ref.replace(/^commons:/, '').replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\//, '');
  const title = decodeURIComponent(raw).replace(/_/g, ' ');
  return title.startsWith('File:') ? title : `File:${title}`;
}

async function get(ref: string | undefined): Promise<void> {
  if (!ref) throw new Error('get needs a ref');
  const long = Number(values.long ?? (values.out ? 1600 : 900));
  let url: string;
  let credit = '';
  let license = '';
  let pageUrl = '';
  const id = locId(ref);
  if (id) {
    const it = await locItem(id);
    const iiif = iiifBases(it).sort((a, b) => b.width - a.width)[0];
    if (iiif) url = `${iiif.base}/${values.region ?? 'full'}/!${long},${long}/0/default.jpg`;
    else {
      if (values.region) throw new Error('this item has no IIIF service: --region is not available (download the largest JPEG and crop locally)');
      const jpegs = locFiles(it).filter((f) => f.mimetype === 'image/jpeg' && f.width).sort((a, b) => a.width! - b.width!);
      const pick = jpegs.find((f) => Math.max(f.width!, f.height ?? 0) >= long) ?? jpegs.at(-1);
      if (!pick) throw new Error('no JPEG on offer; see `archive info` for the files (a TIFF master needs local conversion)');
      url = pick.url;
      if (Math.max(pick.width!, pick.height ?? 0) < long) console.error(`! largest JPEG is ${pick.width}x${pick.height}; anything larger is the TIFF master (see \`archive info\`)`);
    }
    credit = [list(it.item.contributor_names).join('; '), strip(list(it.item.repository)[0] ?? 'Library of Congress').replace(/ Washington.*$/, '')].filter(Boolean).join('. ');
    license = strip(list(it.item.rights_advisory)[0] ?? list(it.item.rights)[0] ?? '');
    pageUrl = `https://www.loc.gov/item/${id}/`;
  } else {
    if (values.region) throw new Error('--region works only with an IIIF archive (Library of Congress); crop a Commons file locally');
    // Ask first for the size of the original, then for the standard thumbnail nearest the wanted long side.
    // The original itself is never fetched: Wikimedia throttles it (HTTP 429, retry after ten minutes).
    const whole = (await commonsPage(commonsTitle(ref))).imageinfo![0]!;
    const width = commonsWidth(long, whole.width, whole.height);
    const p = await commonsPage(commonsTitle(ref), width);
    const ii = p.imageinfo![0]!;
    if (!ii.thumburl) throw new Error(`Commons gave no ${width}px thumbnail for ${ref}`);
    url = ii.thumburl;
    const got = Math.round(Math.max(width, (width * whole.height) / whole.width));
    if (Math.abs(got - long) > long * 0.2) console.error(`! Commons serves fixed widths: long side ${got}px (asked ${long}); original is ${whole.width}x${whole.height}`);
    credit = [meta(p, 'Artist'), meta(p, 'Credit')].filter(Boolean).join('. ');
    license = meta(p, 'LicenseShortName');
    pageUrl = ii.descriptionurl;
  }
  const res = await cachedFetch(url, { refresh, timeoutMs: 180_000 });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  const size = imageSize(res.body);
  const slug = ref.replace(/^(commons:File:|commons:|loc:|https?:\/\/)/, '').replace(/[^A-Za-z0-9]+/g, '-').slice(0, 60);
  const out = resolve(values.out ?? resolve(CACHE_ROOT, 'archive/preview', `${slug}-${long}${values.region ? `-${values.region.replace(/[^0-9]+/g, '_')}` : ''}.jpg`));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, res.body);
  console.log(`✓ ${out}  ${size ? `${size.width}x${size.height}` : 'size ?'}  ${res.body.length} bytes  (${res.fromCache ? 'cached' : 'fetched'} ${url})`);
  if (values.out && size) {
    const file = relative(resolve(ROOT, 'public'), out);
    console.log(`image: ${JSON.stringify({ file, width: size.width, height: size.height, credit: clip(credit, 200), license: clip(license, 160), pageUrl }, null, 1)}`);
    console.log('(credit and licence are the archive\'s words, to be tidied; open the image before delivering it)');
  }
}

try {
  if (command === 'search') await search(args);
  else if (command === 'info') await info(args);
  else if (command === 'get') await get(args[0]);
  else {
    console.error('usage: npm run -s archive -- search "<query>" … [--source commons,loc] [--maps] | info <ref> … | get <ref> [--out file] [--long px] [--region x,y,w,h]');
    process.exit(2);
  }
} catch (e) {
  console.error(`✗ ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
