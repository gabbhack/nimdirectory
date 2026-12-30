import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { updatePackageHistory, type Stats } from '../scripts/history.ts';
import { buildInsights, ownerKey, slug } from '../scripts/insights.ts';
import {
  compilers,
  delta,
  dependencyChanges,
  growth,
  indexRegistry,
  releaseStats,
  revivalDates,
} from '../scripts/insights-data.ts';
import { decodeRegistry, registryEvents } from '../scripts/insights-registry.ts';
import {
  buildSummary,
  calculateInsights,
  groupStatistics,
  monthlyReleases,
  reportData,
} from '../scripts/insights-model.ts';
import { mergeReleases } from '../scripts/releases.ts';
import { beginPages } from '../scripts/site.ts';
import { parsePackages, type PackageRecord, type Activity } from '../scripts/packages.ts';
import { buildCompare, type FeaturedPackage } from '../scripts/compare.ts';
import { buildDiscovery } from '../scripts/discover.ts';
import { nimonyEdges, packages, review2026, reviewLinks, reviewRegistryCommit } from '../scripts/review-model.ts';
import { crown, total } from '../scripts/review-charts.ts';
import { projectGroups } from '../scripts/review-projects.ts';

const day = '2026-03-01';
const lib = { name: 'lib', url: 'https://github.com/Team/lib.git', tags: ['old'] };

function fixture(record: PackageRecord): FeaturedPackage {
  return {
    ...parsePackages([record])[0],
    docUrl: '',
    docStatus: 'unavailable',
    documented: 0,
    coverage: null,
    builds: [],
    symbols: [],
    docVersions: [],
    examples: [],
    examplesUrl: '',
    alternatives: [],
    consumerIds: new Set(),
  };
}

function development(days: [string, number][]): Activity['development'] {
  return {
    days,
    commits30: 0,
    commits90: 0,
    commits365: 0,
    sinceRelease: null,
    contributors: null,
    newContributors: null,
  };
}

test('registry history distinguishes alias renames, retagging, owner changes, removals and empty months', () => {
  const events = registryEvents([
    ['2025-12-01', [lib, { ...lib, name: 'extra' }]],
    [
      '2026-02-01',
      [
        { name: 'lib', alias: 'renamed' },
        { ...lib, name: 'renamed', url: 'https://github.com/B/lib', tags: ['Web', 'web'] },
      ],
    ],
    ['2026-02-02', [{ ...lib, name: 'renamed', url: 'https://github.com/B/lib', tags: ['web', 'cli'] }]],
  ]);
  const registry = indexRegistry({ events }, day);
  assert.deepEqual(
    registry.summary.monthly.map((m) => m.size),
    [2, 2, 1, 1],
  );
  assert.equal(registry.names.get('renamed')?.date, '2025-12-01');
  assert.equal(registry.names.has('lib'), false);
  assert.equal(registry.names.get('renamed')?.history.length, 2);
  const changes = growth(registry, '2026-02-01', day);
  assert.deepEqual(changes.owners, ['b']);
  assert.equal(changes.net, -1);
  assert.equal(changes.tags.get('web'), 1);
  assert.equal(changes.tags.get('old'), -2);
  assert.equal(changes.tags.get('cli'), 1);
  assert.equal(changes.removed[0].name, 'extra');
  assert.deepEqual(growth(indexRegistry(undefined, day), '2026-02-01', day), {});
});

test('an explicit alias takes precedence over a repository match in either registry order', () => {
  const old = { name: 'old', url: 'https://github.com/B/old' };
  for (const entries of [
    [lib, old],
    [old, lib],
  ]) {
    const events = registryEvents([
      ['2026-01-01', [old]],
      ['2026-02-01', entries],
      [
        '2026-02-02',
        [
          { name: 'old', alias: 'current' },
          { ...lib, name: 'current' },
        ],
      ],
    ]);
    assert.equal(indexRegistry({ events }, day).names.get('current')?.date, '2026-01-01');
    assert.equal(events.at(-1)?.removed[0].name, 'lib');
  }
});

