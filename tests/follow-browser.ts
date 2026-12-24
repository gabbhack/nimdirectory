import type { Page } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Run with the sample catalogue and the same base URL as tests/browser.ts.
export async function testFollowing(page: Page) {
  const $ = (selector: string) => page.locator(selector);
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('nimdirectory.following')!));
  const upload = (buffer: Buffer) =>
    $('#follow-import').setInputFiles({ name: 'library.json', mimeType: 'application/json', buffer });
  await page.goto('/pkg/canvas.html');
  await $('[data-follow]').waitFor();
  await page.goto('/');
  assert.equal(
    await page.evaluate(() =>
      performance.getEntriesByType('resource').some((entry) => /\/js\/follow(?:-.*\.js|\.json)$/.test(entry.name)),
    ),
    false,
  );
  await page.goto('/pkg/canvas.html');
  await $('[data-follow]').click();
  await $('[data-follow][aria-pressed=true]').waitFor();
  assert.equal((await saved()).following.canvas.stable, 'v1.2.0');

  await page.goto('/following/');
  await $('#follow-list a[href="/pkg/canvas.html"]').waitFor();
  await $('#collection-name').fill('Web & <b>tools</b>');
  await $('#collection-create button').click();
  await $('#collection-package').selectOption('canvas');
  await $('#collection-add button').first().click();
  await $('#follow-list a').waitFor();
  assert.equal(await $('#collection-list b').count(), 0);
  assert.deepEqual((await saved()).collections['Web & <b>tools</b>'], ['canvas']);
  const download = page.waitForEvent('download');
  await $('#follow-export').click();
  const backup = await readFile(await (await download).path());
  assert(!('recent' in JSON.parse(backup.toString())));
  const before = await saved();
  await upload(Buffer.from('{"version":1,"following":{"../x":{}},"collections":{}}'));
  await $('#follow-status')
    .getByText(/Invalid/)
    .waitFor();
  assert.deepEqual(await saved(), before);
  await $('#follow-list button').last().click();
  await $('#collection-package').waitFor();
  await upload(backup);
  await $('#follow-status')
    .getByText(/Imported/)
    .waitFor();
  assert.deepEqual(await saved(), before);
  await page.setViewportSize({ width: 320, height: 800 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('nimdirectory.following')!);
    data.following.canvas.stable = 'v1.1.0';
    data.following.canvas.updated = '2026-02-13';
    data.following.canvas.commit = 'old';
    localStorage.setItem('nimdirectory.following', JSON.stringify(data));
  });
  await page.goto('/');
  await $('#follow-notice').click();
  await $('#follow-list')
    .getByText(/v1\.1\.0 → v1\.2\.0/)
    .waitFor();
  await $('#follow-mark-all').click();
  await $('#follow-mark-all').waitFor({ state: 'hidden' });
  assert.equal((await saved()).following.canvas.stable, 'v1.2.0');
  assert.equal((await saved()).following.canvas.updated, '2026-02-14');
  assert.equal((await saved()).following.canvas.commit, undefined);
  assert.equal(await $('#follow-recent a').first().textContent(), 'canvas');
  await $('#follow-clear').click();
  await $('#follow-clear').waitFor({ state: 'hidden' });
  assert.deepEqual((await saved()).recent, []);
  const peer = await page.context().newPage();
  try {
    await Promise.all([page.goto('/pkg/colors.html'), peer.goto('/pkg/nimony~other~canvas.html')]);
    await Promise.all(
      [page, peer].map(async (tab) => {
        await tab.locator('[data-follow]').click();
        await tab.locator('[data-follow][aria-pressed=true]').waitFor();
      }),
    );
    assert.deepEqual(Object.keys((await saved()).following).sort(), ['canvas', 'colors', 'nimony~other~canvas']);
    // Replay a storage notification delayed until just after our own write from the same base.
    await page.locator('[data-follow]').click();
    await page.locator('[data-follow][aria-pressed=false]').waitFor();
    const base = await page.evaluate(() => localStorage.getItem('nimdirectory.following'));
    await page.locator('[data-follow]').click();
    await page.locator('[data-follow][aria-pressed=true]').waitFor();
    await page.evaluate((oldValue) => {
      const data = JSON.parse(oldValue!);
      data.following.streams = {};
      data.collections.fromImport = ['streams'];
      delete data.following.canvas;
      data.collections['Web & <b>tools</b>'] = [];
      dispatchEvent(
        new StorageEvent('storage', { key: 'nimdirectory.following', oldValue, newValue: JSON.stringify(data) }),
      );
    }, base);
    await page.waitForFunction(() => !!JSON.parse(localStorage.getItem('nimdirectory.following')!).following.streams);
    const merged = await saved();
    assert.deepEqual(Object.keys(merged.following).sort(), ['colors', 'nimony~other~canvas', 'streams']);
    assert.deepEqual(merged.collections['Web & <b>tools</b>'], []);
    assert.deepEqual(merged.collections.fromImport, ['streams']);
    peer.once('dialog', (dialog) => {
      void dialog.accept();
    });
    await peer.goto('/pkg/streams.html');
    await peer.locator('[data-follow][aria-pressed=true]').click();
    await page.waitForFunction(() => !JSON.parse(localStorage.getItem('nimdirectory.following')!).following.streams);
    // A later peer removal invalidates an earlier queued edit, even when it restores the original library.
    const original = await page.evaluate(() => localStorage.getItem('nimdirectory.following'));
    await page.locator('[data-follow]').click();
    await page.locator('[data-follow][aria-pressed=false]').waitFor();
    await page.evaluate(async (original) => {
      const key = 'nimdirectory.following';
      const other = JSON.parse(original!);
      other.following.streams = {};
      const temporary = JSON.stringify(other);
      dispatchEvent(new StorageEvent('storage', { key, oldValue: original, newValue: temporary }));
      dispatchEvent(new StorageEvent('storage', { key, oldValue: temporary, newValue: original }));
      await navigator.locks.request(key, () => undefined);
    }, original);
    assert.deepEqual(Object.keys((await saved()).following), ['nimony~other~canvas']);
    await page.goto('/following/');
    await $('#follow-list a[href="/pkg/nimony~other~canvas.html"]').waitFor();
    const stored = await saved();
    await page.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException('Full', 'QuotaExceededError');
      };
    });
    await $('#follow-clear').click();
    await $('#follow-status')
      .getByText(/Could not save/)
      .waitFor();
    assert.deepEqual(await saved(), stored);
  } finally {
    await peer.close();
  }
  await page.evaluate(() => localStorage.removeItem('nimdirectory.following'));
  await page.goto('/');
}
