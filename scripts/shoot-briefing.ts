/**
 * Screenshots a briefing sentence by sentence, the way a reviewer would click
 * through it with the voice off, so staging and its animation can be checked
 * by eye: the whole briefing in one run.
 *
 *   npm run shoot -- <briefing> [--node a,b] [--sentence 0,3,7] [--frames 1] [--gate] [--all] [--rest]
 *                               [--size 1400x860] [--rows 2] [--sheet-width 1560] [--out dir] [--jobs 4]
 *
 * <briefing> is a briefing id (gettysburg_1863__union), a battle id (every
 * side of it) or words from its title or side ("waterloo french").
 *
 * Starts its own Vite dev server, opens the briefing, walks from the root to
 * each node through the "Ask about" links and clicks each sentence in order,
 * as narration would play them. Each sentence is shot several times while its
 * animation plays: early (camera in flight, pencil starting), midway, and
 * settled; a MOVE, a SIGNAL or a `then` chain gets a frame in the middle of
 * every link, and a looping weather picture one more further round the loop.
 * --frames 1 keeps only the settled frame.
 * The page's clock is stopped and stepped by hand, so a frame marked 0.9 s is
 * the picture 0.9 s after the sentence was picked, whatever the machine's load.
 *
 * Output, in research/<briefingId>/.shots/ (git-ignored):
 *   <nodeId>-<nn>.png        the settled frame of sentence nn
 *   <nodeId>-<nn>.<k>.png    the other frames, k in order of time
 *   <nodeId>-rest.png        the node as it first appears
 *   sheets/<nodeId>-<p>.jpg  contact sheets: --rows sentences each, every frame, with
 *                            the sentence, what its beat asks for, and any flags
 *   _intro.png, _gate.png, _debrief-<choiceId>.png, _truth-<k>.png
 *                            the opening, the decision, each outcome at full length and
 *                            the corrected plot (as plotted, turning, as it was);
 *                            on a whole run, or with --gate
 *   index.html               everything on one page, for a person
 *   index.md                 the same as a list: sheets and flags per node
 *
 * A whole run shoots only what has changed since the last one: a report whose
 * own data (transcript, beats, the exhibits and weather it names, the plots)
 * and the skin's source are as they were is skipped, and so is the gate.
 * --all shoots everything again; --node always shoots the nodes named.
 *
 * Flags. From comparing the chart's pixels between frames:
 *   STILL             nothing on the chart changed while the sentence played
 *   SAME AS PREVIOUS  the settled chart is the previous sentence's, to the pixel
 * Neither is wrong by itself (two sentences about one place); a beat with a
 * gesture, a frame or weather that is STILL is. From measuring the settled page
 * itself (the skin marks its lettering `data-ink` and its plots `data-feature`):
 *   OVERLAP            two pieces of lettering (plot labels, pencilled names and
 *                      notes, dated slips, town names, the weather's name) print
 *                      over each other
 *   UNDER THE TRAY, UNDER A PANEL, OFF THE CHART
 *                      a plot the beat focuses or points at, or the pencil's own
 *                      lettering, is hidden or cut off
 *   HIGHLIGHT CUT OFF  a picked line of the paper on the tray is not wholly in view
 * Prints any console or page error, and exits 1 if there were any.
 *
 * Needs a Chromium build: it uses $CHROME_PATH, or the newest headless shell
 * or Chromium in ~/.cache/ms-playwright. If there is none, run
 * `npx playwright install chromium-headless-shell` once.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium, type Browser, type Page } from 'playwright-core';
import { createServer } from 'vite';
import { splitSentences } from '../src/lib/sentences';
import { gestureChain } from '../src/lib/staging';
import type { BattleManifest, FactionBriefing, Gesture, MapRef, SentenceBeat } from '../src/types/briefing';

const ROOT = resolve(import.meta.dirname, '..');
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    node: { type: 'string' },
    sentence: { type: 'string' },
    frames: { type: 'string' },
    gate: { type: 'boolean', default: false },
    all: { type: 'boolean', default: false },
    size: { type: 'string', default: '1400x860' },
    rows: { type: 'string', default: '2' },
    'sheet-width': { type: 'string', default: '1560' },
    out: { type: 'string' },
    rest: { type: 'boolean', default: false },
    jobs: { type: 'string', default: '4' },
  },
});
const manifest = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus/manifest.json'), 'utf8')) as BattleManifest[];

/** Briefing ids for what was asked: an id, a battle id, or words found in a battle's title or a side's name. */
function briefingIds(words: string[]): string[] {
  const query = words.join(' ').trim();
  const all = manifest.flatMap((m) => m.availableFactions.map((f) => ({ id: f.briefingFile.replace(/\.json$/, ''), text: `${m.battleId} ${m.title} ${f.factionId} ${f.factionName}`.toLowerCase(), battleId: m.battleId })));
  const exact = all.filter((b) => b.id === query || b.battleId === query);
  const found = exact.length ? exact : all.filter((b) => query && query.toLowerCase().split(/\s+/).every((w) => b.text.includes(w)));
  if (!found.length) {
    console.error(`${query ? `No briefing matches "${query}". ` : ''}usage: npm run shoot -- <briefing id | battle id | words from the title> [--node a,b] [--sentence 0,3] [--frames 1] [--gate] [--rest]\n\n${all.map((b) => `  ${b.id}`).join('\n')}`);
    process.exit(2);
  }
  return found.map((b) => b.id);
}
const ids = briefingIds(positionals);
if (values.out && ids.length > 1) throw new Error('--out needs one briefing; this matched ' + ids.join(', '));

