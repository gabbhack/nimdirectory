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
  } finally {
    gate.resolve();
  }
  await status.filter({ hasText: '3 results' }).waitFor();
  assert.deepEqual(await page.locator('.card h2').allTextContents(), ['canvas', 'canvas', 'colors']);
  assert(await links.first().evaluate((link) => document.activeElement === link));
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

  // Keep expected HTTP 503s out of the main tab's console checks.
  const retry = await page.context().newPage();
  const entry = '**/pagefind/pagefind-entry.json*';
  try {
    let reads = 0;
    const retryStatus = retry.locator('#status');
    const retryInput = retry.locator('#search');
    const jester = { id: 'jsonlite', kind: 'type', name: 'Jester', url: '/docs/jsonlite/latest/#jester' };
    await retry.route('**/js/symbolLinks.json', (route) =>
      route.fulfill(++reads === 1 ? { status: 503 } : { json: [jester] }),
    );
    await retry.goto('/?q=canvas');
    await retryStatus.filter({ hasText: '3 results · API search unavailable' }).waitFor();
    assert.deepEqual(await retry.locator('.card h2').allTextContents(), ['canvas', 'canvas', 'colors']);
    assert.equal(reads, 1);
    await retryInput.fill('jester');
    await retry.waitForURL(/q=jester/);
    await retryStatus.filter({ hasText: /result|No packages/ }).waitFor();
    assert.equal(reads, 2);
    assert.equal(await retryStatus.textContent(), '1 result');
    assert.equal(await retry.locator('.card-footer a[href^="/docs/"]').textContent(), 'type Jester');
    await retryInput.fill('canvas');
    await retryStatus.filter({ hasText: '3 results' }).waitFor();
    assert.equal(reads, 2);

    // Let the real Pagefind worker see the failed metadata request.
    let metadataReads = 0;
    await retry
      .context()
      .route(entry, (route) => (++metadataReads === 1 ? route.fulfill({ status: 503 }) : route.continue()));
    await retry.goto('/?q=canvas');
    await retryStatus.filter({ hasText: '2 results · README search unavailable' }).waitFor();
    assert.equal(metadataReads, 1);
    await retryInput.fill('intentionally');
    await retry.waitForURL(/q=intentionally/);
    await retryStatus.filter({ hasText: /result|No packages/ }).waitFor();
    assert.equal(await retryStatus.textContent(), '1 result');
    await retry.locator('.excerpt mark').first().waitFor();
    assert.equal(await retry.locator('.package-link').getAttribute('href'), '/pkg/canvas.html#readme-quick-start');
    await retryInput.fill('canvas');
    await retryStatus.filter({ hasText: '3 results' }).waitFor();
    assert.equal(metadataReads, 2);

    const catalog = Array.from({ length: 48 }, (_, i) => ({ id: 'pkg' + i, name: 'pkg' + i, tags: [] }));
    const initial = { all: catalog.slice(0, 25), nimony: [] };
    let initialReads = 0;
    let catalogReads = 0;
    await retry.route('**/js/initial.json', (route) =>
      route.fulfill(++initialReads === 1 ? { status: 503 } : { json: initial }),
    );
    await retry.route('**/js/packages.json', (route) =>
      route.fulfill(++catalogReads === 1 ? { status: 503 } : { json: catalog }),
    );
    await retry.goto('/');
    await retryStatus.filter({ hasText: 'Could not load packages.' }).waitFor();
    assert.match((await retryStatus.textContent())!, /Enter/);
    await retryInput.press('Enter');
    const more = retry.locator('#more');
    await more.waitFor();
    assert.equal(initialReads, 2);
    assert.equal(await retryStatus.textContent(), '');
    await more.click();
    await retryStatus.filter({ hasText: 'Could not load more packages.' }).waitFor();
    assert.match((await retryStatus.textContent())!, /Show more packages/);
    assert.equal(await retry.locator('.card').count(), 24);
    assert.equal(catalogReads, 1);
    await more.click();
    await retry.locator('.card').nth(47).waitFor();
    assert.equal(catalogReads, 2);
    assert.equal(await retryStatus.textContent(), '');
  } finally {
    await retry.context().unroute(entry);
    await retry.close();
  }
}
