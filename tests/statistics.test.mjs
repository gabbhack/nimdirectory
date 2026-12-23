import test from 'node:test';
import assert from 'node:assert/strict';
import { activity, observe, updateHistory } from '../scripts/statistics.mjs';
import { readReleases, collectReleases } from '../scripts/releases.mjs';
import { starEvents } from '../scripts/star-events.mjs';
import { prepare, checkDependencies } from '../scripts/prepare.mjs';

const pkg = (files, stars = 10) => ({ stars, github: { count: 1, releases: [{ files, date: '2025-01-01' }] } });

test('daily observations compare asset IDs, replacing same-day builds and ignoring removed files', () => {
  const first = observe(pkg({ a: 10, b: 42 }), '2025-01-01');
  const second = observe(pkg({ a: 13 }), '2025-01-02', first);
  const third = observe(pkg({ a: 16, c: 2 }, 9), '2025-01-02', second);
  assert.deepEqual(third.points, [['2025-01-01', 10, null, null], ['2025-01-02', 9, 8, null]]);
  assert.equal(observe(pkg({ a: 16, c: 2 }), '2025-01-03', third).points.at(-1)[2], 0);
  assert.equal(observe(pkg({ a: 20 }), '2025-01-04', third).points.at(-1)[2], null);
  assert.equal(observe(pkg({ a: 24 }), '2025-06-01', third).points.length, 3);
});

test('keep unobserved repositories, compacting old measurements without filling gaps or inflating coverage', () => {
  const repo = pkg({ a: 10 });
  repo.github.id = 42;
  const first = updateHistory([repo, repo], '2026-01-01');
  assert.equal(first.observed, 1); // Two packages in the same repository.
  const missing = updateHistory([], '2026-01-02', first.history);
  assert.equal(missing.observed, 0);
  assert.deepEqual(missing.history, first.history);
  const back = updateHistory([repo], '2026-01-03', missing.history);
  assert.deepEqual(back.history[42].points, [['2026-01-01', 10, null, null], ['2026-01-03', 10, null, null]]);
  const daily = updateHistory([], '2028-01-01', back.history);
  assert.deepEqual(daily.history[42].points, back.history[42].points);
  const old = updateHistory([], '2028-02-01', daily.history);
  assert.deepEqual(old.history[42].points, []);
  assert.deepEqual(old.history[42].monthly, [['2026-01-03', 10, null, null]]);
  assert.deepEqual(updateHistory([], '2028-02-02', old.history).history, old.history);
});

test('a missed same-day refresh keeps the last snapshot and its original baseline', () => {
  const repo = pkg({ a: 10 });
  repo.github.id = 42;
  const first = updateHistory([repo], '2026-01-01');
  repo.github.releases[0].files = { a: 12 };
  const morning = updateHistory([repo], '2026-01-02', first.history);
  const missed = updateHistory([], '2026-01-02', morning.history);
  assert.equal(missed.observed, 0);
  assert.deepEqual(missed.history, morning.history);
  repo.github.releases[0].files = { a: 15 };
  const evening = updateHistory([repo], '2026-01-02', missed.history);
  assert.deepEqual(evening.history[42].points, [['2026-01-01', 10, null, null], ['2026-01-02', 10, 5, null]]);
});

test('only count uploaded assets; hide unknown totals and do not invent star observations', () => {
  const full = pkg({ a: 3, b: 4 });
  const first = observe(full, '2025-01-01');
  const stats = activity(full.github, first, { 2021: 120, 2023: 7 });
  assert.equal(stats.downloads, 7);
  assert.equal(stats.charts.length, 1);
  assert.equal(stats.charts[0].samples[1].x, 21); // Gap for the absent year.
  for (const other of [pkg(null), pkg({}), { ...full, github: { ...full.github, cursor: 'more' } }]) {
    const snapshot = observe(other, '2025-01-02', first);
    assert.equal(snapshot.points.at(-1)[2], null);
    assert.equal(activity(other.github, snapshot).downloads, -1);
  }
  const data = activity(full.github, observe(full, '2025-01-02', first));
  assert.equal(data.charts[1].samples[0].height, 0);
});

test('paginate published releases and discard truncated per-release asset totals', async () => {
  const batch = (id, tag, totalCount, cursor = null) => ({ databaseId: id, visibility: 'PUBLIC', releases: {
    totalCount: 2, pageInfo: { hasNextPage: !!cursor, endCursor: cursor },
    nodes: [{ tagName: tag, publishedAt: '2025-01-01T10:00:00Z', releaseAssets: { totalCount, nodes: [{ id: 'a', downloadCount: 12 }] } }],
  } });
  const github = { id: 1, ...readReleases(batch(1, 'v2', 1, 'next')) };
  await collectReleases([{ github }], async () => ({ p0: batch(1, 'v1', 42) }), () => '');
  assert.deepEqual(github.releases.map(r => r.files), [{ a: 12 }, null]);
  assert.equal(github.cursor, null);
});

test('reuse annual archive by repository ID, excluding years before repository creation', async t => {
  const repos = [{ id: 1, name: 'team/project', created: '2024-06-24' }];
  const calls = t.mock.method(globalThis, 'fetch', async () => new Response('["team/project",202303,47]\n["team/project",202407,8]\n["team/project",202410,10]\n'));
  const saved = await starEvents(repos, 2024);
  assert.deepEqual(saved.years[1], { 2024: 18 });
  const next = await starEvents(repos, 2024, saved);
  assert.deepEqual(next, saved);
  assert.equal(calls.mock.callCount(), 1);
});

