import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { badge, feeds } from '../scripts/publish.mjs';
import { write } from '../scripts/site.mjs';

test('escape untrusted badges and reject paths outside the generated site', () => {
  const svg = badge('Nim', '>= "2" & <script>\u0001');
  assert.match(svg, /&gt;= &quot;2&quot; &amp; &lt;script&gt;/);
  assert(!svg.includes('\u0001'));
  assert.throws(() => write('/badge/../../name', 'content'), /Invalid site path/);
});

test('RSS and Atom share the newest dated entries and stable identifiers', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nim-feeds-'));
  const cwd = process.cwd();
  try {
    process.chdir(dir);
    const item = { date: '2026-02-01', title: '<release>', description: 'A & B', url: '/pkg/p.html', id: '/pkg/p.html#v1' };
    feeds({ origin: 'https://example.org', day: '2026-02-02' }, '/feed/pkg/p', 'A & B',
      [item, { ...item, date: '2026-02-03', title: 'Future' }, { ...item, date: '2026-02-02', title: 'Today', id: '/pkg/p.html#v2' }]);
    for (const suffix of ['', '.atom']) {
      const feed = readFileSync('public/feed/pkg/p' + suffix + '.xml', 'utf8');
      assert(!feed.includes('Future'));
      assert(feed.indexOf('Today') < feed.indexOf('&lt;release&gt;'));
      assert(feed.includes('A &amp; B'));
      assert(feed.includes('https://example.org/pkg/p.html#v1'));
      assert(feed.includes('https://example.org/pkg/p.html#v2'));
    }
  } finally {
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
  }
});
