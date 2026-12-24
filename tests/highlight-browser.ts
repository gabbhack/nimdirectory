import type { Page } from 'playwright';
import assert from 'node:assert/strict';

export async function testHighlight(page: Page) {
  const $ = (selector: string) => page.locator(selector).first();
  const keyword = (selector: string) => $(selector + ' .hljs-keyword');
  const source = async (selector: string) => {
    const url = new URL((await $(selector).getAttribute('href'))!);
    return Buffer.from(new URLSearchParams(url.hash.slice(1)).get('b')!, 'base64url').toString();
  };
  await page.goto('/examples/?package=canvas');
  const example = $('.example code');
  assert.equal(await keyword('.example').textContent(), 'import');
  assert.equal(await $('.example .hljs-string').textContent(), '"<test> &"');
  assert.equal(await example.locator('test').count(), 0);
  const text = await example.textContent();
  assert.equal(await source('.example a[href^="https://nimplay.eu.org/"]'), text);
  await $('.example button').click();
  await page.getByText('Copied!', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), text);
  const colors = () =>
    example.evaluate((code) =>
      [code, code.querySelector('.hljs-keyword'), code.querySelector('.hljs-string')].map(
        (node) => getComputedStyle(node!).color,
      ),
    );
  const before = await colors();
  await $('#theme').click();
  const after = await colors();
  await $('#theme').click();
  assert.equal(new Set(before).size, 3);
  assert.equal(new Set(after).size, 3);
  assert.notEqual(before[1], after[1]);

  for (const [url, selector] of [
    ['/?q=intentionally&view=examples', '.example'],
    ['/?q=parseJson&view=api', '.symbol'],
    ['/docs/?q=std::parseJson', '#docs-results'],
  ]) {
    await page.goto(url);
    await keyword(selector).waitFor();
  }
  await $('#docs-results a').click();
  assert.equal(await keyword('.docs-entry:target pre').textContent(), 'proc');
  assert.equal(await keyword('#docs-code').textContent(), 'import');
  assert.equal(await source('#docs-play[href]'), await $('#docs-code').textContent());
  assert(
    !(await page.evaluate(() =>
      performance.getEntriesByType('resource').some((r) => r.name.endsWith('/js/highlight-nim.js')),
    )),
  );
}
