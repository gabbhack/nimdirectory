import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { updatePackageHistory } from '../scripts/history.mjs';
import { buildInsights, ownerKey, slug } from '../scripts/insights.mjs';
import { compilers, delta, dependencyChanges, growth, impact, indexRegistry, releaseEvents, releaseStats, repositories, revivalDates } from '../scripts/insights-data.mjs';
import { registryEvents } from '../scripts/insights-registry.mjs';

const day = '2026-03-01';
const lib = { name: 'lib', url: 'https://github.com/Team/lib.git', tags: ['old'] };

test('registry history distinguishes alias renames, retagging, owner changes, removals and empty months', () => {
  const events = registryEvents([
    ['2025-12-01', [lib, { ...lib, name: 'extra' }]],
    ['2026-02-01', [{ name: 'lib', alias: 'renamed' }, { ...lib, name: 'renamed', url: 'https://github.com/B/lib', tags: ['Web', 'web'] }]],
    ['2026-02-02', [{ ...lib, name: 'renamed', url: 'https://github.com/B/lib', tags: ['web', 'cli'] }]],
  ]);
  const registry = indexRegistry({ events }, day);
  assert.deepEqual(registry.summary.monthly.map(m => m.size), [2, 2, 1, 1]);
  assert.equal(registry.names.get('renamed').date, '2025-12-01');
  assert.equal(registry.names.has('lib'), false);
  assert.equal(registry.names.get('renamed').history.length, 2);
  const changes = growth(registry, '2026-02-01', day);
  assert.deepEqual(changes.owners, ['b']);
  assert.equal(changes.net, -1);
  assert.equal(changes.tags.get('web'), 1);
  assert.equal(changes.tags.get('old'), -2);
  assert.equal(changes.tags.get('cli'), 1);
  assert.equal(changes.removed[0].name, 'extra');
  assert.deepEqual(growth(indexRegistry(undefined, day), '2026-02-01', day), {});
});

test('release intervals stay within repositories and numeric upgrades ignore pre-releases', () => {
  const a = { id: 'a', activity: { repoId: 1, releases: [
    { date: '2026-02-20', tag: '2.0.0' }, { date: '2026-02-02', tag: 'v1.1.0' },
    { date: '2026-02-04', tag: '1.1.1' }, { date: '2026-02-03', tag: '2.0.0-beta', prerelease: true },
    { date: '2026-04-01', tag: '3.0.0' },
  ] } };
  const b = { id: 'b', activity: { repoId: 2, releases: [{ date: '2026-02-25', tag: '2.0.0' }] } };
  const history = { 1: { releases: [{ date: '2026-02-01', tag: 'v1.0.0' }, a.activity.releases[1]] } };
  const rows = releaseEvents(repositories([a, a, b]), { history }, day);
  const result = releaseStats(rows);
  assert.deepEqual(result, { releases: 6, publishers: 2, stable: 5, prerelease: 1, median: 3,
    top: 'a', peak: 5, medianDays: 1, meanDays: 4.75, major: 1, minor: 1, patch: 1 });
  assert.equal(releaseStats([rows[0], rows.at(-1)]).medianDays, null);
});

test('graph changes require a shared methodology, impact is cycle safe, and missing baselines stay unknown', () => {
  const graph = [['2026-02-01', ['a'], 1], ['2026-02-02', ['b'], 2], ['2026-02-04', ['c'], 2]];
  const changes = dependencyChanges({ packages: { app: { graph } } });
  assert.equal(changes.has('a'), false);
  assert.equal(changes.get('b')[0].added, false);
  assert.equal(changes.get('c')[0].added, true);
  const a = { id: 'a', dependents: [{ id: 'b' }] }, b = { id: 'b', dependents: [{ id: 'a' }] };
  assert.deepEqual([...impact(a, new Map([['a', a], ['b', b]]))], ['b']);
  const points = [['2026-02-16', 12, 1], ['2026-02-23', 17, 2]];
  assert.equal(delta(points, '2026-02-23', day, 1, true), null);
  points[0][2] = 2;
  assert.equal(delta(points, '2026-02-23', day, 1, true), 5);
  assert.equal(delta(points, '2026-02-23', day, 1), null);
  assert.deepEqual(revivalDates({ activity: { development: { days: [['2025-11-01', 1], ['2026-02-01', 2]] } } }), ['2026-02-01']);
});

test('owner identity includes the forge and category names cannot overwrite an index or escape its directory', () => {
  assert.equal(ownerKey({ owner: 'Team', url: lib.url }), 'team');
  assert.equal(ownerKey({ owner: 'Team', url: 'https://gitlab.com/team/lib' }), 'gitlab.com/team');
  assert.equal(slug('Web'), 'web');
  assert.equal(new Set(['index', '../index', 'C++', 'c#', 'c'].map(slug)).size, 5);
  assert.match(slug('index'), /^x~[a-f0-9]+$/);
  assert.doesNotMatch(slug('../index'), /[./]/);
});

