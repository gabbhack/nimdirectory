import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import type { Page, Request } from 'playwright';

export async function testProgressiveSearch(page: Page) {
  assert(statSync('dist/js/initial.json').size < 64 * 1024, 'Initial package payload must be below 64 KiB');
  const packageIndexes = ['/js/packages.json', '/js/symbolLinks.json'];
  const indexes: string[] = [];
  function track(request: Request) {
    const path = new URL(request.url()).pathname;
    if (/^\/js\/(initial|packages|symbolLinks|symbols|examples)\.json$/.test(path)) indexes.push(path);
  }
  page.on('request', track);
  const links = page.locator('.package-link');
  const input = page.locator('#search');
  const status = page.locator('#status');
  const viewport = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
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
    assert.equal(await page.locator('head link[rel="preload"][href="/js/packages.json"]').count(), 1);
    symbols.resolve();
    await page.locator('[data-package=colors]').waitFor();
    assert(await links.first().evaluate((link) => document.activeElement === link));
    assert.deepEqual(await page.locator('.card-footer a[href^="/docs/"]').allTextContents(), [
      'type CanvasError',
      'type CanvasColor',
    ]);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('href'), canvas.url);
    // At this width the README count wraps the result tabs onto another line.
    await page.setViewportSize({ width: 285, height: viewport.height });
    await links.last().focus();
    const bottom = await links.last().evaluate((a) => a.getBoundingClientRect().bottom);
    await page.setViewportSize({ width: 285, height: Math.ceil(bottom) + 1 });
    await page.locator('[data-package=colors] p').evaluate((p) => {
      const text = p.firstChild!;
      getSelection()!.setBaseAndExtent(text, 0, text, 'Utilities'.length);
    });
  } finally {
    symbols.resolve();
    gate.resolve();
  }
  await status.filter({ hasText: '3 results' }).waitFor();
  assert.deepEqual(await page.locator('.card h2').allTextContents(), ['canvas', 'canvas', 'colors']);
  await page.locator('a[href="/pkg/colors.html#readme-usage"]').waitFor();
  assert.equal(await page.evaluate(() => getSelection()?.toString()), 'Utilities');
  await page.evaluate(() => getSelection()?.removeAllRanges());
  await page.locator('[data-package=colors] .excerpt mark').first().waitFor();
  assert.equal(await page.locator(':focus').getAttribute('href'), '/pkg/colors.html#readme-usage');
  assert(
    await links.last().evaluate((a) => a.matches(':focus-visible') && a.getBoundingClientRect().bottom <= innerHeight),
  );
  await page.setViewportSize(viewport);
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
  const lateLinks = Promise.withResolvers<void>();
  const fuzzy = Promise.withResolvers<void>();
  await page.route('**/js/fuse.js', (route) => fuzzy.promise.then(() => route.continue()), { times: 1 });
  await page.route('**/js/symbolLinks.json', (route) => lateLinks.promise.then(() => route.fulfill({ json: [link] })), {
    times: 1,
  });
  // Count data() calls, since Pagefind can serve repeated reads from its own cache.
  await page.route(
    '**/pagefind/pagefind.js',
    (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `import { search as run } from './pagefind.js?real';
          const ready = new Promise(resolve => addEventListener('show-excerpt', resolve, { once: true }));
          let reads = 0;
          export async function search(q, options) {
            const response = await run(q, options);
            for (const hit of response.results) {
              const load = hit.data;
              hit.data = () => {
                document.body.dataset.reads = ++reads;
                return ready.then(load);
              };
            }
            return response;
          }`,
      }),
    { times: 1 },
  );
  await page.route(
    '**/js/symbols.json',
    (route) => route.fulfill({ json: [{ ...link, module: 'jsonlite', signature: 'proc intentionally()' }] }),
    { times: 1 },
  );
  await page.goto('/?q=intentionally');
  await links.first().focus();
  await page.keyboard.press('Tab');
  const repo = page.locator('[data-package=canvas] .repo');
  const visibleFocus = () =>
    repo.evaluate((a) => {
      const { top, bottom, left, width } = a.getBoundingClientRect();
      const target = document.elementFromPoint(left + width / 2, bottom - 1);
      return a.matches(':focus-visible') && top >= 0 && bottom <= innerHeight && a.contains(target);
    });
  // Place the focused link at the bottom before another card and then the excerpt arrive.
  const bottom = await repo.evaluate((a) => a.getBoundingClientRect().bottom);
  await page.setViewportSize({ width: viewport.width, height: Math.ceil(bottom) + 1 });
  assert(await visibleFocus());
  lateLinks.resolve();
  await page.locator('[data-package=jsonlite]').waitFor();
  assert(await visibleFocus());
  assert.equal(await page.locator('body').getAttribute('data-reads'), '1');
  // Open the tray without moving focus and place the link just above it.
  await page.evaluate(() => {
    document.querySelector<HTMLButtonElement>('[data-compare=canvas]')!.click();
    scrollBy(0, document.getElementById('compare-tray')!.getBoundingClientRect().height);
  });
  assert(await page.locator('#compare-tray').isVisible());
  assert(await visibleFocus());
  await page.evaluate(() => dispatchEvent(new Event('show-excerpt')));
  await page.locator('.excerpt').waitFor();
  assert(await visibleFocus());
  await page.keyboard.press('Shift+Tab');
  await page.setViewportSize(viewport);
  const selected = await page.locator('.excerpt').evaluate((p) => {
    const selection = getSelection()!;
    selection.selectAllChildren(p);
    return selection.toString();
  });
  assert.match(selected, /intentionally/);
  fuzzy.resolve();
  const order = async () => {
    await status.filter({ hasText: '2 results' }).waitFor();
    assert.deepEqual(await page.locator('.card h2').allTextContents(), ['jsonlite', 'canvas']);
    assert.equal(await page.locator('.card-footer a').first().getAttribute('href'), link.url);
  };
  await order();
  assert.equal(await page.evaluate(() => getSelection()?.toString()), selected);
  assert.equal(await page.locator(':focus').getAttribute('href'), '/pkg/canvas.html#readme-quick-start');
  assert.equal(await page.locator('body').getAttribute('data-reads'), '1');
  await page.locator('#compare-tray button').click();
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
