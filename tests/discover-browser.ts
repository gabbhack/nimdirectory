import type { Page } from 'playwright';
import type * as Play from '../src/browser/play.ts';
import assert from 'node:assert/strict';

export async function testDiscovery(page: Page) {
  await page.goto('/?minResolvedDirect=1');
  const resolved = page.getByLabel('Minimum resolved dependencies');
  await page.locator('#status').filter({ hasText: '1 result' }).waitFor();
  assert.equal(await resolved.inputValue(), '1');
  await page.goto('/?minDependencies=1');
  await page.locator('#status').filter({ hasText: '1 result' }).waitFor();
  assert.equal(await page.getByLabel('Minimum declared dependencies').inputValue(), '1');
  assert.equal(await resolved.inputValue(), '');
  const api = page.locator('#result-types [data-view=api]');
  let count;
  for (const view of ['examples', 'readme', 'api']) {
    await page.goto('/?view=' + view);
    await api.waitFor();
    const label = await api.innerText();
    assert.match(label, /API \([1-9][\d,]*\)/);
    assert.equal(label, (count ??= label));
  }
  const { promise: delayed, resolve: resume } = Promise.withResolvers<void>();
  await page.route(
    '**/js/imports.json',
    async (route) => {
      await delayed;
      await route.continue();
    },
    { times: 1 },
  );
  await page.goto('/imports/');
  assert(await page.locator('#import-form button[type=submit]').isDisabled());
  resume();
  await page.locator('#import-code').fill('##[\n import canvas\n]##\nimport "colour" {.all.}, std/doesnotexist');
  await page.locator('#import-form button[type=submit]').click();
  const result = page.locator('#import-results table');
  await result.waitFor();
  assert.match(await result.innerText(), /nimble install colors/);
  assert.match(await result.innerText(), /No package found/);
  assert.doesNotMatch(await result.innerText(), /canvas|Standard library/);
  await page.locator('#import-code').fill('import colour, canvas\n# private comment');
  await page.locator('#import-form button[type=submit]').click();
  await result
    .locator('label')
    .filter({ has: page.locator('a[href="/pkg/canvas.html"]') })
    .locator('input')
    .check();
  const url = new URL((await page.locator('#install-results a').getAttribute('href'))!);
  const project = new URLSearchParams(url.hash.slice(1));
  assert.equal(url.origin, 'https://nimplay.eu.org');
  assert.equal(url.search, '?links=2');
  assert.match(project.get('p')!, /^colors,canvas@v1\.2\.0$/);
  assert.equal(
    Buffer.from(project.get('b')!, 'base64url').toString(),
    'import "colour"\nimport "canvas"\n\necho "Ready"\n',
  );
  const ref = '544515d3f66d213d4044cf1de7d8582eb0c656da';
  const code = 'import canvas\necho "λ"\n';
  const link = await page.evaluate(
    async ({ ref, code }) => {
      const path = '/js/play.js';
      const { playUrl }: typeof Play = await import(path);
      return playUrl(code, ['canvas'], ref);
    },
    { ref, code },
  );
  const pinned = new URL(link);
  assert.equal(pinned.origin + pinned.pathname + pinned.search, 'https://nimplay.eu.org/?links=2');
  const params = new URLSearchParams(pinned.hash.slice(1));
  assert.equal(params.get('p'), 'canvas@' + ref);
  assert.equal(Buffer.from(params.get('b')!, 'base64url').toString(), code);
}
