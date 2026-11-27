/**
 * Screenshots a briefing's replay shot by shot, so the works, the torn ground and
 * where every force stands can be checked by eye without sitting through it.
 *
 *   npm run shoot:replay -- <briefingId> [--shot 0,3,7] [--u 0.5,1] [--live 1.4] [--other] [--size 1400x860] [--out dir]
 *
 * A telling that cuts between charts is shot on whichever chart each act names
 * (`scene.theaterId`), and an act on no chart (`scene.offChart`) as the desk the
 * skin lays out in place of a map; index.md says which, with the shot's clock.
 *
 * Opens each shot paused at each `--u` (how far through it, 0 to 1; default
 * 0.5 and 1) by the replay's own link (?replay=1&shot=N&u=U&voice=0). Paused,
 * the chart shows what the data says and nothing in flight: works in their
 * state, shell holes, gas, men in their trenches. `--live S` also plays each
 * shot from the first `--u` for S seconds and shoots it then, shell bursts,
 * smoke and all.
 *
 * Output, in research/<briefingId>/.shots/replay/ (git-ignored):
 *   <nn>-u<percent>.png, <nn>-live.png   one per moment; nn is the shot's index
 *   index.md                              each shot's scene, words and events
 * Prints any console or page error and exits 1 if there were any.
 *
 * Needs a Chromium build, found as `npm run shoot` finds it.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import type { BattleManifest, FactionBriefing } from '../src/types/briefing';

const ROOT = resolve(import.meta.dirname, '..');
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { shot: { type: 'string' }, u: { type: 'string', default: '0.5,1' }, live: { type: 'string' }, other: { type: 'boolean' }, size: { type: 'string', default: '1400x860' }, out: { type: 'string' } },
});
const id = positionals[0];
if (!id) {
  console.error('usage: npm run shoot:replay -- <briefingId> [--shot 0,3] [--u 0.5,1] [--live 1.4] [--other] [--size 1400x860]');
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

const briefing = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus', `${id}.json`), 'utf8')) as FactionBriefing;
if (!briefing.replay) throw new Error(`${id} has no replay`);
const manifest = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus/manifest.json'), 'utf8')) as BattleManifest[];
const factionId = manifest.find((m) => m.battleId === briefing.battleId)?.availableFactions.find((f) => f.briefingFile === `${id}.json`)?.factionId;
if (!factionId) throw new Error(`${id}.json is not in manifest.json`);

const replay = briefing.replay;
const shots = replay.scenes.flatMap((scene) => scene.shots.map((shot) => ({ scene, shot })));
const chartOf = (scene: (typeof shots)[number]['scene']) => (scene.offChart ? 'off the chart' : (scene.theaterId ?? replay.theaterId ?? briefing.theaterId));
const pick = values.shot ? values.shot.split(',').map(Number) : shots.map((_, i) => i);
const us = values.u!.split(',').map(Number);
const live = values.live ? Number(values.live) : 0;
const [width, height] = values.size!.split('x').map(Number) as [number, number];
const outDir = resolve(values.out ?? join(ROOT, 'research', id, '.shots', 'replay'));
mkdirSync(outDir, { recursive: true });

const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 0, strictPort: false, hmr: false, watch: null } });
await server.listen();
const base = server.resolvedUrls?.local[0];
if (!base) throw new Error('Vite did not report a URL');
const browser = await chromium.launch({ executablePath: findChrome() });
const page = await browser.newPage({ viewport: { width, height } });
const errors: string[] = [];
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
page.on('pageerror', (e) => errors.push(`page: ${e.message}`));

const nn = (i: number) => String(i).padStart(2, '0');
const lines = [`# Replay shots: ${id}`, ''];
let saved = 0;
for (const i of pick) {
  const s = shots[i];
  if (!s) {
    console.warn(`! no shot ${i} (the replay has ${shots.length})`);
    continue;
  }
  const prev = shots[i - 1];
  const cut = !prev || chartOf(prev.scene) !== chartOf(s.scene);
  lines.push(`## ${nn(i)} · ${s.scene.title} (${s.scene.when}${s.scene.light && s.scene.light !== 'DAY' ? `, ${s.scene.light.toLowerCase()}` : ''}${s.scene.conditions ? `, ${s.scene.conditions.join(' ').toLowerCase()}` : ''})`, '', `Chart: ${chartOf(s.scene)}${cut && prev ? ` (a cut from ${chartOf(prev.scene)})` : ''}${s.scene.place ? ` · place: ${s.scene.place}` : ''}${s.shot.clock ? ` · clock: ${s.shot.clock.local} ${s.shot.clock.zone}` : ''}${s.shot.exhibit ? ` · exhibit: ${s.shot.exhibit}` : ''}`, '', s.shot.text, ...(s.shot.words ? ['', `> ${s.shot.words.text} (${s.shot.words.by})`] : []), '', `Events: ${s.shot.events.map((e) => [e.kind, e.force ?? e.forces?.join('+') ?? e.work ?? '', e.weapon ?? e.weight ?? e.state ?? '', e.into ? `into ${e.into}` : ''].filter(Boolean).join(' ')).join('; ') || 'none'}`, '');
  const open = async (u: number) => {
    await page.goto(`${base}?battle=${briefing.battleId}&faction=${factionId}&replay=${values.other ? 'other' : '1'}&shot=${i}&u=${u}&voice=0`);
    // A chart has its canvas; an act on no chart is a desk with none.
    await page.waitForSelector('[aria-label="What happened"] [data-stage]', { timeout: 60000, state: 'attached' });
    if ((await page.getAttribute('[aria-label="What happened"] [data-stage]', 'data-stage')) !== 'OFF') await page.waitForSelector('[aria-label="What happened"] [data-stage] canvas', { timeout: 60000, state: 'attached' });
    // The paused replay lays a play button over the middle of the chart: out of the picture.
    await page.addStyleTag({ content: '[aria-label="What happened"] button[aria-label="Play"].absolute { opacity: 0 !important; }' });
    // The terrain and the backdrop round it load as the chart looks at them.
    await page.waitForTimeout(1300);
  };
  for (const u of us) {
    await open(u);
    const file = `${nn(i)}-u${String(Math.round(u * 100)).padStart(3, '0')}.png`;
    await page.screenshot({ path: join(outDir, file) });
    lines.push(`- ${file}`);
    saved++;
  }
  if (live > 0) {
    await open(us[0] ?? 0);
    await page.keyboard.press(' ');
    await page.waitForTimeout(live * 1000);
    const file = `${nn(i)}-live.png`;
    await page.screenshot({ path: join(outDir, file) });
    lines.push(`- ${file} (played for ${live} s)`);
    saved++;
  }
  lines.push('');
}
writeFileSync(join(outDir, 'index.md'), `${lines.join('\n')}\n`);
await browser.close();
await server.close();
console.log(`${errors.length ? '✗' : '✓'} ${id}: ${saved} frames of ${pick.length} shots in ${outDir}`);
if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exit(1);
}