test('pnak selects a verified .nimble tag instead of the default .nimk branch', () => {
  const item = { name: 'example', nimony: true, url: 'https://github.com/org/example.git', manifest: { name: 'example.nimk' } };
  assert.equal(prepare(item).pnakUrl, '');
  assert.equal(prepare({ ...item, manifest: undefined }).pnakUrl, '');
  assert.equal(prepare({ ...item, pnakTag: 'v0.1.0' }).pnakUrl, 'https://github.com/org/example#v0.1.0');
  assert.equal(prepare({ ...item, manifest: { name: 'example.nimble' } }).pnakUrl, 'https://github.com/org/example');
});

test('Nimony registry tags trigger pnak dependency checks before rendering', async () => {
  const packages = ['nim3', 'NIMONY', ' nim-3 ', 'Nim 3', 'nim30'].map((tag, i) => prepare({
    name: `streams${i}`, tags: ['io', tag], url: `https://github.com/x/streams${i}`,
    manifest: { name: `streams${i}.nimble`, text: 'requires "https://github.com/x/missing"' },
  }));
  await checkDependencies(packages, async names => {
    assert.deepEqual(names, ['x/missing']);
    return new Map([['x/missing', null]]);
  });
  for (const pkg of packages.slice(0, 4)) {
    assert.equal(pkg.nimony, true);
    assert.equal(pkg.missingRepo, 'x/missing');
  }
  assert.equal(packages[4].nimony, false);
  assert.equal(packages[4].missingRepo, undefined);
});

test('follow renamed repos and cycles when reporting missing pnak dependencies', async () => {
  const pkg = (name, deps) => prepare({ name, nimony: true, url: `https://github.com/x/${name}`,
    manifest: { name: `${name}.nimble`, text: deps.map(dep => `requires "https://github.com/x/${dep}"`).join('\n') } });
  const projects = [pkg('a', ['old-b']), pkg('b', ['a', 'gone#v1.2']), pkg('c', [])];
  await checkDependencies(projects, async names => {
    assert.deepEqual(names, ['x/old-b', 'x/gone']);
    return new Map([['x/old-b', 'x/b'], ['x/gone', null]]);
  });
  assert.deepEqual(projects.map(p => p.missingRepo), ['x/gone', 'x/gone', undefined]);
});

test('year rollover: retain old observations on failure, then retry', async t => {
  const repos = [{ id: 1, name: 'team/project', created: '2021-06-24' }];
  const saved = { through: 2024, years: { 1: { 2024: 8 } } };
  t.mock.method(console, 'warn', () => {});
  const responses = [new Response(null, {status: 503}), new Response('["team/project",202407,8]\n["team/project",202509,10]')];
  t.mock.method(globalThis, 'fetch', async () => responses.shift());
  const fallback = await starEvents(repos, 2025, saved);
  assert.deepEqual(fallback, saved);
  assert.equal((await starEvents(repos, 2025, fallback)).years[1][2025], 10);
});

test('rank only complete seven and thirty day download windows, including observed zeroes', () => {
  const points = Array.from({ length: 31 }, (_, i) => [`2026-03-${String(i + 1).padStart(2, '0')}`, 10, i === 0 ? null : i]);
  const results = days => activity(pkg({}).github, { points: days, files: { a: 465 } });
  assert.equal(results(points).downloads7, 189);
  assert.equal(results(points).downloads30, 465);
  assert.equal(results(points.slice(0, 30)).downloads30, -1);
  assert.equal(results(points.filter((_, i) => i !== 27)).downloads7, -1);
  points[30][2] = 0;
  assert.equal(results(points).downloads7, 159);
  points[30][2] = null;
  assert.equal(results(points).downloads7, -1);
});

test('seven-day star changes compare exact dates, not the last seven rows or the sum of star events', () => {
  const change = points => activity(pkg({}).github, {points}).starChange7;
  assert.equal(change([['2026-01-31', 9, null], ['2026-02-07', 13, null]]), 4);
  assert.equal(change([['2026-01-31', 9, null], ['2026-02-07', 8, null]]), -1);
  assert.equal(change([['2026-01-31', 9, null], ['2026-02-08', 13, null]]), undefined);
});

test('a partial same-day release scan preserves the measured increment and the next baseline', () => {
  const first = observe(pkg({ a: 10 }), '2025-01-01');
  const morning = observe(pkg({ a: 15 }), '2025-01-02', first);
  const partial = observe(pkg(null, 12), '2025-01-02', morning);
  assert.deepEqual(partial.points.at(-1), ['2025-01-02', 12, 5, null]);
  assert.equal(activity(pkg(null).github, partial).downloads, -1);
  assert.equal(observe(pkg({ a: 19 }), '2025-01-03', partial).points.at(-1)[2], 4);
});

test('pick stable and preview releases by publication time independently of the GitHub Latest designation', () => {
  const release = (tag, time, prerelease = false) => ({ tag, prerelease, date: '2026-12-21',
    publishedAt: '2026-12-21T' + time + ':00Z', url: 'https://github.com/x/a/releases/tag/' + tag, files: {} });
  const releases = [release('v0.15.0', '00:01'), release('v0.20.0-beta', '14:00', true), release('v0.19.0', '12:00')];
  const repo = { count: 3, releases };
  const item = prepare({ name: 'lib', release: { tagName: releases[0].tag, url: releases[0].url },
    activity: activity(repo, observe({ github: repo, stars: 9 }, '2026-12-22')) });
  assert.equal(item.release, 'v0.15.0');
  assert.equal(item.stable, 'v0.19.0');
  assert.equal(item.stableUrl, releases[2].url);
  assert.equal(item.prerelease, 'v0.20.0-beta');
});