test('an alias to an existing package cannot transfer history to a new name reusing the URL', () => {
  const current = { name: 'current' };
  const events = registryEvents([
    ['2026-01-01', [lib, current]],
    ['2026-02-01', [current, { name: 'lib', alias: 'current' }, { ...lib, name: 'new' }]],
  ]);
  const registry = indexRegistry({ events }, day);
  assert.equal(registry.names.get('current')?.date, '2026-01-01');
  assert.equal(registry.names.get('new')?.date, '2026-02-01');
});

test('a backdated registry commit does not hide later months or reorder renames', () => {
  const renamed = { ...lib, name: 'renamed' };
  const events = registryEvents([
    ['2026-01-04', [{ name: 'first' }]],
    ['2026-02-01', [{ name: 'first' }, lib]],
    ['2026-01-31', [{ name: 'first' }, renamed, { name: 'second' }]],
    ['2026-03-01', [renamed, { name: 'second' }]],
  ]);
  const registry = indexRegistry({ events }, day);
  assert.equal(registry.names.get('renamed')?.date, '2026-02-01');
  assert.deepEqual(registry.summary.monthly, [
    { month: '2026-01', size: 2, added: 2, removed: 0, net: 2 },
    { month: '2026-02', size: 3, added: 1, removed: 0, net: 1 },
    { month: '2026-03', size: 2, added: 0, removed: 1, net: -1 },
  ]);
  assert.equal(growth(registry, '2026-01-01', '2026-01-31').size, 2);
});

test('a removal dated before the first registration leaves a gap instead of a negative registry size', () => {
  const events = registryEvents([
    ['2026-02-01', [lib]],
    ['2026-01-31', []],
  ]);
  const registry = indexRegistry({ events }, day);
  assert.equal(registry.summary.monthly[0].size, null);
  assert.equal(growth(registry, '2026-01-01', '2026-01-31').size, null);
  assert.equal(registry.summary.monthly[1].size, 0);
});

test('release intervals stay within repositories and numeric upgrades ignore pre-releases', () => {
  const a = fixture({
    name: 'a',
    activity: {
      repoId: 1,
      releases: [
        { date: '2026-02-20', tag: '2.0.0' },
        { date: '2026-02-02', tag: 'v1.1.0' },
        { date: '2026-02-04', tag: '1.1.1' },
        { date: '2026-02-03', tag: '2.0.0-beta', prerelease: true },
        { date: '2026-04-01', tag: '3.0.0' },
      ],
    },
  });
  const b = fixture({ name: 'b', activity: { repoId: 2, releases: [{ date: '2026-02-25', tag: '2.0.0' }] } });
  const history = { 1: { releases: [{ date: '2026-02-01', tag: 'v1.0.0' }, a.activity.releases[1]] } };
  a.activity.releases = mergeReleases(a.activity.releases, history[1].releases);
  const packages = [a, a, b];
  const { events: rows } = calculateInsights(
    { packages, day, stats: { history: {}, observed: 2 } },
    indexRegistry(undefined, day),
  );
  const result = releaseStats(rows);
  assert.deepEqual(result, {
    releases: 6,
    publishers: 2,
    stable: 5,
    prerelease: 1,
    median: 3,
    top: 'a',
    peak: 5,
    medianDays: 1,
    meanDays: 4.75,
    major: 1,
    minor: 1,
    patch: 1,
  });
  assert.equal(releaseStats([rows[0], rows[rows.length - 1]]).medianDays, null);
  const months = monthlyReleases(rows, day);
  assert.deepEqual(months.map((m) => m.month).slice(-3), ['2025-12', '2026-01', '2026-02']);
  assert.deepEqual(months.map((m) => m.releases).slice(-3), [0, 0, 5]);
});

