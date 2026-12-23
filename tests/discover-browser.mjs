import assert from 'node:assert/strict';

export async function testDiscovery(page) {
  const api = page.locator('#result-types [data-view=api]');
  let count;
  for (const view of ['examples', 'readme', 'api']) {
    await page.goto('/?view=' + view);
    await api.waitFor();
    const label = await api.innerText();
    assert.match(label, /API \([1-9][\d,]*\)/);
    assert.equal(label, count ??= label);
  }
  await page.goto('/imports/');
  await page.locator('#import-code').fill('##[\n import canvas\n]##\nimport "colour" {.all.}, std/doesnotexist');
  await page.locator('#import-form button[type=submit]').click();
  const result = page.locator('#import-results table');
  await result.waitFor();
  assert.match(await result.innerText(), /nimble install colors/);
  assert.match(await result.innerText(), /No package found/);
  assert.doesNotMatch(await result.innerText(), /canvas|Standard library/);
  await page.locator('#import-code').fill('import canvas, colour\n# private comment');
  await page.locator('#import-form button[type=submit]').click();
  const url = new URL(await page.locator('#install-results a').getAttribute('href'));
  const project = new URLSearchParams(url.hash.slice(1));
  assert.equal(url.origin, 'https://nimplay.eu.org');
  assert.match(project.get('p'), /^canvas@v1\.2\.0,colors(?:@.+)?$/);
  assert.equal(Buffer.from(project.get('b'), 'base64url').toString(), 'import "canvas"\nimport "colour"\n\necho "Ready"\n');
}