const [width, height] = values.size!.split('x').map(Number) as [number, number];
const pickNodes = values.node?.split(',');
const pickSentences = values.sentence?.split(',').map(Number);
const settledOnly = values.frames === '1';
const rows = Math.max(1, Number(values.rows) || 2);
const sheetWidth = Number(values['sheet-width']) || 1560;
const whole = !pickNodes && !pickSentences;

function findChrome(): string {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), '.cache/ms-playwright');
  const dirs = existsSync(cache) ? readdirSync(cache).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d)) : [];
  dirs.sort((a, b) => Number(b.split('-').at(-1)) - Number(a.split('-').at(-1)) || (a.includes('headless') ? -1 : 1));
  for (const d of dirs)
    for (const sub of readdirSync(join(cache, d))) {
      for (const exe of ['chrome-headless-shell', 'chrome']) {
        const p = join(cache, d, sub, exe);
        if (existsSync(p)) return p;
      }
    }
  throw new Error('No Chromium found. Run `npx playwright install chromium-headless-shell` or set CHROME_PATH.');
}

// ---------------------------------------------------------------------------
// When to look: the skin's own timings (WWIIPlottingRoom/staging/Gestures.tsx, TheaterMap.tsx)
// ---------------------------------------------------------------------------

/** Seconds a gesture runs for before the next of its chain starts, and how long its own motion lasts. */
const TURN_S: Partial<Record<Gesture['kind'], number>> = { MOVE: 3.5, SIGNAL: 2.7 };
const MOTION_S: Partial<Record<Gesture['kind'], number>> = { MOVE: 2.8, SIGNAL: 1.8 };
const SETTLED_MS = 2600;

interface Shot {
  ms: number;
  what: string;
  settled?: boolean;
}

/** The moments worth a frame for one beat, in order. */
function shotsFor(beat: SentenceBeat | undefined, briefing: FactionBriefing): Shot[] {
  if (settledOnly) return [{ ms: SETTLED_MS, what: 'settled', settled: true }];
  const chain = gestureChain(beat?.gesture);
  const travels = chain.length > 1 || chain.some((g) => MOTION_S[g.kind]);
  const shots: Shot[] = [{ ms: 350, what: 'early' }];
  let end = SETTLED_MS;
  if (travels) {
    let start = 0;
    chain.forEach((g, i) => {
      shots.push({ ms: Math.round((start + (MOTION_S[g.kind] ?? 2) / 2) * 1000), what: `${g.kind.toLowerCase()} midway${chain.length > 1 ? ` (${i + 1} of ${chain.length})` : ''}` });
      start += TURN_S[g.kind] ?? 1.5;
    });
    // The chain rests 2.4 s before it plays again: look once it has all landed.
    end = Math.max(SETTLED_MS, Math.round(start * 1000) + 500);
  } else shots.push({ ms: 1100, what: 'midway' });
  shots.push({ ms: end, what: 'settled', settled: true });
  const picture = beat?.weather && briefing.weather?.find((w) => w.weatherId === beat.weather!.weatherId);
  if (picture && picture.frames.length > 1 && beat?.weather?.frame === undefined) shots.push({ ms: end + 1800, what: 'weather loop, later' });
  return shots.filter((s, i) => i === 0 || s.ms - shots[i - 1]!.ms >= 300);
}

