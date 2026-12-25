import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beginPages, copyAssets, origin, page, write } from '../scripts/site.ts';

test('generated pages retain exact URLs and cannot replace static files or exports', (t) => {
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
  const create = (url: string) =>
    page(url, 'Title & <test>', 'A "quote" & <test>', '<article>Content</article>', { markdown: true });
  create(path);
  const html = readFileSync('dist' + path, 'utf8');
  const title = 'Title &amp; &lt;test&gt; · Nim Directory';
  const description = 'A &quot;quote&quot; &amp; &lt;test&gt;';
  assert.ok(html.includes(`<title>${title}</title>`));
  assert.ok(html.includes(`<meta name="description" content="${description}">`));
  assert.ok(html.includes(`<meta property="og:title" content="${title}">`));
  assert.ok(html.includes(`<meta property="og:description" content="${description}">`));
  assert.ok(html.includes(`<meta name="twitter:title" content="${title}">`));
  assert.ok(html.includes(`<meta name="twitter:description" content="${description}">`));
  assert.ok(html.includes('<meta name="twitter:card" content="summary">'));
  assert.doesNotMatch(html, /og:image|twitter:image|\/previews\//);
  assert.ok(html.includes('<article>Content</article>'));
  assert.ok(html.includes(`<link rel="canonical" href="${origin}/docs/nimony~Foo~Bar/latest/">`));
  assert.ok(html.includes(`<meta property="og:url" content="${origin}/docs/nimony~Foo~Bar/latest/">`));
  assert.ok(html.includes('Index updated 2026-12-24 00:00 UTC'));
  assert.match(html, /href="\/docs\/nimony~Foo~Bar\/latest\/index.md"/);
  assert.throws(() => create(path), /Duplicate site path/);
  assert.throws(() => write(path, ''), /Duplicate site path/);
  assert.throws(() => write('/CNAME', ''), /Duplicate site path/);
  writeFileSync('dist/client.nim', 'existing');
  assert.throws(() => write('/client.nim', Buffer.from('new')), /Duplicate site path/);
  write('/data.json', {});
  assert.throws(() => create('/data.json'), /Duplicate site path/);
  assert.throws(() => create('/../index.html'), /Invalid site path/);
  rmSync('dist', { recursive: true });
  beginPages('2026-12-25T00:00:00Z');
  create(path);
  assert.ok(readFileSync('dist' + path, 'utf8').includes('Index updated 2026-12-25 00:00 UTC'));
});

test('Static assets can share an existing directory but never overwrite an export', (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-assets-'));
  process.chdir(root);
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  mkdirSync('dist/js', { recursive: true });
  mkdirSync('static/js', { recursive: true });
  writeFileSync('dist/js/index.json', 'export');
  writeFileSync('static/js/page.js', 'script');
  copyAssets();
  assert.equal(readFileSync('dist/js/page.js', 'utf8'), 'script');
  assert.throws(copyAssets, { code: 'EEXIST' });
  assert.equal(readFileSync('dist/js/index.json', 'utf8'), 'export');
});