function prepareSite(t, snapshots) {
  const root = mkdtempSync(join(tmpdir(), 'nim-insights-'));
  const cwd = process.cwd(), source = process.env.NIMDIR_REGISTRY_HISTORY;
  process.chdir(root);
  t.after(() => {
    process.chdir(cwd);
    if (source === undefined) delete process.env.NIMDIR_REGISTRY_HISTORY;
    else process.env.NIMDIR_REGISTRY_HISTORY = source;
    rmSync(root, { force: true, recursive: true });
  });
  mkdirSync('.cache');
  writeFileSync('.cache/layout.html', '<title>@@title@@</title>@@head@@@@content@@');
  writeFileSync('.cache/registry.json', JSON.stringify({ events: registryEvents(snapshots), skipped: 0 }));
  process.env.NIMDIR_REGISTRY_HISTORY = '.cache/registry.json';
}

test('the offline build separates declared requirements from builds and renders escaped, linked reports', t => {
  prepareSite(t, [['2026-02-01', [lib]]]);
  const p = { ...lib, id: 'lib', tags: ['<img>', 'web'], owner: 'Team', nimMin: '2.0', updated: day, stars: 45,
    manifestName: 'lib.nimble', hasManifest: true, dependencies: [], dependents: [],
    activity: { repoId: 1, releases: [{ date: '2026-02-01', tag: '<script>' }] },
    builds: [{ compiler: 'Nim 2', docs: 'full', compiled: false, tests: null }], examples: [] };
  const packages = [p, { ...p, id: 'other', name: 'other', nimMin: '', archived: true, activity: { repoId: 2, releases: [] }, builds: [] }];
  const context = { packages, day, byId: new Map(packages.map(p => [p.id, p])), stats: { history: {} } };
  assert.deepEqual(compilers(packages, day).map(c => c.counts), [[0, 0, 1, 1], [0, 0, 1, 0], [0, 0, 1, 0]]);
  updatePackageHistory(context);
  const result = buildInsights(context);
  assert.equal(p.registered, '2026-02-01');
  assert.equal(result.analytics.periods[0].added, 0);
  assert.equal(result.weekly[0].date, '2026-02-22');
  assert.equal(result.authors[0].stars, 90);
  assert.equal(result.authors[0].active90, 1);
  assert.match(readFileSync('public/categories/web.html', 'utf8'), /&lt;img&gt;/);
  assert.match(readFileSync('public/years/2026.html', 'utf8'), /&lt;script&gt;/);
  assert.match(readFileSync('public/compilers.html', 'utf8'), /<td>0%<\/td><td>—<\/td>/);
  const dashboards = JSON.parse(readFileSync('.cache/dashboards.json', 'utf8'));
  for (const path of ['/analytics.html', '/analytics/7d.html', '/analytics/30d.html', '/analytics/1y.html', '/analytics/all.html']) {
    assert(dashboards[path].includes(`href="${path}" aria-current="page"`));
    const base = path === '/analytics.html' ? '' : '/analytics.html';
    assert(dashboards[path].includes(`href="${base}#network"`));
    assert(dashboards[path].includes(`href="${base}#method"`));
  }
  delete process.env.NIMDIR_REGISTRY_HISTORY;
  const offline = buildInsights(context);
  assert.equal(offline.analytics.periods[0].added, null);
  assert.equal(p.registered, null);
});

test('reports preserve registration identity, category membership and historical revivals', t => {
  prepareSite(t, [
    ['2025-08-03', [{ ...lib, url: 'https://github.com/original/project' }]],
    ['2025-08-04', []],
    ['2026-02-01', [lib]],
  ]);
  const activity = {
    repoId: 1, asOf: day, development: { days: [['2025-07-01', 1], ['2025-10-10', 1], ['2026-02-03', 1]] },
    releases: [{ date: '2026-02-02', tag: '1.0.2' }, { date: '2026-02-02', tag: '1.0.1' }],
  };
  const p = { ...lib, id: 'lib', owner: 'Team', updated: day, stars: 45, manifestName: 'lib.nimble',
    hasManifest: true, dependencies: [], dependents: [], activity };
  const packages = [p, { ...p, id: 'other', name: 'other', tags: ['other'] }];
  const context = { packages, day, byId: new Map(packages.map(p => [p.id, p])), stats: { history: {} } };
  updatePackageHistory(context);
  buildInsights(context);
  const html = path => readFileSync('public/' + path + '.html', 'utf8');

  const category = html('categories/old');
  assert.match(category, /Recently released.*lib\.html">lib<\/a> 1\.0\.2.*lib\.html">lib<\/a> 1\.0\.1/);
  assert.doesNotMatch(category, /other\.html/);
  assert.match(html('years/2025'), /New packages<\/h3><p>lib<\/p>/);
  assert.match(html('years/2026'), /New packages<\/h3><p><a href="\/pkg\/lib\.html">lib<\/a>/);
  const dashboards = JSON.parse(readFileSync('.cache/dashboards.json', 'utf8'));
  assert.match(dashboards['/analytics/all.html'], /<td>lib<\/td><td>2025-08-03/);
  assert.match(html('weekly/2025-10-12'), /Revived · after 90 quiet days.*2025-10-10/);
  assert.match(html('weekly/2026-02-08'), /Revived · after 90 quiet days.*2026-02-03/);
  const revived = dashboards['/analytics/1y.html'].match(/Revived after a 90-day break.*?<\/ol>/)[0];
  assert.match(revived, /2026-02-03/);
  assert.doesNotMatch(revived, /2025-10-10/);
});