const refName = (r: MapRef) => ('featureId' in r ? r.featureId : r.label);
function gestureText(g: Gesture): string {
  const parts = [g.kind, g.leg, g.refs.map(refName).join(' → ')];
  if (g.flows) parts.push(g.flows.map((f) => f.map(refName).join(' → ')).join(' | '));
  if (g.mover) parts.push(`mover ${g.mover}`);
  if (g.note) parts.push(`“${g.note}”`);
  if (g.earlier) parts.push(`earlier: ${g.earlier}`);
  return parts.filter(Boolean).join(' ');
}
/** What the beat asks the skin to show, in a line. */
function beatText(beat: SentenceBeat | undefined): string {
  if (!beat) return 'no beat';
  const parts: string[] = [];
  if (beat.focus?.length) parts.push(`focus ${beat.focus.join(', ')}`);
  if (beat.gesture) parts.push(gestureChain(beat.gesture).map(gestureText).join(' ⇒ then '));
  if (beat.frame) parts.push(`frame ${beat.frame.center.lat.toFixed(3)},${beat.frame.center.lon.toFixed(3)} z${beat.frame.zoom}`);
  if (beat.exhibit) parts.push(`exhibit ${beat.exhibit.exhibitId}${beat.exhibit.highlight ? ` [${beat.exhibit.highlight.join(',')}]` : ''}`);
  if (beat.underlay?.length) parts.push(`underlay ${beat.underlay.join(', ')}`);
  if (beat.weather) parts.push(`weather ${beat.weather.weatherId}${beat.weather.frame === undefined ? '' : ` #${beat.weather.frame}`}`);
  return parts.join(' · ');
}

// ---------------------------------------------------------------------------
// What was shot
// ---------------------------------------------------------------------------

interface Frame {
  file: string;
  ms: number;
  what: string;
  settled?: boolean;
}
interface SentenceShots {
  index: number;
  text: string;
  beat: string;
  frames: Frame[];
  /** Chart pixels that differ between the first frame and the settled one, and between this settled frame and the previous sentence's. */
  moved?: number;
  fromPrevious?: number;
  flags: string[];
}
interface NodeShots {
  nodeId: string;
  title: string;
  advisor: string;
  sentences: SentenceShots[];
  sheets: string[];
  /** What it was drawn from (`nodeStamp`); empty when only some sentences were shot again. */
  stamp?: string;
}

/** Fewer differing pixels than this is the same picture (a blinking caret, antialiasing). */
const SAME_PX = 40;

/** A blank page that counts the pixels differing between two screenshots inside `clip`. */
async function differ(browser: Browser) {
  const page = await browser.newPage();
  // A string, not a function: tsx wraps named functions in a helper the page does not have.
  const inPage = `async ({ a, b, clip }) => {
    const w = Math.round(clip.width), h = Math.round(clip.height);
    const pixels = async (s) => {
      const g = new OffscreenCanvas(w, h).getContext('2d');
      g.drawImage(await createImageBitmap(await (await fetch('data:image/png;base64,' + s)).blob()), clip.x, clip.y, w, h, 0, 0, w, h);
      return g.getImageData(0, 0, w, h).data;
    };
    const [pa, pb] = await Promise.all([pixels(a), pixels(b)]);
    let n = 0;
    for (let i = 0; i < pa.length; i += 4) if (Math.abs(pa[i] - pb[i]) + Math.abs(pa[i + 1] - pb[i + 1]) + Math.abs(pa[i + 2] - pb[i + 2]) > 36) n++;
    return n;
  }`;
  const count = (a: Buffer, b: Buffer, clip: { x: number; y: number; width: number; height: number }) =>
    page.evaluate<number>(`(${inPage})(${JSON.stringify({ a: a.toString('base64'), b: b.toString('base64'), clip })})`);
  return { count, close: () => page.close() };
}

// ---------------------------------------------------------------------------
// The page's clock, held still
// ---------------------------------------------------------------------------
// A screenshot takes longer than the motion it is meant to catch, so the page's
// time is stopped and stepped by hand: Playwright's clock drives timers,
// requestAnimationFrame and performance.now (camera, travelling markers,
// weather); CSS animations and transitions and SVG <animate> are paused and
// moved on by the same amount after each step.

const STEP_MS = 50;
/** A string, not a function: tsx wraps named functions in a helper the page does not have. */
const STEPPER = `window.__shootStep = (dt) => {
  const seen = (window.__shootSeen ??= new WeakMap());
  for (const a of document.getAnimations()) {
    const at = seen.has(a) ? seen.get(a) + dt : Number(a.currentTime ?? 0);
    try { a.pause(); a.currentTime = at; } catch {}
    seen.set(a, at);
  }
  for (const svg of document.querySelectorAll('svg')) {
    if (svg.ownerSVGElement) continue;
    const at = seen.has(svg) ? seen.get(svg) + dt / 1000 : svg.getCurrentTime();
    svg.pauseAnimations();
    svg.setCurrentTime(at);
    seen.set(svg, at);
  }
}`;
/** Stop the page's time where it is. */
async function freeze(page: Page): Promise<void> {
  // On a loaded machine the page's clock can run past the instant asked for before the call lands: ask again, further ahead.
  for (const ahead of [50, 400, 2500]) {
    try {
      await page.clock.pauseAt((await page.evaluate<number>('Date.now()')) + ahead);
      break;
    } catch (e) {
      if (ahead === 2500 || !String(e).includes('fast-forward to the past')) throw e;
    }
  }
  await page.evaluate(`${STEPPER}; window.__shootStep(0)`);
}
/** Let `ms` of the page's time pass, in steps small enough that an animation starting inside one is caught near its start. */
async function advance(page: Page, ms: number): Promise<void> {
  for (let left = ms; left > 0; left -= STEP_MS) {
    const dt = Math.min(STEP_MS, left);
    await page.clock.runFor(dt);
    await page.evaluate(`window.__shootStep(${dt})`);
  }
  // React commits what the step changed on a real task; give it one.
  await page.waitForTimeout(40);
  await page.evaluate('window.__shootStep(0)');
}

/**
 * Measures the settled page: lettering that collides or is hidden, and the plots the beat is about.
 * `want` is the feature ids the beat focuses or points at. A string for the same reason as STEPPER.
 */
const CHECKER = `(want) => {
  const chart = document.querySelector('main > div');
  const box = (e) => { const r = e.getBoundingClientRect(); return { x0: r.left, x1: r.right, y0: r.top, y1: r.bottom }; };
  const shown = (e) => {
    for (let n = e; n && n !== chart.parentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.2) return false;
    }
    return true;
  };
  const lap = (a, b) => [Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0)];
  const over = (a, b, by = 4) => lap(a, b).every((d) => d >= by);
  const C = box(chart);
  const figure = chart.querySelector('figure');
  const T = figure && shown(figure) ? box(figure) : null;
  const panels = [...chart.querySelectorAll('.hud-panel')].filter(shown).map(box);
  const out = new Set();
  const say = (b, what) => {
    if (T && over(b, T)) out.add('UNDER THE TRAY: ' + what);
    else if (panels.some((p) => over(b, p))) out.add('UNDER A PANEL: ' + what);
  };

  const inks = [...chart.querySelectorAll('[data-ink]')].filter(shown)
    .map((e) => ({ kind: e.dataset.ink, text: e.textContent.trim(), box: box(e) }))
    .filter((i) => i.text && over(i.box, C, 1));
  const name = (i) => i.kind + ' “' + i.text + '”';
  inks.forEach((a, i) => inks.slice(i + 1).forEach((b) => {
    if (a.kind === 'town' && b.kind === 'town') return;
    if (over(a.box, b.box)) out.add('OVERLAP: ' + name(a) + ' and ' + name(b));
  }));
  for (const i of inks) {
    // Plot labels and towns run off the edge and under the tray as the chart pans: that is the map, not a fault.
    if (i.kind === 'plot' || i.kind === 'town') continue;
    if (i.box.x0 < C.x0 - 4 || i.box.x1 > C.x1 + 4 || i.box.y0 < C.y0 - 4 || i.box.y1 > C.y1 + 4) out.add('OFF THE CHART: ' + name(i));
    say(i.box, name(i));
  }

  for (const id of want) {
    const el = chart.querySelector('[data-feature="' + CSS.escape(id) + '"]');
    if (!el || !shown(el)) continue;
    // The symbol, not its label.
    const parts = [...el.querySelectorAll('path, rect, circle, line, polygon, polyline, ellipse')].map(box).filter((b) => b.x1 > b.x0 || b.y1 > b.y0);
    if (!parts.length) continue;
    const b = { x0: Math.min(...parts.map((p) => p.x0)), x1: Math.max(...parts.map((p) => p.x1)), y0: Math.min(...parts.map((p) => p.y0)), y1: Math.max(...parts.map((p) => p.y1)) };
    if (Math.max(b.x1 - b.x0, b.y1 - b.y0) < 160) {
      const x = (b.x0 + b.x1) / 2, y = (b.y0 + b.y1) / 2;
      const dot = { x0: x - 6, x1: x + 6, y0: y - 6, y1: y + 6 };
      if (x < C.x0 || x > C.x1 || y < C.y0 || y > C.y1) out.add('OFF THE CHART: plot ' + id);
      else say(dot, 'plot ' + id);
    } else {
      // A line or an area: enough of it must show in the clear part of the chart.
      const clear = { x0: C.x0, x1: T ? Math.min(C.x1, T.x0) : C.x1, y0: C.y0, y1: C.y1 };
      if (!over(b, C, 16)) out.add('OFF THE CHART: plot ' + id);
      else if (!over(b, clear, 16)) out.add('UNDER THE TRAY: plot ' + id);
    }
  }

  if (T) {
    const pane = figure.querySelector('.overflow-auto');
    const P = pane ? box(pane) : T;
    for (const e of figure.querySelectorAll('[data-picked="true"]')) {
      const b = box(e);
      if (b.y0 < P.y0 - 2 || b.y1 > P.y1 + 2) out.add('HIGHLIGHT CUT OFF: “' + e.textContent.trim().slice(0, 50) + '”');
    }
  }
  return [...out];
}`;
/** The plotted features a beat is about: what it focuses, and what its gestures point at or move. */
function featuresOf(beat: SentenceBeat | undefined): string[] {
  const ids = new Set(beat?.focus ?? []);
  for (const g of gestureChain(beat?.gesture)) {
    for (const r of [...g.refs, ...(g.flows ?? []).flat()]) if ('featureId' in r) ids.add(r.featureId);
    if (g.mover) ids.add(g.mover);
  }
  return [...ids];
}

// ---------------------------------------------------------------------------
// What has changed since the last run
// ---------------------------------------------------------------------------

const digest = (parts: unknown) => createHash('sha1').update(JSON.stringify(parts)).digest('hex').slice(0, 16);
/** Source files as they stand, by size and time of writing. */
function filesUnder(dir: string, keep: (path: string) => boolean = () => true): string[] {
  const seen: string[] = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(dir, e.name);
    if (e.isDirectory()) seen.push(...filesUnder(path, keep));
    else if (keep(path)) seen.push(`${path}:${statSync(path).size}:${statSync(path).mtimeMs}`);
  }
  return seen;
}
const BASEMAP = /[\\/]basemaps[\\/]/;
/** The skin and this script: any edit to either means every picture may differ. Basemaps are counted per theater (`theaterStamp`). */
const SOURCE_STAMP = digest([...filesUnder(join(ROOT, 'src'), (p) => !BASEMAP.test(p)), statSync(join(ROOT, 'scripts/shoot-briefing.ts')).mtimeMs]);
/** One theater's land and terrain: the files named after it (carmelRidge.ts, terrain/CARMEL_RIDGE.json), or every basemap where none is. */
function theaterStamp(theaterId: string): string {
  const plain = (name: string) => name.replace(/\.[a-z]+$/, '').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
  const all = filesUnder(join(ROOT, 'src'), (p) => BASEMAP.test(p));
  const own = all.filter((f) => plain(f.split(':')[0]!.split(/[\\/]/).at(-1)!) === plain(theaterId));
  return digest(own.length ? [...own, ...all.filter((f) => /index\.ts:/.test(f))] : all);
}
/** Everything one report's pictures are drawn from. */
function nodeStamp(briefing: FactionBriefing, nodeId: string, route: string[]): string {
  const node = briefing.nodes[nodeId]!;
  const exhibits = new Set((node.beats ?? []).flatMap((b) => [b.exhibit?.exhibitId, ...(b.underlay ?? [])]));
  const weather = new Set((node.beats ?? []).map((b) => b.weather?.weatherId));
  return digest([SOURCE_STAMP, theaterStamp(briefing.theaterId), values.size, settledOnly, rows, sheetWidth, node, route.map((n) => briefing.nodes[n]?.title), briefing.theaterId, briefing.mapFeatures, briefing.setting, briefing.commander, briefing.commanderTitle, briefing.flag, briefing.advisors, briefing.sources, (briefing.exhibits ?? []).filter((e) => exhibits.has(e.exhibitId)), (briefing.weather ?? []).filter((w) => weather.has(w.weatherId))]);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PAGE_CSS = `
  body { margin: 0; padding: 12px; background: #14161a; color: #e8e2d2; font: 15px/1.45 system-ui, sans-serif; }
  h1 { font-size: 22px; margin: 4px 0 12px; } h2 { font-size: 18px; margin: 28px 0 8px; color: #f0c674; }
  .s { margin: 0 0 14px; border: 1px solid #3a3f48; background: #1c1f25; }
  .cap { padding: 7px 10px; }
  .cap b { color: #f0c674; } .cap .beat { color: #9fb4c8; font: 13px/1.4 ui-monospace, monospace; display: block; margin-top: 2px; }
  .flag { background: #b5482f; color: #fff; padding: 1px 6px; margin-left: 6px; font: 600 12px/1.5 system-ui; border-radius: 2px; }
  .fr { display: grid; grid-template-columns: 2fr 1fr; gap: 4px; padding: 0 4px 4px; }
  .fr.one { grid-template-columns: 1fr; }
  .side { display: flex; flex-direction: column; gap: 4px; height: 0; min-height: 100%; }
  .f { position: relative; display: block; min-height: 0; flex: 1; }
  .f img { display: block; width: 100%; height: 100%; object-fit: contain; object-position: top right; }
  .big img { height: auto; }
  .f span { position: absolute; left: 0; bottom: 0; background: #000c; color: #fff; font: 12px/1.6 ui-monospace, monospace; padding: 0 6px; }
  .extra img { max-width: 100%; display: block; margin-bottom: 10px; border: 1px solid #3a3f48; }
`;
function sentenceHtml(node: NodeShots, s: SentenceShots, prefix: string): string {
  const frame = (f: Frame, cls = '') => `<a class="f ${cls}" href="${prefix}${f.file}"><img src="${prefix}${f.file}"><span>${(f.ms / 1000).toFixed(1)} s · ${esc(f.what)}</span></a>`;
  const settled = s.frames.find((f) => f.settled) ?? s.frames.at(-1)!;
  const others = s.frames.filter((f) => f !== settled);
  return `<div class="s"><div class="cap"><b>${esc(node.nodeId)} · sentence ${String(s.index).padStart(2, '0')}</b>${s.flags.map((f) => `<span class="flag">${esc(f)}</span>`).join('')}<br>${esc(s.text)}<span class="beat">${esc(s.beat)}</span></div><div class="fr${others.length ? '' : ' one'}">${frame(settled, 'big')}${others.length ? `<div class="side">${others.map((f) => frame(f)).join('')}</div>` : ''}</div></div>`;
}
const htmlPage = (title: string, body: string) => `<!doctype html><meta charset="utf-8"><title>${esc(title)}</title><style>${PAGE_CSS}</style>${body}`;

// ---------------------------------------------------------------------------

// No file watching: an edit made while this runs must not reload the pages being shot.
const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 0, strictPort: false, hmr: false, watch: null } });
await server.listen();
const base = server.resolvedUrls?.local[0];
if (!base) throw new Error('Vite did not report a URL');
const browser = await chromium.launch({ executablePath: findChrome() });
let failed = false;

