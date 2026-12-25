import type { Package } from '../src/browser/search/catalog.ts';
import assert from 'node:assert/strict';
import { crown } from '../scripts/review-charts.ts';
import { verifyMarkdown } from '../scripts/verify-markdown.ts';
import { chromium } from 'playwright';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { once } from 'node:events';

declare global {
  interface Window {
    linkClick?: [string | null | undefined, boolean];
  }
}

const read = (file: string) => readFileSync(file, 'utf8');
assert(read('dist/index.html').includes('<script src="/js/app.js"></script>'));
assert.match(read('dist/js/app.js'), /^["']use strict["'];\S/);
assert.match(read('dist/js/search/providers.js'), /from["']\.\/catalog\.js["']/);
assert(read('dist/css/style.css').length < read('static/css/style.css').length);
const highlighter = read('dist/js/highlight-nim.js');
assert(highlighter.includes(read('node_modules/highlight.js/LICENSE')));
assert(highlighter.length < read('node_modules/highlight.js/lib/core.js').length);
assert.equal(read('dist/js/fuse.js'), read('node_modules/fuse.js/dist/fuse.basic.min.mjs'));
assert.match(read('dist/js/revisions.js'), /^export const revisions = \{/);

verifyMarkdown();
assert(!existsSync('dist/previews'), 'Unexpected link preview files');

// Run against built HTML, including our actual CSP, Pagefind WASM and local assets.
const server = spawn('python3', ['-u', '-m', 'http.server', '0', '-b', '127.0.0.1', '-d', 'dist'], {
  stdio: ['ignore', 'pipe', 'ignore'],
});
const errors: string[] = [];
let browser;
try {
  const [banner] = await once(server.stdout, 'data');
  const baseURL = `http://127.0.0.1:${banner.toString().match(/port (\d+)/)[1]}`;
  assert.deepEqual(readFileSync('dist/api/v1/nimdirectory.nim'), readFileSync('client/nimdirectory.nim'));
  const pkg = JSON.parse(
    execFileSync('nim', ['r', '--hints:off', '-d:ssl', 'client/nimdirectory.nim', 'canvas', baseURL], {
      encoding: 'utf8',
    }),
  );
  assert.equal(pkg.id, 'canvas');
  const consumers = await fetch(baseURL + '/api/v1/packages/canvas/dependents.json');
  assert.equal(pkg.dependents, (await consumers.json()).length);
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
  const context = await browser.newContext({ baseURL, colorScheme: 'light', hasTouch: true });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.route('https://**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500"/>',
    }),
  );
  const $ = (selector: string) => page.locator(selector);
  const fits = async () =>
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, page.url());
  await page.goto('/');
  await $('.card').first().waitFor();
  assert.equal(await $('.card').count(), 6);
  assert.equal(await $('.card h2').first().innerText(), 'canvas');
  assert.equal(await $('.card p img').count(), 0);
  const homeFiles = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((r) => new URL(r.name).pathname),
  );
  assert.equal(await $('head link[rel="preload"][as="fetch"][href="/js/initial.json"]').count(), 1);
  // Compare must handle clicks as soon as search inserts the first cards.
  const startup = $('script[src="/js/compare.js"], script[src="/js/search.js"]');
  assert.deepEqual(await startup.evaluateAll((scripts) => scripts.map((s) => s.getAttribute('src'))), [
    '/js/compare.js',
    '/js/search.js',
  ]);
  const searchModules = ['/js/search.js', '/js/docs-search.js', '/js/package-id.js'];
  for (const file of searchModules) assert.equal(await $(`head link[rel="modulepreload"][href="${file}"]`).count(), 1);
  for (const file of ['/js/initial.json', ...searchModules]) {
    assert.equal(homeFiles.filter((path) => path === file).length, 1, file);
  }
  const exampleFiles = ['/js/discover.js', '/js/discover-examples.js', '/js/examples.json'];
  const importsModule = '/js/discover-imports.js';
  for (const path of [...exampleFiles, importsModule]) assert(!homeFiles.includes(path), path);
  assert(
    !homeFiles.some((path) =>
      /(packages|symbols|symbolLinks|examples|stats)\.json|previews\/|pagefind\/|dependency-tree\.js|fuse\.js|highlight-nim\.js/.test(
        path,
      ),
    ),
  );
  assert(await $('#more').isHidden());
  assert(await $('#highlights').isVisible());
  assert(await $('.year-link').isVisible());
  await $('#filter-panel summary').click();
  assert(await $('.year-link').isHidden());
  await $('#filter-panel summary').click();
  assert.equal(await $('#highlights .ranking a').first().getAttribute('href'), '/pkg/canvas.html#releases');
  await page.setViewportSize({ width: 320, height: 800 });
  await $('label[for=rank-1]').tap();
  assert.equal(await $('#highlights .ranking:visible a').first().getAttribute('href'), '/pkg/colors.html#used-by');
  await fits();
  await $('#highlights .rank-head a').tap();
  await page.waitForURL('**/analytics.html');
  assert.equal(await $('#analytics-link').getAttribute('aria-current'), 'page');
  assert.equal(await $('.columns time').count(), 10);
  assert.equal(await $('#downloads .ranking strong').first().textContent(), '160');
  assert.equal(await $('.topics a').first().textContent(), 'graphics3');
  await fits();
  await $('#dependencies .ranking a').first().tap();
  await page.waitForURL('**/pkg/colors.html#used-by');
  assert(await $('#used-by').evaluate((el) => el instanceof HTMLDetailsElement && el.open));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await $('.card').first().waitFor();
  const first = $('.card').first();
  // The text and the row's blank margin are native links, not JS redirects.
  assert(
    await first.locator('.license, time').evaluateAll(
      (fields) =>
        fields.length === 2 &&
        fields.every((field) => {
          const { x, y, width, height } = field.getBoundingClientRect();
          return document.elementFromPoint(x + width / 2, y + height / 2)?.closest('.package-link');
        }),
    ),
  );
  // Observe after the site's handlers, without leaving the test server or
  // relying on headless browsers opening background tabs.
  async function checkNativeLink(selector: string, href: string, modifiers: 'ControlOrMeta'[] = []) {
    await page.evaluate(() =>
      window.addEventListener(
        'click',
        (event) => {
          window.linkClick = [
            event.target instanceof Element ? event.target.closest('a')?.getAttribute('href') : undefined,
            event.defaultPrevented,
          ];
          event.preventDefault();
        },
        { once: true },
      ),
    );
    await first.locator(selector).click({ modifiers });
    assert.deepEqual(await page.evaluate(() => window.linkClick), [href, false]);
  }
  await checkNativeLink('.repo', 'https://github.com/example/canvas');
  await checkNativeLink('p', '/pkg/canvas.html', ['ControlOrMeta']);
  await first.locator('.tag').first().click();
  await page.waitForURL(/tag=web/);
  await $('#active-tag').click();
  await first.click({ position: { x: 8, y: 6 } });
  await page.waitForURL('**/pkg/canvas.html');
  await page.goBack();
  await first.locator('.package-link').focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/pkg/canvas.html');
  await page.goto('/');
  await $('.card').first().waitFor();
  await page.keyboard.press('/');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'search');
  const search = $('#search');
  assert.equal(await $('form[role=search] input[type=checkbox]').count(), 0);
  await search.fill('canv');
  assert(await $('#highlights').isHidden());
  assert(await $('.year-link').isHidden());
  await $('#completions li').first().waitFor();
  await search.press('ArrowDown');
  assert.equal(await search.getAttribute('aria-activedescendant'), 'choice-0');
  await search.press('Enter');
  assert.equal(await search.inputValue(), 'canvas');
  assert.equal(await $('#completions').isHidden(), true);
  // Two same-name projects and a third package with the term only in its README.
  await $('.card p mark').first().waitFor();
  await $('#status').filter({ hasText: '3 results' }).waitFor();
  assert.deepEqual(await $('.card h2').allTextContents(), ['canvas', 'canvas', 'colors']);
  assert(!(await $('.card .excerpt').first().textContent())!.startsWith('Utilities for working with colours'));
  assert.equal(await $('.card .excerpt').first().locator('..').getAttribute('href'), '/pkg/colors.html#readme-usage');
  await $('#nimony').click();
  await $('.card').first().waitFor();
  assert.equal(await $('.card').count(), 1);
  assert.equal(await $('.package-link').getAttribute('href'), '/pkg/nimony~other~canvas.html');
  await $('#all').click();
  await $('.suggestions [data-tag=web]').click();
  await $('.package-link').first().waitFor();
  assert.equal(await $('.card').count(), 1);
  await $('#active-tag').click();
  await $('#sort').selectOption('stars');
  await $('.card').nth(2).waitFor();
  assert.deepEqual(await $('.card h2').allTextContents(), ['canvas', 'colors', 'canvas']);
  assert.equal(await $('.package-link').first().getAttribute('href'), '/pkg/canvas.html');
  await search.fill('rendering'); // The last tag: not joined to the previous tag.
  await page.waitForURL(/rendering/);
  await $('.card p mark').first().waitFor();
  assert.equal(await $('.card p mark').first().textContent(), 'rendering');
  // A README-only identifier inside a code example, including completion.
  await search.fill('intentio');
  await $('#completions li').filter({ hasText: 'intentionally' }).first().waitFor();
  await search.press('ArrowDown');
  await search.press('Enter');
  assert.equal(await search.inputValue(), 'intentionally');
  await page.waitForURL(/intentionally/);
  assert.equal(new URL(page.url()).searchParams.has('full'), false);
  await $('.card p mark').first().waitFor();
  assert.equal(await $('.card p mark').first().textContent(), 'intentionally');
  const packageURL = page.url();
  const examplesURL = new URL(packageURL);
  examplesURL.searchParams.set('view', 'examples');
  // Hold each response until the renderer, search module and index are all in flight.
  const requested = Promise.all(exampleFiles.map((path) => page.waitForRequest('**' + path)));
  for (const path of exampleFiles) {
    await page.route('**' + path, (route) => requested.then(() => route.continue()), { times: 1 });
  }
  await Promise.all([requested, page.waitForRequest('**' + importsModule), $('a[data-view=examples]').click()]);
  await $('.example').first().waitFor();
  assert.equal(page.url(), examplesURL.href);
  await page.goBack();
  await $('.card p mark').first().waitFor();
  assert.equal(page.url(), packageURL);
  assert.equal(await search.inputValue(), 'intentionally');
  await page.reload();
  await $('.card .excerpt').click();
  await page.waitForURL(/pkg\/canvas.html/);
  assert.equal(new URL(page.url()).hash, '#readme-quick-start');
  assert.equal(await $('#cmd').inputValue(), 'nimble install canvas');
  assert(await $('#use-nimble').isChecked());
  assert(await $('#atlas-cmd').isHidden());
  await $('#use-nimble').focus();
  await page.keyboard.press('ArrowRight');
  assert(await $('#atlas-cmd').isVisible());
  await page.keyboard.press('ArrowLeft');
  assert(await $('#cmd').isVisible());
  assert.equal(await $('.readme script').count(), 0);
  assert.equal(await $('.readme h2').count(), 1);
  assert.equal(await $('.readme pre .hljs-keyword').first().textContent(), 'import');
  assert.equal(await $('.project-links a').nth(1).getAttribute('href'), 'https://example.org/docs/');
  assert.equal(await $('.related a').first().getAttribute('href'), '/pkg/colors.html');
  for (const width of [1440, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await fits();
    assert(await $('#cmd').isVisible());
    assert(await $('.readme pre').evaluate((pre) => pre.scrollWidth > pre.clientWidth));
  }
  assert(await $('.readme table').evaluate((el) => el.scrollWidth > el.clientWidth));
  async function checkMetadata(id: string, title: string, description: string) {
    const url = `https://nimble.eu.org/pkg/${id}.html`;
    assert.equal(await page.title(), title);
    assert.equal(await $('meta[name="description"]').getAttribute('content'), description);
    assert.equal(await $('link[rel=canonical]').getAttribute('href'), url);
    assert.equal(await $('meta[property="og:url"]').getAttribute('content'), url);
    assert.equal(await $('meta[property="og:type"]').getAttribute('content'), 'website');
    assert.equal(await $('meta[property="og:title"]').getAttribute('content'), title);
    assert.equal(await $('meta[property="og:description"]').getAttribute('content'), description);
    assert.equal(await $('meta[name="twitter:card"]').getAttribute('content'), 'summary');
    assert.equal(await $('meta[name="twitter:title"]').getAttribute('content'), title);
    assert.equal(await $('meta[name="twitter:description"]').getAttribute('content'), description);
    assert.equal(await $('meta[property^="og:image"], meta[name^="twitter:image"]').count(), 0);
    assert.doesNotMatch(await page.content(), /\/previews\//);
  }
  await checkMetadata(
    'canvas',
    'canvas · Nim Package Directory',
    'A lightweight 2D drawing library for the web & desktop.',
  );
  await $('.package-nav a[href="#activity"]').tap();
  await $('#activity').waitFor();
  assert(await $('#readme').isHidden());
  assert.equal(await $('.chart rect').count(), 3);
  await $('.chart summary').tap();
  assert.deepEqual(await $('.chart dd').allTextContents(), ['14', '111', '8']);
  await fits();
  await $('.package-nav a[href="#releases"]').tap();
  await $('#releases').waitFor();
  assert.equal(await $('.download-summary strong').textContent(), '160');
  assert.equal(await $('#releases meter, #releases progress').count(), 0);
  assert.equal(await $('.split-chart circle').count(), 2);
  assert.deepEqual(await $('.releases tbody td:last-child').allTextContents(), ['31.2%', '—', '68.8%']);
  assert(await $('.releases time').first().isVisible());
  await fits();
  await page.goBack();
  await $('#activity').waitFor();
  await $('.package-nav a[href="#readme"]').tap();
  await $('#readme').waitFor();
  await page.context().grantPermissions(['clipboard-write', 'clipboard-read']);
  await $('label[for=use-atlas]').tap();
  assert(await $('#cmd').isHidden());
  assert.equal(await $('#atlas-cmd').inputValue(), 'atlas use canvas');
  await $('[data-copy="atlas-cmd"]').tap();
  await page.getByText('Copied!', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'atlas use canvas');
  await fits();
  await page.goto('/pkg/colors.html');
  assert(await $('#atlas-cmd').isVisible());
  assert.equal(await $('#atlas-cmd').inputValue(), 'atlas use colors');
  await $('#theme').tap();
  await $('#menu').tap();
  await $('#nimony-link').tap();
  await page.waitForURL('**/nimony/');
  await page.getByRole('link', { name: 'Search Nimony' }).tap();
  await $('.card').first().waitFor();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  assert.equal(await $('.card').count(), 3);
  assert(await $('#highlights').isHidden());
  assert(await $('.year-link').isHidden());
  await search.fill('grap');
  await $('#completions li').filter({ hasText: 'Tag' }).first().tap();
  await page.waitForURL(/tag=graphics/);
  assert.equal(await $('.card').count(), 1);
  await fits();
  await $('.card p').tap();
  await page.waitForURL('**/pkg/nimony~other~canvas.html');
  assert(await $('.metadata').evaluate((el) => el instanceof HTMLDetailsElement && !el.open));
  await $('.metadata summary').tap();
  assert(await $('.metadata dl').isVisible());
  assert.equal(await $('#pnak-cmd').inputValue(), 'pnak fetch');
  assert(await $('#pnak-cmd').isVisible());
  assert.equal(await $('.install-choice, #atlas-cmd').count(), 0);
  assert.equal(await $('#requirement').textContent(), 'requires "https://github.com/other/canvas#v1.8.0"');
  await checkMetadata(
    'nimony~other~canvas',
    'canvas by other · Nimony · Nim Package Directory',
    'Vector graphics for Nim 3',
  );
  assert.equal(await $('#activity .repo-metrics').count(), 0);
  assert.equal(await $('#activity h2').filter({ hasText: 'Adoption' }).count(), 1);
  await $('[data-copy="requirement"]').tap();
  await page.getByText('Copied!', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await $('#requirement').textContent());
  await fits();
  await page.goto('/pkg/canvas.html');
  assert(await $('#use-atlas').isChecked());
  await $('label[for=use-nimble]').tap();
  await $('#copy').tap();
  await page.getByText('Copied!', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'nimble install canvas');
  await page.reload();
  assert(await $('#cmd').isVisible());
  // A Nimony tag alone does not establish that pnak can read the manifest.
  await page.goto('/pkg/jsonlite.html');
  assert.equal(await $('#cmd').inputValue(), 'nimble install jsonlite');
  assert.equal(await $('#use-pnak, #requirement, #pnak-cmd').count(), 0);
  await $('label[for=use-atlas]').tap();
  assert.equal(await $('#atlas-cmd').inputValue(), 'atlas use jsonlite');
  assert(await $('#atlas-cmd').isVisible());
  await page.goto('/pkg/streams.html');
  assert(await $('#atlas-cmd').isVisible());
  assert(await $('#requirement').isHidden());
  await $('label[for=use-pnak]').tap();
  assert.equal(await $('#requirement').textContent(), 'requires "https://github.com/example/streams"');
  assert.equal(await $('.command input:visible').inputValue(), 'pnak fetch');
  await $('[data-copy="pnak-cmd"]').tap();
  await page.getByText('Copied!', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'pnak fetch');
  await fits();
  await page.reload();
  assert(await $('#use-pnak').isChecked());
  await page.goto('/pkg/jsonlite.html');
  assert(await $('#cmd').isVisible());
  assert.equal(await $('.metadata dt').filter({ hasText: 'Aliases' }).count(), 0);
  assert.equal(await $('details.related').count(), 0);
  await page.goto('/?full=1&q=intentionally');
  await $('.card p mark').waitFor();
  assert.equal(await $('.card h2').textContent(), 'canvas');
  await $('#nimony').click();
  await page.getByText('No packages found.', { exact: false }).waitFor();
  assert.equal(new URL(page.url()).searchParams.has('full'), false);
  await (await import('./search-browser.ts')).testProgressiveSearch(page);
  await page.goto('/?q=jsnlite'); // A typo still matches metadata.
  await $('.package-link').first().waitFor();
  assert.equal(await $('.card h2').first().innerText(), 'jsonlite');
  await page.goto('/?q=colour');
  await $('.package-link').first().waitFor();
  assert.equal(await $('.card h2').first().innerText(), 'colors');
  await $('#clear').click();
  await fits();
  assert.equal(
    await $('#all').evaluate((tab) => {
      const label = document.createRange();
      label.selectNodeContents(tab.firstChild!);
      return label.getClientRects().length;
    }),
    1,
  );
  await $('#sort').selectOption('updated');
  await fits();
  await search.fill('zzzzzxxy');
  await page.getByText('No packages found.', { exact: false }).waitFor();

  await page.goto('/?q=tag%3Aweb+license%3AMIT+stars%3A%3E50');
  await $('.card').first().waitFor();
  assert.deepEqual(await $('.card h2').allTextContents(), ['canvas']);
  await $('#nim-version').fill('2.4.4');
  await $('#nim-version').blur();
  await $('.compatibility').filter({ hasText: 'Meets declared requirements' }).first().waitFor();
  await page.goto('/?q=intentionally&view=examples');
  await $('.example').first().waitFor();
  const play = new URL((await $('.example a[href^="https://nimplay.eu.org/"]').first().getAttribute('href'))!);
  assert.equal(play.search, '?links=2');
  const fragment = new URLSearchParams(play.hash.slice(1));
  assert.equal(fragment.get('p'), 'canvas@v1.2.0');
  assert.match(Buffer.from(fragment.get('b')!, 'base64url').toString(), /import canvas/);
  await page.goto('/imports/');
  await $('#import-code').fill('import colour, std/strutils');
  await $('#import-form button[type=submit]').click();
  await $('#import-results table').waitFor();
  assert.match(await $('#import-results').innerText(), /Standard library/);
  assert.match(await $('#install-results').innerText(), /nimble install colors/);
  await (await import('./discover-browser.ts')).testDiscovery(page);
  await fits();

  await (await import('./llms-browser.ts')).testMarkdown(page);
  await (await import('./compare-browser.ts')).testCompare(page);
  await (await import('./highlight-browser.ts')).testHighlight(page);

  await page.goto('/analytics.html');
  await $('.ix-months .ix-chart').first().locator('a').first().click();
  assert(await $('#month-0').isVisible());
  await $('.ix-range a[href="/analytics/7d.html"]').click();
  await page.waitForURL('**/analytics/7d.html');
  await (await import('./analytics-header-browser.ts')).testAnalyticsHeader(page);
  for (const path of ['/weekly/', '/years/', '/author/example.html', '/categories/web.html', '/compilers.html']) {
    await page.goto(path);
    await $('h1').first().waitFor();
    await fits();
  }

  await (await import('./follow-browser.ts')).testFollowing(page);
  await page.goto('/pkg/canvas.html');
  await $('.badges summary').click();
  await $('[data-copy=badge-version]').click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /badge\/canvas\/version\.svg/);
  await page.goto('/versions/canvas/v1.2.0.html');
  assert.equal(await $('h1').textContent(), 'canvas v1.2.0');
  await page.goto('/packages/');
  assert.equal(await $('.directory-list a').count(), 6);
  await page.goto('/developers/');
  await fits();

  // JSON and Pagefind can come from independent caches after a deployment.
  const fixture: Package[] = await (await page.request.get('/js/packages.json')).json();
  const reordered = [...fixture];
  [reordered[0], reordered[1]] = [reordered[1], reordered[0]];
  await page.route('**/js/packages.json', (route) => route.fulfill({ json: reordered }), { times: 1 });
  await page.goto('/?q=intentionally');
  await $('.card').first().waitFor();
  assert.deepEqual(await $('.card h2').allTextContents(), ['canvas']);
  await $('.card p mark').waitFor();
  assert.equal(await $('.package-link').getAttribute('href'), '/pkg/canvas.html#readme-quick-start');
  // Same number of packages, different membership: fail closed, not by position.
  const replaced = fixture.map((p) => (p.id === 'canvas' ? { ...p, id: 'other', name: 'other' } : p));
  await page.route('**/js/packages.json', (route) => route.fulfill({ json: replaced }), { times: 1 });
  await page.goto('/?q=intentionally');
  await page.getByText('README search unavailable', { exact: false }).waitFor();
  assert.equal(await $('.card').count(), 0);
  await search.fill('colour');
  await $('.card').first().waitFor();
  assert.equal(await $('.card h2').first().textContent(), 'colors');
  await $('#status').filter({ hasText: 'README search unavailable' }).waitFor();

  // A cancelled search can finish downloading packages.json after the initial
  // page has already been restored. Neither collection may stop at its sentinel.
  const catalog = Array.from({ length: 60 }, (_, i) => ({
    id: `pkg${i}`,
    name: `pkg${i}`,
    stars: 60 - i,
    tags: [],
    nimony: i % 2 === 0,
  }));
  const groups = { all: catalog, nimony: catalog.filter((p) => p.nimony) };
  const initial = { all: groups.all.slice(0, 25), nimony: groups.nimony.slice(0, 25) };
  await page.route('**/js/initial.json', (route) => route.fulfill({ json: initial }), { times: 2 });
  for (const [collection, rows] of Object.entries(groups)) {
    const gate = Promise.withResolvers<void>();
    await page.route(
      '**/js/packages.json',
      async (route) => {
        await gate.promise;
        await route.fulfill({ json: catalog });
      },
      { times: 1 },
    );
    await page.goto(collection === 'all' ? '/' : '/?nimony=1');
    await $('#more').waitFor();
    const request = page.waitForRequest('**/js/packages.json');
    await search.fill('pkg');
    await request;
    await $('#clear').click();
    await $('#more').waitFor();
    assert.equal(await $('.card').count(), 24);
    const response = page.waitForResponse('**/js/packages.json');
    gate.resolve();
    await (await response).finished();
    await $('#more').click();
    await $('.card').nth(24).waitFor();
    assert.equal(await $('.card').count(), Math.min(48, rows.length));
    if (rows.length > 48) await $('#more').click();
    assert.deepEqual(
      await $('.card h2').allTextContents(),
      rows.map((p) => p.name),
    );
    assert(await $('#more').isHidden());
  }

  // A new top package displaces the 24th one between initial.json and Show more.
  const updated = catalog.map((pkg) => (pkg.id === 'pkg58' ? { ...pkg, stars: 100 } : pkg));
  await page.route('**/js/initial.json', (route) => route.fulfill({ json: initial }), { times: 2 });
  await page.route('**/js/packages.json', (route) => route.fulfill({ json: updated }), { times: 2 });
  for (const nimony of [false, true]) {
    await page.goto(nimony ? '/?nimony=1' : '/');
    const expected = updated.filter((pkg) => !nimony || pkg.nimony).sort((a, b) => b.stars - a.stars);
    await $('#more').click();
    await $('.card').nth(24).waitFor();
    if (expected.length > 48) await $('#more').click();
    assert.deepEqual(
      await $('.card h2').allTextContents(),
      expected.map((p) => p.name),
    );
    assert(await $('#more').isHidden());
  }

  await page.route('**/pagefind/pagefind.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: 'export function search() { throw new Error("Unavailable"); }',
    }),
  );
  await page.goto('/?nimony=1&q=canvas');
  await $('.package-link').first().waitFor();
  assert.equal(await $('.package-link').getAttribute('href'), '/pkg/nimony~other~canvas.html');
  await $('#status').filter({ hasText: 'README search unavailable' }).waitFor();
  await page.goto('/docs/?q=parseJson');
  await $('#docs-results a').first().waitFor();
  assert.match(await $('#docs-results').innerText(), /parseJson/);
  await page.route(
    '**/js/symbols.json',
    (route) => route.fulfill({ contentType: 'application/json', body: 'invalid' }),
    { times: 1 },
  );
  await page.goto('/docs/?q=strutils');
  await $('#docs-status').filter({ hasText: 'API search is unavailable' }).waitFor();
  await page.goBack();
  await $('#docs-results a').first().waitFor();
  assert.equal(await $('#docs-query').inputValue(), 'parseJson');
  assert.match(await $('#docs-results').innerText(), /parseJson/);
  await $('#docs-results a').first().click();
  await $('.docs-entry:target').waitFor();
  const modules = $('#docs-modules');
  assert.match((await modules.locator('a').getAttribute('href'))!, /^\/docs\/std\//);
  assert.equal(await modules.locator('.docs-list').count(), 0);
  await modules.locator('summary').click();
  await modules.locator('.docs-list a').first().waitFor();
  assert.match((await modules.locator('.docs-list a').first().getAttribute('href'))!, /^\/docs\/std\//);
  assert.equal(await $('#nav [aria-current=page]').getAttribute('href'), '/docs/');
  await fits();
  const staticContext = await browser.newContext({ baseURL, javaScriptEnabled: false });
  const reader = await staticContext.newPage();
  await reader.goto(page.url());
  await reader.locator('.docs-entry:target').waitFor();
  await reader.locator('#docs-modules summary').click();
  await reader.locator('#docs-modules a').click();
  await reader.locator('.docs-list a').first().waitFor();
  await reader.goto('/years/2026-review.html');
  await reader.locator('[data-topic=registry]').click();
  assert.match(await reader.locator('.rv-story').innerText(), /3,023 packages on Dec 25/);
  await reader.locator('[data-topic=nimony]').click();
  assert.equal(await reader.locator('.rv-example:visible h3').innerText(), 'pulse');
  await reader.locator('.rv-column a[href="#example-sersir_msgpack"]').click();
  assert.match(await reader.locator('.rv-example:visible pre').innerText(), /fromMsgPack/);
  await staticContext.close();
  await page.goto('/docs/std/latest/');
  await $('.docs-list a').first().waitFor();
  await fits();
  await page.goto('/');
  await $('.year-link').click();
  const review = '/years/2026-review';
  await page.waitForURL('**' + review + '.html');
  assert.match(await $('.rv-hero').innerText(), /1,897 GitHub releases/);
  assert.equal(await $('.rv-crown rect').count(), 3060);
  assert.equal(await $('.rv-crown a').count(), 0);
  // The six-package fixture has no registration history. Exercise real SVG links with known identities.
  const ids = ['canvas', 'colors', 'jsonlite', 'streams'];
  const svg = crown({ older: ids, recent: [], live: new Set(ids) });
  await page.route(
    '**' + review + '.html',
    (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: read('dist' + review + '.html').replace(/<svg class="rv-crown".*?<\/svg>/s, svg),
      }),
    { times: 1 },
  );
  await page.reload();
  await $('.rv-crown a').nth(2).focus();
  assert.equal(await $('.rv-crown a[tabindex="0"]').getAttribute('aria-label'), 'jsonlite');
  await $('.rv-crown a').first().hover();
  assert.equal(await $('.rv-hero figcaption').textContent(), 'canvas');
  await $('.rv-hero h1').hover();
  assert.equal(await $('.rv-hero figcaption').textContent(), 'jsonlite');
  await page.keyboard.press('ArrowRight');
  const tile = $('.rv-crown a').nth(3);
  assert.equal(await tile.evaluate((a) => document.activeElement === a), true);
  assert.equal(await $('.rv-hero figcaption').textContent(), await tile.getAttribute('aria-label'));
  await page.keyboard.press('Enter');
  await page.waitForURL('**/pkg/streams.html');
  await page.setViewportSize({ width: 812, height: 375 });
  await page.goto(review + '.html');
  await $('[data-topic=registry]').click();
  await page.waitForURL('**' + review + '/registry.html#stories');
  await page.waitForFunction(
    () => document.querySelector('.rv-story h2')!.getBoundingClientRect().bottom <= innerHeight,
  );
  assert(await $('.rv-topics').evaluate((nav) => nav.getBoundingClientRect().top >= 0));
  await page.goto(review + '.html#nimony');
  await page.waitForURL('**' + review + '/nimony.html#stories');
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(review + '.html');
  await $('[data-topic=nimony]').click();
  await $('#example-pulse pre').waitFor();
  assert(await $('#example-pulse pre').evaluate((code) => code.getBoundingClientRect().bottom <= innerHeight));
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ colorScheme: 'dark' });
  const topics = await $('.rv-topics a').evaluateAll((links) => links.map((a) => a.getAttribute('data-topic')));
  assert.equal(topics.length, 6);
  for (const id of ['highlights', ...topics]) {
    const url = review + (id === 'highlights' ? '' : '/' + id) + '.html';
    await page.goto(url);
    await fits();
    const canonical = read('static/CNAME').trim();
    const image = review + '/' + id + '.png';
    const meta = (key: string) => $(`meta[property="${key}"],meta[name="${key}"]`).getAttribute('content');
    assert.equal(await meta('og:url'), 'https://' + canonical + url);
    const description = await meta('og:description');
    assert.ok(description && !/[<>]/.test(description));
    assert.equal(await meta('twitter:description'), description);
    if (id === 'dependencies') assert.match(description, /unicodedb/);
    if (id === 'nimony') {
      assert.match(description, /37 projects for Nimony/);
      assert.equal(await $('.rv-column a').count(), 37);
      assert.equal(await $('.rv-example:visible mark').innerText(), '{.passive.}');
      await $('.rv-features a[href="#example-lattice"]').click();
      await $('.rv-column [href="#example-lattice"][aria-current]').waitFor();
      assert.equal(await $('.rv-example:visible mark').innerText(), 'asJson(root)');
      await $('.rv-column a[href="#example-tome"]').press('Enter');
      await $('.rv-features [href="#example-tome"][aria-current]').waitFor();
      assert.match(await $('.rv-example:visible pre').innerText(), /port = 9000/);
      await fits();
      await page.goBack();
      assert.equal(await $('.rv-example:visible h3').innerText(), 'lattice');
    }
    if (id === 'registry' || id === 'releases') {
      const lines = await $('.rv-months div').evaluateAll((bars) =>
        bars.map((bar) => {
          const label = document.createRange();
          label.selectNodeContents(bar.lastChild!);
          return label.getClientRects().length;
        }),
      );
      assert.deepEqual(lines, Array(12).fill(1));
    }
    assert.equal(await meta('twitter:card'), 'summary_large_image');
    assert.equal(await meta('og:image'), 'https://' + canonical + image);
    assert.equal(await meta('twitter:image'), await meta('og:image'));
    assert.ok(await meta('og:image:alt'));
    assert.equal(await meta('twitter:image:alt'), await meta('og:image:alt'));
    const png = readFileSync('dist' + image);
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    assert.equal(await meta('og:image:width'), '1200');
    assert.equal(await meta('og:image:height'), '630');
  }
  assert.match(read('dist' + review + '.csv'), /^topic,metric,period_or_package,value/);
  assert.match(read('dist' + review + '.csv'), /nimony,projects,2026-12-25,37/);
  assert.match(read('dist' + review + '.csv'), /nimony,group_network,2026-12-25,10/);
  assert.match(read('dist' + review + '.csv'), /nimony,resolved,2026-12-25,49/);
  assert.match(read('dist' + review + '.pdf'), /^%PDF-/);
  assert.deepEqual(errors, []);
  console.log('Search, autocomplete, package links and responsive layouts passed.');
} finally {
  await browser?.close();
  server.kill();
}
