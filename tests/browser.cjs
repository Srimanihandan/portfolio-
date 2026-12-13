const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.env.TEST_ORIGIN || 'http://127.0.0.1:4173';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 850 } });
    const errors = [];
    page.setDefaultTimeout(10_000);
    page.on('pageerror', e => errors.push(e.message));
    // Keep CI independent of image hosts, fonts and external integrations.
    await page.route('**/*', route => {
      const origin = new URL(route.request().url()).origin;
      return origin === base ? route.continue() : route.abort();
    });
    await page.goto(base);
    assert.equal(await page.locator('article').count(), 4);
    const links = await page.locator('a').evaluateAll(items => items.map(a => a.getAttribute('href')));
    for (const href of links) {
      assert.ok(href && href !== '#');
      if (href.startsWith('#')) assert.equal(await page.locator(href).count(), 1);
      else assert.match(href, /^https:\/\/github\.com\/Srimanihandan(?:\/|$)/);
    }
    for (const repo of ['Formula-Bharat','train','Web-dev-P-1','Blog-Writer']) {
      assert.ok(links.includes('https://github.com/Srimanihandan/' + repo));
      assert.ok(links.includes('https://github.com/Srimanihandan/' + repo + '/actions/workflows/verify.yml'));
    }
    const lap = page.getByRole('slider');
    await lap.focus();
    await lap.press('Home');
    assert.equal(await page.locator('#speed').textContent(), '130 km/h');
    assert.equal(await page.locator('#marker').getAttribute('cx'), '50');
    await lap.fill('33');
    assert.equal(await page.locator('#sector').textContent(), '02');
    await lap.fill('75');
    assert.equal(await page.locator('#speed').textContent(), '145 km/h');
    await lap.press('End');
    assert.equal(await page.locator('#sector').textContent(), '03');
    assert.equal(await page.locator('#marker').getAttribute('cx'), '50');
    for (const width of [1366, 850, 390, 320]) {
      await page.setViewportSize({width, height: 850});
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width);
    }
    const menu = page.getByRole('button', {name:'Menu'});
    await menu.click();
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    await menu.click();
    await page.getByRole('link', {name: 'Work', exact:true}).click();
    await page.waitForURL(base + '/#projects');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.deepEqual(errors, []);
    console.log('Browser check passed');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
