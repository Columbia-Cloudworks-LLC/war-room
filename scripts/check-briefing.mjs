import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

// Run against a running Vite server or preview with node scripts/check-briefing.mjs URL.
const url = process.argv[2] ?? 'http://localhost:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [375, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const click = (name) => page.getByRole('button', { name }).first().click();
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.getByRole('searchbox').fill('Waterloo');
    assert.equal(await page.locator('ol > li').count(), 1);
    await click(/Choose your side/);
    await click(/Play as French/);
    await page.getByRole('checkbox').uncheck();
    await click(/Begin the briefing/);
    if (width < 540) {
      await page.getByRole('separator').press('ArrowDown');
      assert.equal(await page.getByRole('separator').getAttribute('aria-valuenow'), '47');
      await click(/^Tools$/);
    }
    const layers = page.getByText('Layers', { exact: true });
    await layers.click();
    await click(/Save view/);
    await click(/Remove view 1/);
    const towns = page.locator('[data-town]:visible');
    const plotted = await towns.allTextContents();
    await click(/Lift plots/);
    await page.locator('[data-bare=true]').waitFor();
    const lifted = await towns.allTextContents();
    assert.ok(lifted.includes('Gembloux') && !plotted.includes('Gembloux'));
    await click(/Restore plots/);
    await click(/Lay the period map/);
    await page.getByLabel('Period map opacity').fill('55');
    await click(/Lay the period map/);
    await click(/Terrain lens/);
    await click(/Close lens/);
    await page.getByText(/Ask a follow-up/).first().click();
    await page.locator('details[open] .inquiry').first().click();
    await click(/^Reports/);
    await page.locator('dialog[open] .inquiry').first().click();
    await click(/Map only/);
    await click(/Show report/);
    await click(/Review orders/);
    const confirm = page.getByRole('button', { name: 'Confirm order' });
    assert.ok(await confirm.isDisabled());
    await page.getByRole('radio').first().click();
    await click(/Back to briefing/);
    await click(/Review orders/);
    assert.ok(await confirm.isDisabled());
    await page.getByRole('radio').first().click();
    await click(/Inspect map/);
    await click(/Return to orders/);
    assert.ok(await confirm.isEnabled());
    await confirm.click();
    await click(/^Reveal history$/);
    await click(/^Debrief$/);
    await page.locator('dialog[open]').waitFor();
    const papers = page.locator('dialog[open]');
    await papers.getByRole('button', { name: 'Map', exact: true }).click();
    const comparison = papers.getByLabel('Compare the two plots');
    await comparison.fill('50');
    await papers.getByText(/Intermediate positions/).waitFor();
    await papers.getByRole('radio').first().click();
    await page.waitForFunction(() => document.querySelector('dialog[open] input[type=range]')?.value === '0');
    assert.deepEqual(errors, []);
    console.log(width, 'passed');
    await page.close();
  }
  // Both the desk and the chart must pause for keyboard and pointer inspection.
  const replay = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  for (const [battle, shot] of [['nagasaki_1945', 1], ['hiroshima_1945', 21]]) {
    await replay.goto(new URL(`?battle=${battle}&faction=american&replay=1&shot=${shot}&voice=0`, url).href);
    const image = replay.getByTitle('Make larger').first();
    await image.waitFor();
    await replay.getByRole('button', { name: 'Play', exact: true }).first().click();
    await replay.getByRole('button', { name: 'Pause', exact: true }).waitFor();
    if (battle === 'nagasaki_1945') await image.press('Enter');
    else await image.click();
    await replay.getByRole('button', { name: 'Close image' }).click();
    await replay.getByRole('button', { name: 'Play', exact: true }).first().waitFor();
    console.log(battle, 'image inspection passed');
  }
} finally {
  await browser.close();
}