test('graph changes require a shared methodology and missing baselines stay unknown', () => {
  const graph: [string, string[], number][] = [
    ['2026-02-01', ['a'], 1],
    ['2026-02-02', ['b'], 2],
    ['2026-02-04', ['c'], 2],
  ];
  const changes = dependencyChanges({ packages: { app: { graph } } });
  assert.equal(changes.has('a'), false);
  assert.equal(changes.get('b')?.[0].added, false);
  assert.equal(changes.get('c')?.[0].added, true);
  const points: [string, number, number][] = [
    ['2026-02-16', 12, 2],
    ['2026-02-23', 17, 3],
  ];
  assert.equal(delta(points, '2026-02-23', day, 1, true), null);
  points[0][2] = 3;
  assert.equal(delta(points, '2026-02-23', day, 1, true), 5);
  assert.equal(delta(points, '2026-02-23', day, 1), null);
  const a = fixture(lib);
  a.activity.development = development([
    ['2025-11-01', 1],
    ['2026-02-01', 2],
  ]);
  assert.deepEqual(revivalDates(a), ['2026-02-01']);
});

test('owner identity includes the forge and category names cannot overwrite an index or escape its directory', () => {
  assert.equal(ownerKey({ owner: 'Team', url: lib.url }), 'team');
  assert.equal(ownerKey({ owner: 'Team', url: 'https://gitlab.com/team/lib' }), 'gitlab.com/team');
  assert.equal(slug('Web'), 'web');
  assert.equal(new Set(['index', '../index', 'C++', 'c#', 'c'].map(slug)).size, 5);
  assert.match(slug('index'), /^x~[a-f0-9]+$/);
  assert.doesNotMatch(slug('../index'), /[./]/);
});

function prepareSite(t: TestContext, snapshots: Parameters<typeof registryEvents>[0]) {
  const root = mkdtempSync(join(tmpdir(), 'nim-insights-'));
  const cwd = process.cwd();
  process.chdir(root);
  beginPages(day + 'T00:00:00Z');
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  return decodeRegistry({ commit: 'a'.repeat(40), events: registryEvents(snapshots), skipped: 0 });
}

test('comparison and analytics exclude the root of a cycle and count shared external consumers once', (t) => {
  prepareSite(t, []);
  const member = { ...lib, owner: 'Team' };
  const defaults = fixture(member);
  const packages = parsePackages([
    { ...member, requires: ['sibling'] },
    { ...member, name: 'sibling', requires: ['lib'] },
    { ...member, name: 'third' },
    { name: 'app', requires: ['lib >= 1', 'lib < 3', 'sibling', 'third', 'nim'] },
    { name: 'client', requires: ['app'] },
    { name: 'other', requires: ['third'] },
    { name: 'nim' },
  ]).map((p) => ({ ...defaults, ...p }));
  const discovery = buildDiscovery({ packages, symbols: [] });
  const comparison = buildCompare({ ...discovery, day, readmes: new Map() });
  assert.match(readFileSync('dist/js/compare~lib.json', 'utf8'), /"coverage":null/);
  const { byId, categories, authors } = buildInsights({ ...comparison, day, stats: { history: {}, observed: 0 } });
  assert.deepEqual(byId.get('lib')?.consumerIds, new Set(['sibling', 'app', 'client']));
  assert.equal(byId.get('lib')?.adoption.transitive, 3);
  assert.equal(byId.get('nim')?.adoption.transitive, 0);
  for (const group of [categories[0], authors[0]]) {
    assert.equal(group.dependents, 2);
    assert.equal(group.influence, 3);
  }
});

