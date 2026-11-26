/**
 * Cuts a piece out of a map scan on disk, enlarged, with a pixel grid over it, so
 * that lines can be read off it by eye and what was read can be checked against it.
 *
 *   npm run -s mapcrop -- <image> --out <file.png> [--region x,y,w,h] [--scale 2] [--grid 100] [--overlay traces.json] [--only id,id]
 *
 * --region   the part to cut, in the image's own pixels from its top-left corner (default: all of it)
 * --scale    enlargement of the cut (default: whatever brings its long side to about 1600 px)
 * --grid     a line every N image pixels, each labelled with its x or y in the image's own
 *            pixels (default 100; 0 for none). Read coordinates off these labels.
 * --overlay  a JSON file { "lines": [{ "id": "...", "px": [[x, y], ...], "color": "#f0f" }] } in
 *            image pixels: each line is drawn over the scan with its id, so a trace can be
 *            compared with the printed line it follows. `--only` draws just the ids named.
 * Prints the image's size. Uses the headless Chromium that `npm run shoot` uses.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, region: { type: 'string' }, scale: { type: 'string' }, grid: { type: 'string', default: '100' }, overlay: { type: 'string' }, only: { type: 'string' } },
});
const file = positionals[0];
if (!file || !values.out) {
  console.error('usage: npm run -s mapcrop -- <image> --out <file.png> [--region x,y,w,h] [--scale 2] [--grid 100] [--overlay traces.json] [--only id,id]');
  process.exit(2);
}

function findChrome(): string {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), '.cache/ms-playwright');
  const dirs = existsSync(cache) ? readdirSync(cache).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d)) : [];
  dirs.sort((a, b) => Number(b.split('-').at(-1)) - Number(a.split('-').at(-1)) || (a.includes('headless') ? -1 : 1));
  for (const d of dirs)
    for (const sub of readdirSync(join(cache, d)))
      for (const exe of ['chrome-headless-shell', 'chrome']) {
        const p = join(cache, d, sub, exe);
        if (existsSync(p)) return p;
      }
  throw new Error('No Chromium found. Run `npx playwright install chromium-headless-shell` or set CHROME_PATH.');
}

const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' }[extname(file).toLowerCase()] ?? 'image/jpeg';
const data = `data:${mime};base64,${readFileSync(resolve(file)).toString('base64')}`;
const only = values.only ? new Set(values.only.split(',')) : null;
const lines = values.overlay ? (JSON.parse(readFileSync(resolve(values.overlay), 'utf8')) as { lines: { id: string; px: [number, number][]; color?: string }[] }).lines.filter((l) => !only || only.has(l.id)) : [];

const browser = await chromium.launch({ executablePath: findChrome() });
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
await page.setContent('<canvas id="c"></canvas>');
// tsx names inner functions through a helper that does not exist in the page.
await page.evaluate('globalThis.__name = (f) => f');
const size = await page.evaluate(
  async ({ data, region, scale, grid, lines }) => {
    const img = new Image();
    img.src = data;
    await img.decode();
    const [x, y, w, h] = region ?? [0, 0, img.naturalWidth, img.naturalHeight];
    const k = scale ?? Math.min(4, 1600 / Math.max(w, h));
    const c = document.getElementById('c') as HTMLCanvasElement;
    c.width = Math.round(w * k);
    c.height = Math.round(h * k);
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, x, y, w, h, 0, 0, c.width, c.height);
    if (grid > 0) {
      ctx.font = '11px sans-serif';
      ctx.lineWidth = 1;
      const label = (text: string, lx: number, ly: number) => {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.fillRect(lx - 1, ly - 10, ctx.measureText(text).width + 3, 12);
        ctx.fillStyle = '#b00060';
        ctx.fillText(text, lx, ly);
      };
      ctx.strokeStyle = 'rgba(176,0,96,0.35)';
      for (let gx = Math.ceil(x / grid) * grid; gx <= x + w; gx += grid) {
        const px = (gx - x) * k;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, c.height);
        ctx.stroke();
        label(String(gx), px + 2, 11);
        label(String(gx), px + 2, c.height - 3);
      }
      for (let gy = Math.ceil(y / grid) * grid; gy <= y + h; gy += grid) {
        const py = (gy - y) * k;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(c.width, py);
        ctx.stroke();
        label(String(gy), 2, py - 2);
        label(String(gy), c.width - 34, py - 2);
      }
    }
    const palette = ['#ff00c8', '#00c8ff', '#ffb000', '#00d060', '#9060ff', '#ff4040'];
    lines.forEach((l, i) => {
      const color = l.color ?? palette[i % palette.length]!;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      l.px.forEach(([px, py], j) => (j ? ctx.lineTo((px - x) * k, (py - y) * k) : ctx.moveTo((px - x) * k, (py - y) * k)));
      ctx.stroke();
      ctx.fillStyle = color;
      for (const [px, py] of l.px) ctx.fillRect((px - x) * k - 2.5, (py - y) * k - 2.5, 5, 5);
      const [fx, fy] = l.px[0] ?? [0, 0];
      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fillRect((fx - x) * k + 5, (fy - y) * k - 12, ctx.measureText(l.id).width + 4, 15);
      ctx.fillStyle = color;
      ctx.fillText(l.id, (fx - x) * k + 7, (fy - y) * k);
    });
    return { width: img.naturalWidth, height: img.naturalHeight, out: [c.width, c.height] };
  },
  { data, region: values.region ? (values.region.split(',').map(Number) as [number, number, number, number]) : null, scale: values.scale ? Number(values.scale) : null, grid: Number(values.grid), lines },
);
await page.locator('#c').screenshot({ path: resolve(values.out) });
await browser.close();
console.log(`${file}: ${size.width} x ${size.height} px; wrote ${values.out} (${size.out[0]} x ${size.out[1]})`);
