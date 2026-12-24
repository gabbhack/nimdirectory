import type { Page } from 'playwright';
import assert from 'node:assert/strict';

export async function testAnalyticsHeader(page: Page) {
  const $ = (selector: string) => page.locator(selector);
  const mainLinks = () =>
    $('#nav a').evaluateAll((links) =>
      links.map((link) => {
        if (!(link instanceof HTMLAnchorElement)) throw Error('Expected a navigation link');
        return link.pathname;
      }),
    );
  const heading = () =>
    $('main h1').evaluate((el) => [getComputedStyle(el).fontSize, el.getBoundingClientRect().top + scrollY]);
  await page.goto('/examples/');
  const titleStyle = await heading();
  const navigation = await mainLinks();
  await page.goto('/analytics.html');
  const header = $('.ecosystem > header');
  const text = await header.innerText();
  assert.match(text, /The Nim ecosystem/);
  assert.match(text, /distinct GitHub repositories/);
  for (const path of [
    '/analytics.html',
    '/analytics/7d.html',
    '/analytics/30d.html',
    '/analytics/1y.html',
    '/analytics/all.html',
  ]) {
    if (path !== '/analytics.html') await $(`.ix-range a[href="${path}"]`).click();
    await page.waitForURL('**' + path);
    assert.deepEqual(await mainLinks(), navigation);
    assert.equal(await $('#nav [aria-current="page"]').getAttribute('href'), '/analytics.html');
    assert.equal(await $('.ix-range [aria-current="page"]').getAttribute('href'), path);
    assert.equal(new URL((await $('link[rel="canonical"]').getAttribute('href'))!).pathname, path);
    assert.equal(await header.innerText(), text);
    assert.deepEqual(await heading(), titleStyle);
    assert.equal(await header.locator('p a').getAttribute('href'), '/?nimony=1');
  }
  await $('.ix-nav a[href$="#method"]').click();
  await page.waitForURL('**/analytics.html#method');
  assert(await $('#method:target').isVisible());
}