test('the offline build separates declared requirements from builds and renders escaped, linked reports', (t) => {
  const registry = prepareSite(t, [['2026-02-01', [lib]]]);
  const p = fixture({
    ...lib,
    tags: ['<img>', 'web', 'node.js'],
    owner: 'Team',
    nimMin: '2.0',
    updated: day,
    stars: 45,
    manifestName: 'lib.nimble',
    hasManifest: true,
    activity: {
      repoId: 1,
      releases: mergeReleases(
        [{ date: '2026-02-01', tag: '<script>', downloads: 5 }],
        [
          { date: '2026-02-01', tag: '<script>' },
          { date: '2026-02-02', tag: 'old' },
        ],
      ),
    },
  });
  p.builds = ['devel', '1.0'].map((version): FeaturedPackage['builds'][number] => ({
    version,
    commit: 'a',
    compiler: 'Nim 2',
    platform: 'Linux',
    docs: 'full',
    compiled: false,
    tests: null,
    coverage: null,
  }));
  const packages = [
    p,
    fixture({ ...p, name: 'other', nimMin: '', archived: true, activity: { repoId: 2, releases: [] } }),
  ];
  const context = updatePackageHistory({
    packages,
    day,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: { history: {}, observed: 2 },
  });
  assert.deepEqual(
    compilers(packages, day).map((c) => c.counts),
    [
      [0, 0, 1, 1],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
    ],
  );
  context.packages.forEach(Object.freeze);
  const result = buildInsights(context, registry);
  assert.equal(Object.hasOwn(context.packages[0], 'adoption'), false);
  assert.equal(result.packages[0].registered, '2026-02-01');
  assert.equal(result.packages[0].builds.length, 2);
  assert.deepEqual(result.analytics.builds, [
    { compiler: 'Nim 2', jobs: 1, full: 1, compiled: { attempted: 1, passed: 0 }, tests: { attempted: 0, passed: 0 } },
  ]);
  const category = readFileSync('dist/categories/node.js.html', 'utf8');
  assert.ok(category.includes('<meta property="og:title" content="node.js · Nim Directory">'));
  assert.ok(category.includes('<meta name="twitter:card" content="summary">'));
  assert.doesNotMatch(category, /og:image|twitter:image|\/previews\//);
  assert.equal(result.analytics.periods[0].added, 0);
  assert.equal(result.weekly[0].date, '2026-02-22');
  assert.equal(result.authors[0].stars, 90);
  assert.equal(result.authors[0].active90, 1);
  assert.match(readFileSync('dist/categories/web.html', 'utf8'), /&lt;img&gt;/);
  assert.match(readFileSync('dist/years/2026.html', 'utf8'), /&lt;script&gt;/);
  assert.match(
    readFileSync('dist/compilers.html', 'utf8'),
    /<td>Nim 2<\/td><td>1<\/td><td>1<\/td><td>0%<\/td><td>—<\/td>/,
  );
  const { dashboards } = result;
  assert.equal(result.analytics.months.at(-1)?.releases, 2);
  for (const path of [
    '/analytics.html',
    '/analytics/7d.html',
    '/analytics/30d.html',
    '/analytics/1y.html',
    '/analytics/all.html',
  ]) {
    assert.match(dashboards[path], /data-month="2026-02" data-releases="2"><b>2<\/b>/);
    assert(dashboards[path].includes(`href="${path}" aria-current="page"`));
    const base = path === '/analytics.html' ? '' : '/analytics.html';
    assert(dashboards[path].includes(`href="${base}#network"`));
    assert(dashboards[path].includes(`href="${base}#method"`));
  }
  rmSync('dist', { recursive: true });
  beginPages(day + 'T00:00:00Z');
  const offline = buildInsights(context);
  assert.equal(offline.analytics.periods[0].added, null);
  assert.equal(offline.packages[0].registered, null);
});

test('reports preserve registration identity, category membership and historical revivals', (t) => {
  const registry = prepareSite(t, [
    ['2025-08-03', [{ ...lib, url: 'https://github.com/original/project' }]],
    ['2025-08-04', []],
    ['2026-02-01', [lib]],
  ]);
  const activity = {
    repoId: 1,
    asOf: day,
    development: development([
      ['2025-07-01', 1],
      ['2025-10-10', 1],
      ['2026-02-03', 1],
    ]),
    releases: [
      { date: '2026-02-02', tag: '1.0.2' },
      { date: '2026-02-02', tag: '1.0.1' },
    ],
  };
  const p = fixture({
    ...lib,
    owner: 'Team',
    updated: day,
    stars: 45,
    manifestName: 'lib.nimble',
    hasManifest: true,
    activity,
  });
  const packages = [p, { ...p, id: 'other', name: 'other', tags: ['other'] }];
  const context = updatePackageHistory({
    packages,
    day,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: { history: {}, observed: 2 },
  });
  context.packages.forEach(Object.freeze);
  const { dashboards } = buildInsights(context, registry);
  const html = (path: string) => readFileSync(`dist/${path}.html`, 'utf8');

  const category = html('categories/old');
  assert.match(category, /Recently released.*lib\.html">lib<\/a> 1\.0\.2.*lib\.html">lib<\/a> 1\.0\.1/);
  assert.doesNotMatch(category, /other\.html/);
  assert.match(html('years/2025'), /New packages<\/h3><p>lib<\/p>/);
  assert.match(html('years/2026'), /New packages<\/h3><p><a href="\/pkg\/lib\.html">lib<\/a>/);
  assert.match(dashboards['/analytics/all.html'], /<td>lib<\/td><td>2025-08-03/);
  assert.match(html('weekly/2025-10-12'), /Revived · after 90 quiet days.*2025-10-10/);
  assert.match(html('weekly/2026-02-08'), /Revived · after 90 quiet days.*2026-02-03/);
  const revived = dashboards['/analytics/1y.html'].match(/Revived after a 90-day break.*?<\/ol>/)?.[0];
  assert(revived);
  assert.match(revived, /2026-02-03/);
  assert.doesNotMatch(revived, /2025-10-10/);
});

test('compiler outcomes deduplicate package, commit, compiler and platform, ignoring absent results', () => {
  const b: FeaturedPackage['builds'][number] = {
    version: 'devel',
    compiler: '2.4.4',
    commit: 'a',
    platform: 'Linux',
    docs: 'full',
    compiled: true,
    tests: true,
    coverage: null,
  };
  const skipped: typeof b = { ...b, platform: 'macOS', docs: 'failed', compiled: false, tests: null };
  const packages = [
    {
      id: 'a',
      builds: [
        { ...b, version: 'devel' },
        { ...b, version: '1.0' },
        skipped,
        { ...b, commit: 'b', tests: false },
        { ...b, compiler: '2.2.4' },
      ],
    },
    { id: 'b', builds: [b] },
  ];
  const rates = buildSummary(packages);
  assert.deepEqual(rates, [
    { compiler: '2.4.4', jobs: 4, full: 3, compiled: { passed: 3, attempted: 4 }, tests: { passed: 2, attempted: 3 } },
    { compiler: '2.2.4', jobs: 1, full: 1, compiled: { passed: 1, attempted: 1 }, tests: { passed: 1, attempted: 1 } },
  ]);
});

test('group and report calculations share releases without reading or rendering site files', () => {
  const p = fixture({
    ...lib,
    tags: ['web'],
    owner: 'Team',
    stars: 45,
    manifestName: 'lib.nimble',
    activity: { repoId: 1, releases: mergeReleases([], [{ tag: '1.0.0', date: '2026-02-10' }]) },
  });
  const packages = [p, { ...p, id: 'sibling', name: 'sibling' }];
  const stats: Stats = { history: {}, packages: {}, registry: [], observed: 1 };
  const context = calculateInsights({ packages, stats, day }, indexRegistry(undefined, day));
  const [category] = groupStatistics(context, false);
  assert.equal(category.group.repositories, 1);
  assert.equal(category.group.stars, 45);
  assert.deepEqual(category.history, [['2026', 1]]);
  assert.equal(reportData(context, '2026-02-09', '2026-02-15', null).summary.stable, 1);
  assert.equal(context.months.at(-1)?.stable, 1);
});

test('registry replay validates change records and UTC dates before indexing', () => {
  const events = registryEvents([
    ['2026-02-01', [lib]],
    ['2026-02-03', [{ ...lib, tags: ['new'] }]],
  ]);
  const registry = { commit: 'a'.repeat(40), skipped: 0, events };
  assert.deepEqual(decodeRegistry(registry), registry);
  assert.throws(() => decodeRegistry({ ...registry, skipped: -1 }));
  assert.throws(() => decodeRegistry({ ...registry, events: [{ ...events[0], day: '2026-02-29' }] }));
  assert.throws(() => decodeRegistry({ ...registry, events: [{ ...events[0], changed: [{}] }] }));
});

test('the December 25 edition retains the published calendar and Nimony graph in every build', () => {
  const r = review2026;
  assert.equal(r.day, '2026-12-25');
  assert.equal(packages, 3060);
  assert.deepEqual([total(r.releases, 0), total(r.releases, 1)], [817, 1897]);
  assert.deepEqual(r.leaders[0], { id: 'retroui', releases: 146 });
  assert.equal(total(r.registry.months, 1), 435);
  assert.deepEqual(r.registry.months[11], [20, 42]);
  const ids = new Set(r.nimony.map((p) => p.id));
  const owners = new Set(r.nimony.map(({ id }) => id.split('~')[1])).size;
  assert.deepEqual([ids.size, owners, nimonyEdges.length], [37, 4, 49]);
  assert(nimonyEdges.every(([from, to]) => ids.has(from) && ids.has(to)));
});

test('the Nimony chapter groups every December 25 project exactly once', () => {
  const names = projectGroups.flatMap(([, group]) => group.map(([name]) => name));
  assert.deepEqual(names.sort(), review2026.nimony.map(({ id }) => id.split('~')[2]).sort());
  assert.deepEqual(
    projectGroups.map(([, group]) => group.length),
    [10, 8, 6, 6, 5, 2],
  );
});

test('the crown stops at the published commit even when later registry changes are backdated', () => {
  const extra = { name: 'extra' };
  const history = decodeRegistry({
    commit: 'c'.repeat(40),
    skipped: 0,
    events: registryEvents([
      ['2026-12-24', [lib], reviewRegistryCommit],
      ['2026-12-25', [lib, extra], 'b'.repeat(40)],
      ['2026-12-24', [lib, { ...extra, tags: ['new'] }], 'c'.repeat(40)],
    ]),
  });
  const registry = indexRegistry(history, '2026-12-25');
  const byId = new Map([
    ['lib', fixture(lib)],
    ['extra', fixture(extra)],
  ]);
  assert(registry.names.has('extra'));
  const links = reviewLinks(history, registry, byId);
  assert.deepEqual(links.recent, ['lib']);
  assert.deepEqual(links.live, new Set(['lib']));
  const legacy = registryEvents([['2026-12-24', [lib]]]);
  const current = indexRegistry({ events: legacy }, '2026-12-25');
  assert.equal(reviewLinks({ events: legacy }, current, byId).live.size, 0);
  assert(reviewLinks({ events: legacy, commit: reviewRegistryCommit }, current, byId).live.has('lib'));
});

test('missing repositories and reused names lose their links but retain their historical squares', () => {
  const colors = { name: 'colors', url: 'https://github.com/original/colors' };
  const replacement = { name: 'colors', url: 'https://github.com/other/colors' };
  const history = {
    events: registryEvents([
      ['2025-03-01', [lib]],
      ['2026-12-24', [lib, colors, { name: 'retroui' }], reviewRegistryCommit],
      ['2026-12-26', [lib]],
      ['2027-01-01', [lib, replacement]],
    ]),
  };
  const { id, repoId } = review2026.nimony[0];
  const byId = new Map([
    ['lib', fixture(lib)],
    ['colors', fixture(replacement)],
    [id, fixture({ name: 'other', activity: { repoId: repoId + 1 } })],
  ]);
  const links = reviewLinks(history, indexRegistry(history, '2027-01-01'), byId);
  assert.deepEqual(links.live, new Set(['lib']));
  const svg = crown(links);
  assert.equal(svg.match(/<rect /g)?.length, 3060);
  assert.match(svg, /href="\/pkg\/lib.html"/);
  assert.doesNotMatch(svg, /colors|retroui/);
  byId.set(id, fixture({ name: 'original', activity: { repoId } }));
  assert(reviewLinks(history, indexRegistry(history, '2027-01-02'), byId).live.has(id));
});
