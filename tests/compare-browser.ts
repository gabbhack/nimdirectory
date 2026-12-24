import type { Page } from 'playwright';
import assert from 'node:assert/strict';
import { marked } from 'marked';

export async function testCompare(page: Page) {
  const $ = (selector: string) => page.locator(selector);
  await page.goto('/');
  await $('[data-compare="canvas"]').click();
  assert.equal(await $('[data-compare="canvas"]').getAttribute('aria-pressed'), 'true');
  await $('[data-compare="colors"]').click();
  assert.equal(await $('#compare-tray a').getAttribute('href'), '/compare.html?packages=canvas,colors');
  assert(
    !(await page.evaluate(() =>
      performance.getEntriesByType('resource').some((r) => /\/js\/compare.*\.json$/.test(r.name)),
    )),
  );
  const history = page.waitForRequest('**/api/v1/packages/canvas/statistics.json');
  await $('#compare-tray a').click();
  await $('#compare-content').waitFor();
  await history;
  const details = await (await page.request.get('/js/compare~canvas.json')).json();
  for (const key of ['points', 'monthly', 'weekly', 'issues', 'development', 'releases']) assert(!(key in details));
  assert.equal(await $('#compare-table thead a').count(), 2);
  assert.equal(
    await $('#compare-table tr').filter({ hasText: 'Resolved direct dependencies' }).locator('td').first().innerText(),
    '1',
  );
  assert.equal(await $('#compare-tree li').innerText(), 'colors colour >= 0.2.0 · No manifest');
  assert.equal(await $('#compare-tree details').count(), 0);
  assert.match(await $('#compare-code pre').first().innerText(), /<test> &/);
  assert.equal(await $('#compare-code pre .hljs-keyword').first().textContent(), 'import');
  assert.equal(await $('#compare-code test').count(), 0);
  await $('#compare-nim').fill('1.6.8');
  await $('#compare-nim').blur();
  assert.equal(await page.evaluate(() => localStorage.getItem('nimVersion')), '1.6.8');
  assert.match(await $('#compare-table').innerText(), /Requires newer Nim/);
  const id = 'nimony~other~canvas';
  await $('#compare-name').fill(id);
  await $('#compare-name').press('Enter');
  await $('#compare-copy').click();
  await $('#compare-status').getByText('Markdown copied.').waitFor();
  const markdown = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(markdown, /canvas\.md.*colors\.md/);
  assert.match(markdown, /Nim 1\.6\.8 \| Requires newer Nim/);
  assert.ok((await marked.parse(markdown)).includes(`<a href="https://nimble.eu.org/pkg/${id}.md">${id}</a>`));
  await $(`[data-remove="${id}"]`).click();
  await $('#compare-copy').waitFor();
  await $('#compare-period').selectOption('all');
  const versions = page.waitForRequest('**/api/v1/packages/canvas/versions.json');
  await $('#compare-metric').selectOption('releases');
  await versions;
  await $('#compare-chart summary').click();
  await $('#compare-chart tbody tr').first().waitFor();
  assert.equal(await $('#compare-chart tbody tr').count(), 3);
  await $('#compare-direction').selectOption('usedBy');
  await $('#compare-tree li a[href="/pkg/canvas.html"]').waitFor();
  await page.reload();
  await $('#compare-content').waitFor();
  assert.equal(await $('#compare-direction').inputValue(), 'usedBy');
  assert.equal(await $('#compare-metric').inputValue(), 'releases');
  assert.equal(await $('#compare-period').inputValue(), 'all');
  await $('[data-remove="colors"]').click();
  await $('#compare-name').fill('colour');
  await $('#compare-name').press('Enter');
  await $('[data-remove="colors"]').waitFor();
  await page.setViewportSize({ width: 320, height: 800 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.goto('/pkg/canvas.html#dependencies');
  await $('.compare-footprint').waitFor();
  assert.equal(await $('[data-compare="canvas"]').getAttribute('aria-pressed'), 'true');
  await $('[data-compare="canvas"]').click();
  assert.equal(await $('#compare-tray a').getAttribute('href'), '/compare.html?packages=colors');
  await $('#compare-tray button').click();
  assert(await $('#compare-tray').isHidden());
  await page.setViewportSize({ width: 1280, height: 800 });

  // Exercise a cycle, a leaf and literal package text without changing the catalog fixture.
  await page.route(
    '**/js/compare.json',
    (route) =>
      route.fulfill({
        json: {
          day: '2026-12-24',
          graph: [
            {
              id: 'canvas',
              label: 'canvas',
              manifest: true,
              requires: [['colors', 'colors < 2']],
              usedBy: [['colors', 'canvas']],
            },
            {
              id: 'colors',
              label: 'colors <em>',
              manifest: true,
              requires: [
                ['canvas', 'canvas'],
                ['streams', 'streams'],
                ['', '<script>'],
              ],
              usedBy: [['canvas', 'colors < 2']],
            },
            {
              id: 'streams',
              label: 'streams',
              manifest: false,
              archived: true,
              missing: 'org/streams',
              requires: [],
              usedBy: [['colors', 'streams']],
            },
          ],
        },
      }),
    { times: 1 },
  );
  await page.goto('/compare.html?packages=canvas');
  const summary = $('#compare-tree summary');
  const children = $('#compare-tree details li');
  assert.equal(await summary.textContent(), 'colors <em> < 2');
  assert.equal(await children.count(), 0);
  await summary.focus();
  await summary.press('Enter');
  await children.first().waitFor();
  assert.deepEqual(await children.allTextContents(), [
    'canvas · Cycle',
    'streams · Archived · Unavailable repository · No manifest',
    '<script> · Unresolved',
  ]);
  assert.equal(await $('#compare-tree details details, #compare-tree em, #compare-tree script').count(), 0);
  await page.keyboard.press('Space');
  assert(await children.first().isHidden());
  await page.keyboard.press('Space');
  await children.first().waitFor();
  assert.equal(await children.count(), 3);
  await $('#compare-direction').selectOption('usedBy');
  assert.equal(await summary.textContent(), 'colors <em> canvas');
  assert.equal(await children.count(), 0);
  await summary.press('Enter');
  assert.equal(await children.innerText(), 'canvas colors < 2 · Cycle');

  const first = Promise.withResolvers<void>();
  const pending = page.waitForRequest('**/js/compare~canvas.json');
  const stale = page.waitForResponse(
    (response) => response.url().endsWith('/js/compare~canvas.json') && response.headers()['x-sample'] === 'old',
  );
  let requests = 0;
  await page.route(
    '**/js/compare~canvas.json',
    async (route) => {
      const old = ++requests === 1;
      if (old) await first.promise;
      await route.fulfill({ json: { ...details, stars: old ? 1 : 987 }, headers: { 'x-sample': old ? 'old' : 'new' } });
    },
    { times: 2 },
  );
  await page.route(
    '**/js/dependency-tree.js',
    (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: 'throw Error("Unavailable tree")',
      }),
    { times: 1 },
  );
  await page.goto('/compare.html?packages=canvas');
  await pending;
  await $('[data-remove=canvas]').click();
  async function add(name: string) {
    await $('#compare-name').fill(name);
    await $('#compare-name').press('Enter');
    await $('#compare-copy').waitFor();
  }
  await add('canvas');
  await $('#compare-tree')
    .getByText(/Could not load dependency tree/)
    .waitFor();
  const stars = $('#compare-table tr').filter({ hasText: 'Stars' }).locator('td').first();
  assert.equal(await stars.innerText(), '987');
  first.resolve();
  await (await stale).finished();
  await add('colors');
  assert.equal(await stars.innerText(), '987');
  assert.equal(await $('#compare-table thead a').count(), 2);
  await $('#compare-direction').selectOption('usedBy');
  assert.match(await $('#compare-tree').innerText(), /Shared consumers/);
  assert.equal(new URL(page.url()).searchParams.get('direction'), 'usedBy');
}
