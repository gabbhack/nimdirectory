import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import type { Page, Request } from 'playwright';

export async function testProgressiveSearch(page: Page) {
  assert(statSync('dist/js/initial.json').size < 64 * 1024, 'Initial package payload must be below 64 KiB');
  const packageIndexes = ['/js/packages.json', '/js/symbolLinks.json'];
  const indexes: string[] = [];
  function track(request: Request) {
    const path = new URL(request.url()).pathname;
    if (/^\/js\/(packages|symbolLinks|symbols|examples)\.json$/.test(path)) indexes.push(path);
  }
  page.on('request', track);
  const links = page.locator('.package-link');
  const input = page.locator('#search');
  const status = page.locator('#status');
  const symbols = Promise.withResolvers<void>();
  const canvas = { id: 'canvas', kind: 'type', name: 'CanvasError', url: '/docs/canvas/latest/#error' };
  const colors = { id: 'colors', kind: 'type', name: 'CanvasColor', url: '/docs/colors/latest/#color' };
  await page.route(
    '**/js/symbolLinks.json',
    async (route) => {
      await symbols.promise;
      await route.fulfill({ json: [canvas, colors] });
    },
    { times: 1 },
  );
  const gate = Promise.withResolvers<void>();
  for (const path of ['/pagefind/pagefind.js', '/js/fuse.js']) {
    await page.route(
      '**' + path,
      async (route) => {
        await gate.promise;
        await route.continue();
      },
      { times: 1 },
    );
  }
  try {
    await Promise.all([page.waitForRequest('**/js/symbolLinks.json'), page.goto('/?q=canvas')]);
    await links.first().focus();
    assert.equal(await links.first().getAttribute('href'), '/pkg/canvas.html');
    assert.deepEqual(await page.locator('.card:visible h2').allTextContents(), ['canvas', 'canvas']);
    assert.equal(await status.textContent(), 'Searching…');
    assert.deepEqual(indexes, packageIndexes);
    symbols.resolve();
    await page.locator('[data-package=colors]').waitFor();
    assert(await links.first().evaluate((link) => document.activeElement === link));
    assert.deepEqual(await page.locator('.card-footer a[href^="/docs/"]').allTextContents(), [
      'type CanvasError',
      'type CanvasColor',
    ]);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('href'), canvas.url);
    await links.last().focus();
  } finally {
    symbols.resolve();
    gate.resolve();
  }
  await status.filter({ hasText: '3 results' }).waitFor();
  assert.deepEqual(await page.locator('.card h2').allTextContents(), ['canvas', 'canvas', 'colors']);
  await page.locator('[data-package=colors] .excerpt mark').first().waitFor();
  assert.equal(await page.locator(':focus').getAttribute('href'), '/pkg/colors.html#readme-usage');
  assert.equal(await page.locator('.card-footer a[href^="/docs/"]').count(), 2);
  assert.deepEqual(indexes, packageIndexes);

  const api = Promise.withResolvers<void>();
  const loaded = page.waitForResponse('**/js/symbols.json');
  const request = page.waitForRequest('**/js/symbols.json');
  await page.route(
    '**/js/symbols.json',
    async (route) => {
      await api.promise;
      await route.continue();
    },
    { times: 1 },
  );
  try {
    await page.locator('a[data-view=api]').click();
    await request;
    await input.fill('colour');
    await page.waitForURL(/q=colour/);
    await page.locator('a[data-view=packages]').click();
    await status.filter({ hasText: /result/ }).waitFor();
    assert.equal(await links.first().getAttribute('href'), '/pkg/colors.html');
  } finally {
    api.resolve();
  }
  await (await loaded).finished();
  assert.equal(await links.first().getAttribute('href'), '/pkg/colors.html');
  assert.equal(await page.locator('.symbol').count(), 0);
  assert.deepEqual(indexes, [...packageIndexes, '/js/symbols.json']);
  await input.fill('intentionally');
  await page.waitForURL(/q=intentionally/);
  await page.locator('a[data-view=examples]').click();
  await page.locator('.example').first().waitFor();
  assert.deepEqual(indexes, [...packageIndexes, '/js/symbols.json', '/js/examples.json']);
  page.off('request', track);

  // A README match must not hide an API match until the visitor opens the API tab.
  const link = { id: 'jsonlite', kind: 'proc', name: 'intentionally', url: '/docs/jsonlite/latest/#example' };
  await page.route('**/js/symbolLinks.json', (route) => route.fulfill({ json: [link] }), { times: 1 });
  await page.route(
    '**/js/symbols.json',
    (route) => route.fulfill({ json: [{ ...link, module: 'jsonlite', signature: 'proc intentionally()' }] }),
    { times: 1 },
  );
  await page.goto('/?q=intentionally');
  const order = async () => {
    await status.filter({ hasText: '2 results' }).waitFor();
    assert.deepEqual(await page.locator('.card h2').allTextContents(), ['jsonlite', 'canvas']);
    assert.equal(await page.locator('.card-footer a').first().getAttribute('href'), link.url);
  };
  await order();
  await page.locator('a[data-view=api]').click();
  await page.locator('.symbol').first().waitFor();
  await page.locator('a[data-view=packages]').click();
  await order();
}
