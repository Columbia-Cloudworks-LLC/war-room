// fallow-ignore-file unused-file
/**
 * Looks at a chart by URL: `npx tsx research/terra_nova_1912__common/engine-shots/look.ts <port> <out-prefix> "<query>" [begin] [x,y,dz ...]`.
 * Shoots the opening; with `begin`, clicks "Begin the briefing" and shoots again after the flight; each further
 * `x,y,dz` wheels the chart at that point (dz < 0 zooms in) and shoots.
 */
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
const [port, out, query, ...steps] = process.argv.slice(2);
const cache = resolve(homedir(), '.cache/ms-playwright');
const dir = readdirSync(cache).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d)).sort().pop()!;
const exe = [`${cache}/${dir}/chrome-linux/headless_shell`, `${cache}/${dir}/chrome-linux/chrome`, `${cache}/${dir}/chrome-headless-shell-linux64/chrome-headless-shell`, `${cache}/${dir}/chrome-linux64/chrome`].find(existsSync)!;
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1400, height: 860 } });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
page.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 300)));
await page.goto(`http://localhost:${port}/?${query}`);
await page.waitForTimeout(6000);
await page.screenshot({ path: `${out}-0.png` });
let n = 1;
for (const step of steps) {
  if (step === 'begin') {
    await page.getByRole('button', { name: /begin/i }).click({ timeout: 20000 });
    await page.waitForTimeout(7000);
  } else {
    const [x, y, dz] = step.split(',').map(Number) as [number, number, number];
    await page.mouse.move(x, y);
    for (let i = 0; i < Math.abs(dz); i++) {
      await page.mouse.wheel(0, dz < 0 ? -240 : 240);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(1500);
  }
  await page.screenshot({ path: `${out}-${n++}.png` });
}
await browser.close();
