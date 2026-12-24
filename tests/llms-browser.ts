import type { Page } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

export async function testMarkdown(page: Page) {
  await page.context().grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('/pkg/canvas.html');
  const button = page.locator('#copy-context');
  const status = page.locator('#context-status');
  assert(!(await page.evaluate(() => performance.getEntriesByType('resource').some((r) => r.name.endsWith('.md')))));
  assert.equal(await page.locator('#view-markdown').getAttribute('href'), '/pkg/canvas.md');
  await button.click();
  await status.getByText('Markdown copied.').waitFor();
  const card = await readFile('dist/pkg/canvas.md', 'utf8');
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), card);
  assert.match(card, /\/examples\/canvas.md/);
  assert.match(card, /\/pkg\/colors.md/);
  assert.doesNotMatch(card, /bad\(\)|<script/);
  const pending = page.waitForEvent('download');
  await page.getByText('Download context', { exact: true }).click();
  const download = await pending;
  assert.equal(download.suggestedFilename(), 'canvas-context.md');
  assert.equal(await readFile(await download.path(), 'utf8'), await readFile('dist/pkg/canvas/context.md', 'utf8'));
  await page.route('**/pkg/canvas.md', (route) => route.fulfill({ body: '<html>not a package</html>' }), { times: 1 });
  await button.click();
  await status.getByText(/Could not load/).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), card);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await button.click();
  assert.equal(await status.locator('textarea').inputValue(), card);
}
