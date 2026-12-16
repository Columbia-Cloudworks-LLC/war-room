import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const url = process.argv[2] ?? 'http://localhost:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const [id, title, length, width] of [
    ['guadalcanal', 'Guadalcanal', 4, 1366],
    ['guadalcanal', 'Guadalcanal', 4, 375],
    ['verdun', 'Verdun', 3, 375],
    ['emu-war', 'The Emu War', 2, 1366],
    ['stalingrad', 'Stalingrad', 7, 1366],
  ]) {
    if (process.argv[3] && !process.argv[3].includes(id)) continue;
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const click = name => page.getByRole('button', { name }).first().click();
    const capture = async name => {
      if (process.env.CAPTURE) await page.screenshot({ path: 'tmp/' + id + width + name + '.png' });
    };
    const journal = async n => {
      await page.getByText(n + ' of ' + length + ' chapters recorded').waitFor();
      assert.equal(await page.locator('.journal-stages .recorded').count(), n);
      await page.locator('.journal-photo img').evaluate(img => img.decode());
      assert.equal(await page.locator('.journal').evaluate(el => el.scrollWidth > el.clientWidth), false);
    };
    const commit = async i => {
      await page.getByLabel('Read the reports aloud').uncheck();
      await click('Begin the briefing');
      await click('Review orders');
      await page.getByRole('radio').nth(i % 2).click();
      await click('Confirm order');
    };
    const across = id === 'guadalcanal';
    await page.goto(url);
    await click(new RegExp('Campaign · .*' + title));
    await journal(0);
    assert.equal(new URL(page.url()).searchParams.get('campaign'), id);
    await capture('open');
    for (let i = 0; i < length; i++) {
      const first = (i + Number(width === 375)) % 2;
      await click('Jump to chapter');
      if (across) await page.locator('li[aria-current] .order-btn').nth(first).click();
      else await click(i ? /Continue to chapter/ : /Begin campaign/);
      await commit(i);
      if (across) {
        await page.getByText('Take the other chair?').waitFor();
        if (i === 0) {
          await page.reload();
          await journal(0);
          assert.equal(await page.getByText('Historical order').count(), 0);
          await click('Resume Across the Lines');
          await click('Save for later');
          await click('Resume Across the Lines');
        }
        if (width === 375 && i === 1) {
          await click('Finish with one order');
        } else {
          await click('Take the other chair');
          await page.getByLabel('Before the briefing').getByText(/First order sealed/).waitFor();
          await commit(i + 1);
          await page.getByRole('heading', { name: 'Compare orders', exact: true }).waitFor();
          const names = await page.locator('article h3').allTextContents();
          assert.equal(new Set(names).size, 2);
          assert.equal(await page.getByRole('button', { name: 'Watch replay' }).count(), i === length - 1 ? 2 : 0);
          await click('Campaign journal');
        }
      }
      await journal(i + 1);
      if (i === 0) {
        await page.reload();
        await journal(1);
      }
    }
    await page.reload();
    await journal(length);
    await capture('closed');
    for (const row of await page.locator('.recorded').all()) {
      if (await row.getByText(/Compare orders/).count()) {
        await row.getByText(/Compare orders/).click();
        for (const side of [0, 1]) {
          const card = page.locator('article').nth(side);
          await card.locator('summary').click();
          const name = await card.locator('h3').innerText();
          await card.getByText('Watch replay').click();
          await click(/^Debrief$/);
          await page.locator('dialog[open] #order').waitFor();
          await click('Back to replay');
          await click('Compare orders');
          assert.equal(await card.locator('h3').innerText(), name);
        }
        await click('Campaign journal');
      } else {
        await row.getByText(/Replay chapter/).click();
        await click(/^Debrief$/);
        await click('Back to replay');
        await click('Campaign journal');
      }
      await journal(length);
    }
    await click('Restart campaign');
    await click('Erase and restart');
    await journal(0);
    assert.deepEqual(errors, []);
    console.log(id, width, 'passed');
    await page.close();
  }
} finally {
  await browser.close();
}
