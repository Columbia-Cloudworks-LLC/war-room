import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const base = process.argv[2] ?? 'http://localhost:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [1366, 375]) {
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const click = name => page.getByRole('button', { name }).first().click();
    const snapshot = async name => {
      if (process.env.CAPTURE) await page.screenshot({ path: 'tmp/' + width + '-' + name + '.png' });
    };
    const checkBook = async count => {
      await page.getByText('Campaign · ' + count + ' of 3 recorded').waitFor();
      assert.equal(await page.locator('.journal-stages .recorded').count(), count);
      assert.equal(await page.locator('.journal').evaluate(el => el.scrollWidth > el.clientWidth), false);
      assert.equal(await page.getByRole('button', { name: /Replay chapter/ }).count(), count === 3 ? 3 : 0);
      await page.locator('.journal-photo img').evaluate(img => img.decode());
      await snapshot('journal' + count);
    };
    await page.goto(base);
    await click(/Campaign · 3 chapters Scott/);
    await checkBook(0);
    for (let i = 0; i < 3; i++) {
      if (i === 1) {
        await page.reload();
        await checkBook(1);
        await click(/Scenarios/);
        await click(/Campaign · 3 chapters Scott/);
        await checkBook(1);
      }
      await click(/Jump to chapter/);
      await click(i ? /Continue to chapter/ : /Begin campaign/);
      const voice = page.getByLabel('Read the reports aloud');
      await voice.waitFor();
      if (i === 2) assert.equal(await voice.isChecked(), false);
      await voice.uncheck();
      await snapshot('intro' + i);
      await click('Begin the briefing');
      await page.getByRole('button', { name: 'Review orders' }).waitFor();
      await snapshot('report' + i);
      await click('Review orders');
      await page.getByRole('radio').nth(i === 0 ? 1 : 0).click();
      await snapshot('order' + i);
      await click('Confirm order');
      await checkBook(i + 1);
    }
    await page.reload();
    await checkBook(3);
    for (let i = 1; i <= 3; i++) {
      await click('Replay chapter ' + i);
      await click(/^Debrief$/);
      await click('Back to replay');
      await click('Expedition journal');
      await checkBook(3);
    }
    await click('Restart campaign');
    await click('Cancel');
    await checkBook(3);
    await click('Restart campaign');
    await click('Erase and restart');
    await page.reload();
    await checkBook(0);
    await page.goto(new URL('?battle=terra_nova_pole_party_1912', base).href);
    await page.getByLabel('Read the reports aloud').uncheck();
    await click('Begin the briefing');
    await click('Review orders');
    await page.getByRole('radio').first().click();
    await click('Confirm order');
    await page.getByRole('button', { name: 'Debrief', exact: true }).waitFor();
    assert.deepEqual(errors, []);
    console.log(width, 'campaign, retrospective and standalone passed');
    await page.close();
  }
} finally {
  await browser.close();
}