async function shootBriefing(id: string): Promise<void> {
  const briefing = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus', `${id}.json`), 'utf8')) as FactionBriefing;
  const factionId = manifest.find((m) => m.battleId === briefing.battleId)?.availableFactions.find((f) => f.briefingFile === `${id}.json`)?.factionId;
  if (!factionId) throw new Error(`${id}.json is not in manifest.json`);
  const outDir = resolve(values.out ?? join(ROOT, 'research', id, '.shots'));
  const sheetDir = join(outDir, 'sheets');
  const dataDir = join(outDir, '.index');
  // Start clean when asked to, or when what is there was not made by this version (no record of what it was drawn from).
  if (whole && (values.all || !existsSync(dataDir))) for (const f of existsSync(outDir) ? readdirSync(outDir) : []) if (/\.png$|^index\.|^sheets$|^\.index$/.test(f)) rmSync(join(outDir, f), { recursive: true });
  for (const d of [outDir, sheetDir, dataDir]) mkdirSync(d, { recursive: true });

  const errors: string[] = [];
  let saved = 0;
  const watch = (page: Page) => {
    page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
    page.on('pageerror', (e) => errors.push(`page: ${e.message}`));
  };
  const open = async (page: Page, begin = true) => {
    await page.clock.resume().catch(() => {});
    await page.goto(`${base}?battle=${briefing.battleId}&faction=${factionId}`);
    await page.getByRole('button', { name: 'Begin the briefing' }).waitFor({ timeout: 90000 });
    await page.getByLabel('Read the reports aloud').uncheck();
    if (!begin) return;
    await page.click('text=Begin the briefing');
    // The intro fades, the room is laid out, then the camera flies to the first report.
    await page.waitForTimeout(3300);
  };

  /** Node ids from the root to `target`, following keyword anchors (breadth first, so the shortest route). */
  function routeTo(target: string): string[] {
    const prev = new Map<string, string | null>([[briefing.rootNodeId, null]]);
    const queue = [briefing.rootNodeId];
    while (queue.length) {
      const at = queue.shift()!;
      if (at === target) break;
      for (const a of briefing.nodes[at]?.keywordAnchors ?? []) if (!prev.has(a.targetNodeId)) (prev.set(a.targetNodeId, at), queue.push(a.targetNodeId));
    }
    const path: string[] = [];
    for (let n: string | null | undefined = target; n; n = prev.get(n)) path.unshift(n);
    return path;
  }

  if (pickNodes) for (const n of pickNodes) if (!briefing.nodes[n]) console.warn(`! ${id} has no node "${n}" (it has ${Object.keys(briefing.nodes).join(', ')})`);
  const read = <T,>(file: string): T | undefined => (existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as T) : undefined);
  const stampOf = (n: string) => nodeStamp(briefing, n, routeTo(n));
  /** Shot already, from exactly what is there now. */
  const current = (n: string) => {
    const last = read<NodeShots>(join(dataDir, `${n}.json`));
    return !!last?.stamp && last.stamp === stampOf(n) && last.sentences.every((s) => s.frames.every((f) => existsSync(join(outDir, f.file)))) && last.sheets.every((f) => existsSync(join(outDir, f)));
  };
  // A report that has left the briefing takes its pictures with it.
  if (whole)
    for (const f of readdirSync(dataDir)) {
      const gone = f.replace(/\.json$/, '');
      if (gone.startsWith('_') || briefing.nodes[gone]) continue;
      for (const dir of [outDir, sheetDir]) for (const g of readdirSync(dir)) if (g.startsWith(`${gone}-`) && /^-(\d+(\.\d+)?|rest)\.(png|jpg)$/.test(g.slice(gone.length))) rmSync(join(dir, g));
      rmSync(join(dataDir, f));
    }
  const asked = Object.keys(briefing.nodes).filter((n) => !pickNodes || pickNodes.includes(n));
  const nodeIds = asked.filter((n) => !whole || !current(n));
  const skipped = asked.length - nodeIds.length;
  const gateFile = join(dataDir, '_gate.json');
  const gateStamp = digest([SOURCE_STAMP, theaterStamp(briefing.theaterId), values.size, { ...briefing, nodes: undefined }, briefing.nodes[briefing.rootNodeId]]);
  const gateDue = values.gate || (whole && !(read<{ stamp: string }>(gateFile)?.stamp === gateStamp && existsSync(join(outDir, '_intro.png'))));
  const queue = [...nodeIds];

  async function writeSheets(page: Page, shots: NodeShots): Promise<void> {
    for (const f of readdirSync(sheetDir)) if (f.startsWith(`${shots.nodeId}-`) && /^-\d+\.jpg$/.test(f.slice(shots.nodeId.length))) rmSync(join(sheetDir, f));
    shots.sheets = [];
    const tmp = join(sheetDir, `.${shots.nodeId}.html`);
    for (let p = 0; p * rows < shots.sentences.length; p++) {
      const part = shots.sentences.slice(p * rows, p * rows + rows);
      writeFileSync(tmp, htmlPage(shots.nodeId, part.map((s) => sentenceHtml(shots, s, '../')).join('')));
      await page.setViewportSize({ width: sheetWidth, height: 600 });
      await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
      const file = `sheets/${shots.nodeId}-${String(p + 1).padStart(2, '0')}.jpg`;
      await page.screenshot({ path: join(outDir, file), fullPage: true, type: 'jpeg', quality: 88 });
      shots.sheets.push(file);
    }
    rmSync(tmp);
  }

  async function shootNodes(): Promise<void> {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.clock.install();
    watch(page);
    const sheetPage = await browser.newPage();
    const diff = await differ(browser);

    for (let nodeId = queue.shift(); nodeId; nodeId = queue.shift()) {
      const node = briefing.nodes[nodeId]!;
      const dataFile = join(dataDir, `${nodeId}.json`);
      if (!pickSentences) for (const f of readdirSync(outDir)) if (f.startsWith(`${nodeId}-`) && /^-(\d\d(\.\d+)?|rest)\.png$/.test(f.slice(nodeId.length))) rmSync(join(outDir, f));
      await open(page);
      for (const step of routeTo(nodeId).slice(1)) {
        await page.getByRole('button', { name: /^Follow-ups/ }).click();
        await page.locator('dialog[open] button.inquiry', { hasText: briefing.nodes[step]!.title }).first().click();
        await page.waitForTimeout(2200);
      }
      await freeze(page);
      let previous = await page.screenshot(values.rest || whole ? { path: join(outDir, `${nodeId}-rest.png`) } : {});
      if (values.rest || whole) saved++;
      await page.getByRole('button', { name: 'Guided reading' }).dispatchEvent('click');
      await page.getByRole('button', { name: 'Full transcript' }).dispatchEvent('click');
      const chart = (await page.locator('.briefing-chart').boundingBox())!;
      let periodMap = false;

      const sentences = splitSentences(node.transcript);
      const last = pickSentences ? read<NodeShots>(dataFile) : undefined;
      const kept = last?.sentences ?? [];
      const advisor = briefing.advisors.find((a) => a.role === node.advisorRole);
      const shots: NodeShots = { nodeId, title: node.title, advisor: advisor ? `${advisor.rank} ${advisor.name}` : node.advisorRole, sentences: [], sheets: [], stamp: !pickSentences || last?.stamp === stampOf(nodeId) ? stampOf(nodeId) : '' };
      let consecutive = true;
      for (let i = 0; i < sentences.length; i++) {
        if (pickSentences && !pickSentences.includes(i)) {
          consecutive = false;
          continue;
        }
        const pick = page.locator('.report-lines button').nth(i);
        if ((await pick.count()) === 0) {
          console.warn(`! ${nodeId}: not staged, sentences cannot be picked`);
          break;
        }
        const beat = node.beats?.[i];
        const stem = `${nodeId}-${String(i).padStart(2, '0')}`;
        for (const f of readdirSync(outDir)) if (f.startsWith(`${stem}.`)) rmSync(join(outDir, f));
        const frames: Frame[] = [];
        const images: Buffer[] = [];
        await pick.dispatchEvent('click');
        if (beat?.exhibit) {
          const exhibit = page.getByRole('button', { name: 'View exhibit' });
          if (await exhibit.count()) await exhibit.dispatchEvent('click');
        }
        if (!!beat?.underlay?.length !== periodMap) {
          const tools = page.getByRole('button', { name: 'Map', exact: true });
          await tools.dispatchEvent('click');
          await page.getByRole('button', { name: /^Period map/ }).dispatchEvent('click');
          await tools.dispatchEvent('click');
          periodMap = !periodMap;
        }
        await page.evaluate('window.__shootStep(0)');
        let ms = 0;
        for (const [k, shot] of shotsFor(beat, briefing).entries()) {
          await advance(page, shot.ms - ms);
          ms = shot.ms;
          // A paper or a period sheet arrives over the network, on real time.
          if (shot.settled) await page.waitForLoadState('networkidle').catch(() => {});
          const file = shot.settled ? `${stem}.png` : `${stem}.${k + 1}.png`;
          images.push(await page.screenshot({ path: join(outDir, file) }));
          frames.push({ file, ms, what: shot.what, settled: shot.settled });
          saved++;
        }
        const settled = images[frames.findIndex((f) => f.settled)]!;
        const entry: SentenceShots = { index: i, text: sentences[i]!.text, beat: beatText(beat), frames, flags: [] };
        if (images.length > 1) {
          // Motion anywhere in the sentence: each frame against the next.
          entry.moved = 0;
          for (let k = 1; k < images.length; k++) entry.moved = Math.max(entry.moved, await diff.count(images[k - 1]!, images[k]!, chart));
          if (entry.moved < SAME_PX) entry.flags.push(beat?.gesture || beat?.frame || beat?.weather ? 'STILL: its gesture, frame or weather did not move' : 'STILL');
        }
        if (consecutive || i === 0) {
          entry.fromPrevious = await diff.count(previous, settled, chart);
          if (entry.fromPrevious < SAME_PX) entry.flags.push(i === 0 ? 'SAME AS THE NODE AT REST' : 'SAME AS PREVIOUS');
        }
        entry.flags.push(...(await page.evaluate<string[]>(`(${CHECKER})(${JSON.stringify(featuresOf(beat))})`)));
        previous = settled;
        consecutive = true;
        shots.sentences.push(entry);
      }
      if (pickSentences) shots.sentences = [...kept.filter((k) => !shots.sentences.some((s) => s.index === k.index) && k.index < sentences.length), ...shots.sentences].sort((a, b) => a.index - b.index);
      await writeSheets(sheetPage, shots);
      writeFileSync(dataFile, JSON.stringify(shots, null, 1));
    }
    await Promise.all([page.close(), sheetPage.close(), diff.close()]);
  }

  /** The opening, the decision, every outcome at full length, and the corrected plot turning over. */
  async function shootGate(): Promise<void> {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.clock.install();
    watch(page);
    const shot = async (name: string, options: Parameters<Page['screenshot']>[0] = {}) => (await page.screenshot({ path: join(outDir, name), ...options }), saved++);
    /** Grow the window until the whole dialog shows, so one screenshot holds it. */
    const fit = async () => {
      for (let i = 0; i < 2; i++) {
        const full = await page.locator('dialog[open], [role=dialog]:not(:has(dialog[open]))').evaluate((el) => el.scrollHeight);
        await page.setViewportSize({ width, height: Math.max(height, full) });
        await page.waitForTimeout(250);
      }
    };
    await open(page, false);
    await page.waitForTimeout(1500);
    await shot('_intro.png');
    const choices = briefing.decisionGate.choices;
    for (const [i, choice] of choices.entries()) {
      await page.setViewportSize({ width, height });
      await open(page);
      await page.getByRole('button', { name: 'Review orders' }).click();
      await page.waitForTimeout(500);
      if (i === 0) {
        await fit();
        await shot('_gate.png');
      }
      await page.locator('[role=dialog] [role=radiogroup] [role=radio]').nth(i).click();
      await page.getByRole('button', { name: 'Confirm order' }).click();
      if (manifest.find(m => m.battleId === briefing.battleId)?.availableFactions.length === 2) {
        await page.getByRole('button', { name: 'Reveal history' }).click();
      }
      await page.waitForTimeout(600);
      if (briefing.replay) {
        await page.getByRole('button', {name: 'Debrief', exact: true}).click();
        await page.waitForTimeout(400);
      }
      await page.locator('article > details, [aria-label="Decision"] details').evaluateAll(items => {
        for (const d of items) d.setAttribute('open', '');
      });
      await fit();
      await page.waitForTimeout(1500);
      await shot(`_debrief-${choice.choiceId}.png`);
      if (!choice.isHistorical || !briefing.decisionGate.groundTruthMap) continue;
      await page.getByRole('navigation', { name: 'Debrief sections' }).getByRole('button', { name: 'Map' }).click();
      const truth = page.locator('section[aria-labelledby=truth-map-heading]');
      await truth.waitFor();
      await fit();
      await truth.scrollIntoViewIfNeeded();
      const clip = await truth.boundingBox();
      if (!clip || clip.width < 2 || clip.height < 2) {
        console.warn(`! ${id}: the corrected plot is not on the page (folded away, or not laid out); not shot`);
        continue;
      }
      await shot('_truth-1.png', { clip });
      await freeze(page);
      await truth.locator('[role=radio]').nth(1).click(); // "As it was", or "As the story has it" for a legend
      await advance(page, 500);
      await shot('_truth-2.png', { clip });
      await advance(page, 1600);
      await shot('_truth-3.png', { clip });
    }
    await page.close();
    writeFileSync(gateFile, JSON.stringify({ stamp: gateStamp }));
  }

  // Warm Vite's transform cache with one page before the rest pile in.
  const jobs = Math.max(1, Math.min(Number(values.jobs) || 1, nodeIds.length));
  const work = Array.from({ length: jobs }, async (_, i) => (await new Promise((r) => setTimeout(r, i ? 2500 + i * 300 : 0)), shootNodes()));
  if (gateDue) work.push((async () => (await new Promise((r) => setTimeout(r, nodeIds.length ? 4000 : 0)), shootGate()))());
  await Promise.all(work);

  // The index covers every node shot so far, not just this run's.
  const nodes = Object.keys(briefing.nodes).flatMap((n) => (existsSync(join(dataDir, `${n}.json`)) ? [JSON.parse(readFileSync(join(dataDir, `${n}.json`), 'utf8')) as NodeShots] : []));
  const extras = readdirSync(outDir).filter((f) => /^_.*\.png$/.test(f)).sort((a, b) => Number(b.startsWith('_intro')) - Number(a.startsWith('_intro')) || Number(b.startsWith('_gate')) - Number(a.startsWith('_gate')) || a.localeCompare(b));
  const flagged = nodes.flatMap((n) => n.sentences.filter((s) => s.flags.length).map((s) => `${n.nodeId}-${String(s.index).padStart(2, '0')}: ${s.flags.join('; ')} (${s.beat})`));
  writeFileSync(
    join(outDir, 'index.html'),
    htmlPage(
      id,
      `<h1>${esc(id)}</h1><p>${nodes.reduce((n, x) => n + x.sentences.length, 0)} sentences in ${nodes.length} of ${Object.keys(briefing.nodes).length} reports. Each sentence: the settled frame, then the frames taken while it played. Click a frame for full size.</p>` +
        nodes.map((n) => `<h2 id="${esc(n.nodeId)}">${esc(n.title)} · ${esc(n.advisor)} · ${esc(n.nodeId)}</h2>${n.sentences.map((s) => sentenceHtml(n, s, '')).join('')}`).join('') +
        (extras.length ? `<h2>Opening, decision and debrief</h2><div class="extra">${extras.map((f) => `<p>${esc(f)}</p><a href="${f}"><img src="${f}"></a>`).join('')}</div>` : ''),
    ),
  );
  writeFileSync(
    join(outDir, 'index.md'),
    [
      `# ${id}: screenshots`,
      '',
      `Shot at ${width}x${height}. Sheets hold ${rows} sentence(s) each; full-size frames are \`<node>-<nn>.png\` (settled) and \`<node>-<nn>.<k>.png\`.`,
      '',
      `## Flags (${flagged.length})`,
      '',
      ...(flagged.length ? flagged.map((f) => `- ${f}`) : ['None.']),
      '',
      ...nodes.flatMap((n) => [`## ${n.nodeId}: ${n.title} (${n.advisor}), ${n.sentences.length} sentences`, '', ...n.sheets.map((s, p) => `- ${s}: sentences ${n.sentences.slice(p * rows, p * rows + rows).map((x) => x.index).join(', ')}`), '']),
      ...(extras.length ? ['## Opening, decision and debrief', '', ...extras.map((f) => `- ${f}`), ''] : []),
    ].join('\n'),
  );

  console.log(`✓ ${id}: ${saved} screenshots${skipped || (whole && !gateDue) ? ` (unchanged and left alone: ${[skipped && `${skipped} of ${asked.length} reports`, whole && !gateDue && 'the gate'].filter(Boolean).join(', ')}; --all shoots everything)` : ''}, ${nodes.reduce((n, x) => n + x.sheets.length, 0)} sheets in ${outDir}`);
  console.log(`  index: ${join(outDir, 'index.md')} (and index.html)`);
  if (flagged.length) console.log(`  ${flagged.length} flagged:\n    ${flagged.join('\n    ')}`);
  if (errors.length) {
    console.error(`✗ ${errors.length} browser error(s):\n  ${[...new Set(errors)].join('\n  ')}`);
    failed = true;
  }
}

try {
  for (const id of ids) await shootBriefing(id);
} finally {
  await browser.close();
  await server.close();
}
if (failed) process.exitCode = 1;
