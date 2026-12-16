import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const corpus = file => JSON.parse(readFileSync(new URL('../public/corpus/' + file, import.meta.url), 'utf8'));
const pairs = corpus('manifest.json').filter(b => b.availableFactions.length === 2);
assert.ok(pairs.length >= 9);
const base = process.argv[2] ?? 'http://localhost:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const battle of pairs.sort((a, b) => Number(b.battleId.startsWith('gettysburg')) - Number(a.battleId.startsWith('gettysburg')))) {
    for (const reverse of [false, true]) {
      const sides = [...battle.availableFactions];
      if (reverse) sides.reverse();
      const page = await browser.newPage({ viewport: { width: reverse ? 375 : 1366, height: 800 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      const button = name => page.getByRole('button', { name, exact: true }).first();
      const click = name => button(name).click();
      const url = new URL(base);
      url.searchParams.set('battle', battle.battleId);
      url.searchParams.set('faction', sides[0].factionId);
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
      const panel = page.getByRole('dialog', { name: 'Across the Lines' });
      for (const [i, side] of sides.entries()) {
        const voice = page.getByLabel('Read the reports aloud');
        if (!i) await voice.uncheck();
        else {
          await page.getByText(/First order sealed/).waitFor();
          assert.equal(await voice.isChecked(), false);
        }
        assert.equal(new URL(page.url()).searchParams.get('faction'), side.factionId);
        await click('Begin the briefing');
        await click('Review orders');
        await page.getByRole('radio').nth(i).click();
        await click('Confirm order');
        await panel.waitFor();
        if (!i) {
          assert.equal(await button('Debrief').count(), 0);
          assert.equal(await panel.locator('article').count(), 0);
          await click('Take the other chair');
        }
      }
      for (const [i, side] of sides.entries()) {
        const data = corpus(side.briefingFile);
        const card = panel.locator('article').nth(i);
        await card.getByText(data.decisionGate.choices[i].label, { exact: true }).first().waitFor();
        await card.locator('summary').click();
        await card.getByText(data.decisionGate.groundTruth[0].believed).first().waitFor();
        await card.getByRole('button', { name: 'Watch replay' }).click();
        await click('Debrief');
        await page.locator('dialog[open] #order').filter({ hasText: data.factionName }).waitFor();
        await click('Back to replay');
        await click('Compare orders');
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      await click('Start again');
      await page.getByText(/After your order/).waitFor();
      assert.equal(new URL(page.url()).searchParams.get('faction'), sides[0].factionId);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(battle.battleId, sides[0].factionId, 'passed');
    }
  }
} finally {
  await browser.close();
}
