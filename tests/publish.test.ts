import { readPage } from '../src/templates/page.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildInsights } from '../scripts/insights.ts';
import { parsePackages } from '../scripts/packages.ts';
import type { Stats } from '../scripts/history.ts';
import type { FeaturedPackage } from '../scripts/compare.ts';
import { badge, feeds, publish } from '../scripts/publish.ts';
import { beginPages, write } from '../scripts/site.ts';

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
    beginPages();
    const item = {
      date: '2026-02-01',
      title: '<release>',
      description: 'A & B',
      url: '/pkg/p.html',
      id: '/pkg/p.html#v1',
    };
    feeds({ origin: 'https://example.org', day: '2026-02-02' }, '/feed/pkg/p', 'A & B', [
      item,
      { ...item, date: '2026-02-03', title: 'Future' },
      { ...item, date: '2026-02-02', title: 'Today', id: '/pkg/p.html#v2' },
    ]);
    for (const suffix of ['', '.atom']) {
      const feed = readFileSync('dist/feed/pkg/p' + suffix + '.xml', 'utf8');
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

test('versions, feeds and analytics share merged releases and keep the latest development sample', (t) => {
  const cwd = process.cwd(),
    dir = mkdtempSync(join(tmpdir(), 'nim-publish-'));
  process.chdir(dir);
  beginPages();
  t.after(() => {
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
  });

  const day = '2026-03-01';
  const releases = [
    { date: '2026-02-04', tag: 'V1.0.0', downloads: 0 },
    { date: '2026-02-01', tag: 'old' },
  ];
  const stats: Stats = {
    observed: 1,
    history: { 1: { day, points: [], releases: [releases[1]], development: [['2026-02-27', 4, 2]] } },
  };
  const [pkg] = parsePackages([
    {
      name: 'demo',
      owner: 'owner',
      url: 'https://github.com/owner/demo',
      tags: ['demo'],
      nimony: true,
      hasManifest: true,
      cachedManifestAt: '2026-02-28T15:00:00Z',
      requires: ['nim', 'missing'],
      activity: {
        repoId: 1,
        asOf: day,
        releases,
        development: {
          days: [],
          commits30: 1,
          commits90: 2,
          commits365: 5,
          contributors: null,
          newContributors: null,
          sinceRelease: null,
        },
      },
    },
  ]);
  const demo: FeaturedPackage = {
    ...pkg,
    docUrl: '',
    docStatus: 'unavailable',
    documented: 0,
    coverage: null,
    builds: [],
    symbols: [],
    docVersions: [
      {
        version: '1.0.0',
        commit: 'a'.repeat(40),
        status: 'source',
        coverage: 50,
        url: '/docs/demo/1.0.0/',
        markdown: '/docs/demo/1.0.0/index.md',
      },
    ],
    examples: [],
    examplesUrl: '',
    alternatives: [],
    transitive: 0,
  };
  const sibling = { ...demo, name: 'sibling', id: 'sibling', docVersions: [] };
  const other = (id: string, repoId = 0) => ({
    ...sibling,
    name: id,
    id,
    url: 'https://github.com/owner/' + id,
    activity: { ...demo.activity, repoId, releases: [{ tag: releases[0].tag, date: day, downloads: null }] },
  });
  const packages = [demo, sibling, other('second', 2), other('unknownA'), other('unknownB')];
  const result = buildInsights({ day, stats, packages, byId: new Map(packages.map((p) => [p.id, p])) });
  result.packages.forEach(Object.freeze);
  const panels = publish({ day, stats, origin: 'https://directory.example', packages: result.packages }, result);
  const read = (file: string) =>
    file.endsWith('.html') ? readPage('/' + file).content : readFileSync('dist/' + file, 'utf8');
  assert.deepEqual(JSON.parse(read('api/v1/packages/demo/versions.json')).releases, releases);
  assert.deepEqual(panels.get('demo')?.versions, ['/versions/demo/V1.0.0.html', '/versions/demo/old.html']);
  assert.match(read('versions/demo/V1.0.0.html'), />0 release asset downloads</);
  assert.match(read('versions/demo/V1.0.0.html'), /href="\/docs\/demo\/1\.0\.0\/">Versioned API/);
  assert.doesNotMatch(read('versions/demo/old.html'), /release asset downloads/);
  assert.match(read('feed/pkg/demo.xml'), /#release-V1\.0\.0.*#release-old/s);
  for (const ext of ['.xml', '.atom.xml']) {
    assert.match(read('feed/pkg/sibling' + ext), /sibling\.html#release-V1\.0\.0/);
    for (const path of ['feed', 'feed/releases', 'feed/author/owner', 'feed/tag/demo', 'feed/nimony']) {
      assert.equal(read(path + ext).match(/#release-V1\.0\.0/g)?.length, 4);
      assert.equal(read(path + ext).match(/#release-old/g)?.length, 1);
    }
  }
  assert.equal(JSON.parse(read('api/v1/analytics.json')).months.at(-1).releases, 2);
  assert.match(result.dashboards['/analytics.html'], /data-month="2026-02" data-releases="2"/);
  const api = JSON.parse(read('api/v1/packages/demo.json'));
  assert.equal(api.cachedManifestAt, '2026-02-28T15:00:00Z');
  assert.deepEqual([api.declaredDirect, api.resolvedDirect, api.unresolvedDirect], [1, 0, 1]);
  const series = JSON.parse(read('api/v1/packages/demo/statistics.json'));
  assert.deepEqual(series.development, [
    ['2026-02-27', 4, 2],
    [day, 5, null],
  ]);
  assert.deepEqual(stats.history[1].development, [['2026-02-27', 4, 2]]);
});
