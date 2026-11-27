// fallow-ignore-file unused-file
/** Shoots the scenario screen closing in on a battle: `npx tsx atlas.ts <port> <out-prefix> "<card title words>"`. */
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
const [port, out, title] = process.argv.slice(2);
const cache = resolve(homedir(), '.cache/ms-playwright');
const dir = readdirSync(cache).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d)).sort().pop()!;
const exe = [`${cache}/${dir}/chrome-linux/headless_shell`, `${cache}/${dir}/chrome-linux/chrome`, `${cache}/${dir}/chrome-headless-shell-linux64/chrome-headless-shell`, `${cache}/${dir}/chrome-linux64/chrome`].find(existsSync)!;
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1400, height: 860 } });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
await page.goto(`http://localhost:${port}/`);
await page.waitForTimeout(5000);
await page.getByText(new RegExp(title!, 'i')).first().click();
await page.waitForTimeout(5000);
await page.screenshot({ path: `${out}-region.png` });
const side = page.locator('button[aria-label], button:has(img)').filter({ hasNotText: /scenario/i });
console.log('buttons', await page.getByRole('button').allInnerTexts());
await browser.close();
