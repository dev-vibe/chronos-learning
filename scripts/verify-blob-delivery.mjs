// Run against a default Chronos build. Only public media is requested.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';

const receipt = JSON.parse(await readFile('content/media/blob-delivery.json', 'utf8'));
const manifest = JSON.parse(await readFile('content/media/generated/chronos-media.json', 'utf8'));
const lesson = '/learn/lesson.animals.domestication-and-pastoralism';
const images = [
  ['ganj-dareh-hoofprints', 'A rough reddish mud brick'],
  ['ganj-dareh-survival-chart', 'Line chart of the share'],
  ['herding-regions-map', 'A world map from the Americas'],
].map(([id, alt]) => {
  const { locator } = manifest.assets.find(item => item.id === 'media.animals.' + id);
  const variants = locator.variants.map(v => {
    const path = locator.bucket + '/' + v.objectKey;
    assert.ok(receipt.delivered.includes(path), 'Missing delivery receipt for ' + id);
    return receipt.base + '/' + path;
  });
  return { id, alt, variants, fallback: locator.fallback.path };
});

async function check(browser, origin, width, blocked) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const requested = new Set();
  page.on('request', request => {
    if (request.url().startsWith(receipt.base + '/')) requested.add(request.url());
  });
  if (blocked) await page.route(receipt.base + '/**', route => route.abort());
  await page.goto(origin + '/audit?on&next=' + lesson);
  await page.waitForURL(origin + lesson);
  const sizes = [];
  for (const item of images) {
    const image = page.locator('article img[alt^="' + item.alt + '"]').first();
    await image.scrollIntoViewIfNeeded({ timeout: 12000 });
    await page.locator('article img[alt^="' + item.alt + '"][data-loaded="true"]').first().waitFor({ timeout: 12000 });
    const current = await image.evaluate(async img => {
      await img.decode();
      return { url: img.currentSrc, width: img.naturalWidth, srcset: img.srcset };
    });
    assert.ok(current.width > 0);
    assert.ok(item.variants.some(url => requested.has(url)), 'Missing request for ' + item.id);
    if (blocked) {
      assert.equal(current.url, origin + item.fallback);
      assert.equal(current.srcset, '');
    } else {
      assert.ok(item.variants.includes(current.url), 'Unexpected source: ' + current.url);
      if (width === 390) assert.equal(current.url, item.variants[0]);
      for (const variant of item.variants) assert.ok(current.srcset.includes(variant));
    }
    sizes.push(current.url.split('/').at(-1));
  }
  assert.ok(await page.locator('.evidence-provenance').count() >= 2, 'Missing attribution panels');
  await context.close();
  console.log('Verified ' + width + 'px ' + (blocked ? 'local fallback' : 'Blob') + ': ' + sizes.join(', '));
}

const executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch({ headless: true, executablePath });
let server;
try {
  server = await preview({ preview: { host: '127.0.0.1', port: 4179, strictPort: false } });
  const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
  for (const width of [390, 1440]) {
    await check(browser, origin, width, false);
    await check(browser, origin, width, true);
  }
} finally {
  await browser.close();
  await server?.close();
}
