import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beginPages, copyAssets, origin, page, write } from '../scripts/site.ts';
import { renderPreviews } from '../scripts/previews.ts';
import { readPage } from '../src/templates/page.ts';

test('page inputs retain exact URLs and cannot replace static files or exports', (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-pages-'));
  process.chdir(root);
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  beginPages('2026-12-24T00:00:00Z');
  mkdirSync('static');
  writeFileSync('static/CNAME', 'example.com');
  const path = '/docs/nimony~Foo~Bar/latest/index.html';
  const create = (url: string) => page(url, 'Title & <test>', 'Description', '<article />', { markdown: true });
  create(path);
  const input = readPage(path);
  assert.equal(input.title, 'Title & <test> · Nim Directory');
  assert.equal(input.canonical, origin + '/docs/nimony~Foo~Bar/latest/');
  assert.equal(input.buildTime, '2026-12-24 00:00 UTC');
  assert.match(input.head, /href="\/docs\/nimony~Foo~Bar\/latest\/index.md"/);
  assert.throws(() => create(path), /Duplicate site path/);
  assert.throws(() => write(path, ''), /Duplicate site path/);
  assert.throws(() => write('/CNAME', ''), /Duplicate site path/);
  write('/data.json', {});
  assert.throws(() => create('/data.json'), /Duplicate site path/);
  assert.throws(() => create('/../index.html'), /Invalid site path/);
  beginPages('2026-12-25T00:00:00Z');
  create(path);
  assert.equal(readPage(path).buildTime, '2026-12-25 00:00 UTC');
});

test('a generated JPEG cannot replace an existing preview', async (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-previews-'));
  process.chdir(root);
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  beginPages();
  cpSync(join(cwd, 'static'), 'dist', { recursive: true });
  mkdirSync('dist/previews', { recursive: true });
  writeFileSync('dist/previews/directory.jpg', 'existing');
  await assert.rejects(renderPreviews([]), /Duplicate site path/);
});

test('Astro assets can share an existing directory but never overwrite an export', (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-assets-'));
  process.chdir(root);
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  mkdirSync('dist/js', { recursive: true });
  mkdirSync('.build/html/js', { recursive: true });
  writeFileSync('dist/js/index.json', 'export');
  writeFileSync('.build/html/js/page.js', 'script');
  copyAssets();
  assert.equal(readFileSync('dist/js/page.js', 'utf8'), 'script');
  assert.throws(copyAssets, { code: 'EEXIST' });
  assert.equal(readFileSync('dist/js/index.json', 'utf8'), 'export');
});
