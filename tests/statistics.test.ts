import test from 'node:test';
import assert from 'node:assert/strict';
import { activity, observe, updateHistory, statistics } from '../scripts/statistics.ts';
import { readReleases, collectReleases } from '../scripts/releases.ts';
import { decodeGraph } from '../scripts/source-schema.ts';
import { starEvents } from '../scripts/star-events.ts';
import { prepare, checkDependencies } from '../scripts/prepare.ts';

import type { Point } from '../scripts/history.ts';
import type { GitHubRepository } from '../scripts/sources.ts';

const repository = { id: 1, name: 'team/project', issues: 0, pulls: 0, created: '2024-01-01' };
const pkg = (files: Record<string, number> | null, stars = 10) => ({
  name: 'project',
  stars,
  github: { ...repository, count: 1, releases: [{ files, tag: 'v1', date: '2025-01-01' }] },
});

test('daily observations compare asset IDs, replacing same-day builds and ignoring removed files', () => {
  const first = observe(pkg({ a: 10, b: 42 }), '2025-01-01');
  const second = observe(pkg({ a: 13 }), '2025-01-02', first);
  const third = observe(pkg({ a: 16, c: 2 }, 9), '2025-01-02', second);
  assert.deepEqual(third.points, [
    ['2025-01-01', 10, null, null],
    ['2025-01-02', 9, 8, null],
  ]);
  assert.equal(observe(pkg({ a: 16, c: 2 }), '2025-01-03', third).points.at(-1)?.[2], 0);
  assert.equal(observe(pkg({ a: 20 }), '2025-01-04', third).points.at(-1)?.[2], null);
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
  assert.deepEqual(back.history[42].points, [
    ['2026-01-01', 10, null, null],
    ['2026-01-03', 10, null, null],
  ]);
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
  assert.deepEqual(evening.history[42].points, [
    ['2026-01-01', 10, null, null],
    ['2026-01-02', 10, 5, null],
  ]);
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
    assert.equal(snapshot.points.at(-1)?.[2], null);
    assert.equal(activity(other.github, snapshot).downloads, null);
  }
  const data = activity(full.github, observe(full, '2025-01-02', first));
  assert.equal(data.charts[1].samples[0].height, 0);
});

test('paginate published releases and discard truncated per-release asset totals', async () => {
  const batch = (id: number, tag: string, totalCount: number, cursor: string | null = null) => ({
    databaseId: id,
    visibility: 'PUBLIC',
    releases: {
      totalCount: 2,
      pageInfo: { hasNextPage: !!cursor, endCursor: cursor },
      nodes: [
        {
          tagName: tag,
          url: 'https://github.com/team/project',
          isDraft: false,
          isPrerelease: false,
          publishedAt: '2025-01-01T10:00:00Z',
          releaseAssets: { totalCount, nodes: [{ id: 'a', downloadCount: 12 }] },
        },
      ],
    },
  });
  const github = { ...repository, ...readReleases(batch(1, 'v2', 1, 'next')) };
  await collectReleases(
    [{ name: 'project', github }],
    async () => ({ p0: batch(1, 'v1', 42) }),
    () => '',
  );
  assert.deepEqual(
    github.releases.map((r) => r.files),
    [{ a: 12 }, null],
  );
  assert.equal(github.cursor, null);
});

const pendingReleases = (size: number) =>
  Array.from({ length: size }, (_, i) => {
    const name = `project${i + 1}`;
    const repo = `team/${name}`;
    return { name, source: { repo }, github: { ...pkg({ a: 12 }).github, name: repo, id: i + 1, cursor: 'next' } };
  });

test('a mixed GitHub quota failure stops release pagination before any split or retry', async () => {
  const quota = { message: 'API rate limit exceeded' };
  for (const type of ['FORBIDDEN', 'MAX_NODE_LIMIT_EXCEEDED']) {
    const typed = { type, message: 'failed' };
    for (const errors of [
      [typed, quota],
      [quota, typed],
    ]) {
      const rows = pendingReleases(9); // The ninth repository would start a second batch.
      let requests = 0;
      await collectReleases(
        rows,
        async () => {
          requests++;
          decodeGraph(JSON.stringify({ data: { p0: null }, errors }));
          return {};
        },
        () => '',
      );
      assert.equal(requests, 1, JSON.stringify(errors));
      assert.deepEqual(rows, pendingReleases(9));
    }
  }
});

test('after a split, only a repository with an advancing release cursor is queried again', async () => {
  const rows = pendingReleases(2);
  const calls: string[][] = [];
  await collectReleases(
    rows,
    async (fields) => {
      calls.push(fields);
      if (fields.length > 1) throw Error('query timed out');
      if (fields[0] === 'team/project1') throw Error('Access denied');
      return {
        p0: {
          databaseId: 2,
          visibility: 'PUBLIC',
          releases: { totalCount: 1, nodes: [], pageInfo: { hasNextPage: true, endCursor: 'last' } },
        },
      };
    },
    (p) => p.source?.repo ?? '',
  );
  assert.deepEqual(calls, [
    ['team/project1', 'team/project2'],
    ['team/project1'],
    ['team/project2'],
    ['team/project2'],
  ]);
  assert.equal(rows[0].github.cursor, 'next');
  assert.equal(rows[1].github.cursor, 'last');
});

test('release pagination respects cancellation even when the request returns data', async () => {
  const controller = new AbortController();
  let requests = 0;
  const run = () =>
    collectReleases(
      pendingReleases(2),
      async () => {
        requests++;
        controller.abort();
        return {};
      },
      () => '',
      controller.signal,
    );
  await assert.rejects(run, { name: 'AbortError' });
  await assert.rejects(run, { name: 'AbortError' });
  assert.equal(requests, 1);
});

test('reuse annual archive by repository ID, excluding years before repository creation', async (t) => {
  const repos = [{ id: 1, name: 'team/project', created: '2024-06-24' }];
  const calls = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response('["team/project",202303,47]\n["team/project",202407,8]\n["team/project",202410,10]\n'),
  );
  const saved = await starEvents(repos, 2024);
  assert.deepEqual(saved.years[1], { 2024: 18 });
  const next = await starEvents(repos, 2024, saved);
  assert.deepEqual(next, saved);
  assert.equal(calls.mock.callCount(), 1);
});

test('pnak selects a verified .nimble tag instead of the default .nimk branch', () => {
  const item = {
    name: 'example',
    nimony: true,
    url: 'https://github.com/org/example.git',
    manifest: { name: 'example.nimk' },
  };
  assert.equal(prepare(item).pnakUrl, '');
  assert.equal(prepare({ ...item, manifest: undefined }).pnakUrl, '');
  assert.equal(prepare({ ...item, pnakTag: 'v0.1.0' }).pnakUrl, 'https://github.com/org/example#v0.1.0');
  assert.equal(prepare({ ...item, manifest: { name: 'example.nimble' } }).pnakUrl, 'https://github.com/org/example');
});

test('Nimony registry tags trigger pnak dependency checks before rendering', async () => {
  const packages = ['nim3', 'NIMONY', ' nim-3 ', 'Nim 3', 'nim30'].map((tag, i) =>
    prepare({
      name: `streams${i}`,
      tags: ['io', tag],
      url: `https://github.com/x/streams${i}`,
      manifest: { name: `streams${i}.nimble`, text: 'requires "https://github.com/x/missing"' },
    }),
  );
  const checked = await checkDependencies(packages, async (names) => {
    assert.deepEqual(names, ['x/missing']);
    return new Map([['x/missing', null]]);
  });
  assert(packages.every((p) => p.missingRepo === undefined));
  for (const pkg of checked.slice(0, 4)) {
    assert.equal(pkg.nimony, true);
    assert.equal(pkg.missingRepo, 'x/missing');
  }
  assert.equal(checked[4].nimony, false);
  assert.equal(checked[4].missingRepo, undefined);
});

test('follow renamed repos and cycles when reporting missing pnak dependencies', async () => {
  const pkg = (name: string, deps: string[]) =>
    prepare({
      name,
      nimony: true,
      url: `https://github.com/x/${name}`,
      manifest: {
        name: `${name}.nimble`,
        text: deps.map((dep) => `requires "https://github.com/x/${dep}"`).join('\n'),
      },
    });
  const projects = [pkg('a', ['old-b']), pkg('b', ['a', 'gone#v1.2']), pkg('c', [])];
  const checked = await checkDependencies(projects, async (names) => {
    assert.deepEqual(names, ['x/old-b', 'x/gone']);
    return new Map([
      ['x/old-b', 'x/b'],
      ['x/gone', null],
    ]);
  });
  assert.deepEqual(
    checked.map((p) => p.missingRepo),
    ['x/gone', 'x/gone', undefined],
  );
});

test('year rollover: retain old observations on failure, then retry', async (t) => {
  const repos = [{ id: 1, name: 'team/project', created: '2021-06-24' }];
  const saved = { through: 2024, years: { 1: { 2024: 8 } } };
  t.mock.method(console, 'warn', () => {});
  const responses = [
    new Response(null, { status: 503 }),
    new Response('["team/project",202407,8]\n["team/project",202509,10]'),
  ];
  t.mock.method(globalThis, 'fetch', async () => responses.shift());
  const fallback = await starEvents(repos, 2025, saved);
  assert.deepEqual(fallback, saved);
  assert.equal((await starEvents(repos, 2025, fallback)).years[1][2025], 10);
});

test('rank only complete seven and thirty day download windows, including observed zeroes', () => {
  const points: Point[] = Array.from({ length: 31 }, (_, i) => [
    `2026-03-${String(i + 1).padStart(2, '0')}`,
    10,
    i === 0 ? null : i,
  ]);
  const results = (days: Point[]) => activity(pkg({}).github, { day: '2026-03-31', points: days, files: { a: 465 } });
  assert.equal(results(points).downloads7, 189);
  assert.equal(results(points).downloads30, 465);
  assert.equal(results(points.slice(0, 30)).downloads30, null);
  assert.equal(results(points.filter((_, i) => i !== 27)).downloads7, null);
  points[30][2] = 0;
  assert.equal(results(points).downloads7, 159);
  points[30][2] = null;
  assert.equal(results(points).downloads7, null);
});

test('seven-day star changes compare exact dates, not the last seven rows or the sum of star events', () => {
  const change = (points: Point[]) => activity(pkg({}).github, { day: '2026-02-08', points }).starChange7;
  assert.equal(
    change([
      ['2026-01-31', 9, null],
      ['2026-02-07', 13, null],
    ]),
    4,
  );
  assert.equal(
    change([
      ['2026-01-31', 9, null],
      ['2026-02-07', 8, null],
    ]),
    -1,
  );
  assert.equal(
    change([
      ['2026-01-31', 9, null],
      ['2026-02-08', 13, null],
    ]),
    undefined,
  );
});

test('a partial same-day release scan preserves the measured increment and the next baseline', () => {
  const first = observe(pkg({ a: 10 }), '2025-01-01');
  const morning = observe(pkg({ a: 15 }), '2025-01-02', first);
  const partial = observe(pkg(null, 12), '2025-01-02', morning);
  assert.deepEqual(partial.points.at(-1), ['2025-01-02', 12, 5, null]);
  assert.equal(activity(pkg(null).github, partial).downloads, null);
  assert.equal(observe(pkg({ a: 19 }), '2025-01-03', partial).points.at(-1)?.[2], 4);
});

test('pick stable and preview releases by publication time independently of the GitHub Latest designation', () => {
  const release = (tag: string, time: string, prerelease = false) => ({
    tag,
    prerelease,
    date: '2026-12-21',
    publishedAt: '2026-12-21T' + time + ':00Z',
    url: 'https://github.com/x/a/releases/tag/' + tag,
    files: {},
  });
  const releases = [release('v0.15.0', '00:01'), release('v0.20.0-beta', '14:00', true), release('v0.19.0', '12:00')];
  const repo = { ...repository, count: 3, releases };
  const item = prepare({
    name: 'lib',
    release: { tagName: releases[0].tag, url: releases[0].url },
    activity: activity(repo, observe({ name: 'project', github: repo, stars: 9 }, '2026-12-22')),
  });
  assert.equal(item.release, 'v0.15.0');
  assert.equal(item.stable, 'v0.19.0');
  assert.equal(item.stableUrl, releases[2].url);
  assert.equal(item.prerelease, 'v0.20.0-beta');
});

test('partial release pages keep old tags, replace matching events and expose only known per-tag counters', () => {
  const prior = {
    releases: [
      { tag: 'older', date: '2026-01-01' },
      { tag: 'v1', date: '2026-02-01', url: 'https://example.org/stale', prerelease: true },
    ],
  };
  const github: GitHubRepository = {
    ...repository,
    id: 42,
    count: 4,
    cursor: 'more',
    releases: [
      { tag: 'v2', date: '2026-04-01', files: null },
      { tag: 'v0', date: '2026-01-02', files: { a: 0 } },
      { tag: 'v1', date: '2026-02-01', url: 'https://example.org/current', prerelease: false, files: { a: 2, b: 3 } },
    ],
  };
  const snapshot = observe({ name: 'project', github, stars: 0 }, '2026-05-01', prior);
  const data = activity(github, snapshot);
  assert.deepEqual(
    data.releases.map((r) => [r.tag, r.downloads]),
    [
      ['v2', undefined],
      ['v1', 5],
      ['v0', 0],
      ['older', undefined],
    ],
  );
  assert.equal(data.releases[1].url, 'https://example.org/current');
  assert.equal(data.releases[1].prerelease, false);
  assert.equal(data.downloads, null);
  assert.equal(snapshot.releases?.[1].downloads, undefined);
});

test('star archive retains missing repositories and earlier yearly counts through project renames', async (t) => {
  const saved = { through: 2024, years: { 1: { 2024: 8 }, 2: { 2023: 1 } } };
  t.mock.method(globalThis, 'fetch', async () => new Response('["team/new",202407,1]\n["team/new",202501,7]'));
  const archive = await starEvents([{ id: 1, name: 'team/new', created: '2020-01-01' }], 2025, saved);
  assert.deepEqual(archive, { through: 2025, years: { 1: { 2024: 8, 2025: 7 }, 2: { 2023: 1 } }, stale: ['2'] });
});

test('a repository absent at year rollover gets its missing stars when it returns', async (t) => {
  const saved = { through: 2024, years: { 2: { 2023: 1 } } };
  const repos = [{ id: 2, name: 'team/back', created: '2020-01-01' }];
  const calls = t.mock.method(globalThis, 'fetch', async () => new Response('["team/back",202501,7]'));
  const missing = await starEvents([], 2025, saved);
  const next = await starEvents(repos, 2025, missing);
  assert.deepEqual(next, { through: 2025, years: { 2: { 2023: 1, 2025: 7 } } });
  assert.deepEqual(await starEvents(repos, 2025, next), next);
  assert.equal(calls.mock.callCount(), 1);
});

test('multiple packages in the same repository keep known tags and use one complete scan for totals', () => {
  const partial = { ...pkg({ a: 3 }), name: 'first' };
  const complete = { ...pkg({ a: 4 }), name: 'second' };
  const scan = {
    ...partial.github,
    cursor: 'next',
    count: 2,
    releases: [...partial.github.releases, { tag: 'old', date: '2024-12-01', files: null }],
  };
  const { history, observed, repos } = updateHistory([{ ...partial, github: scan }, complete], '2026-01-03');
  assert.equal(observed, 1);
  assert.equal(repos.length, 1);
  const data = activity(repos[0].github, history[1]);
  assert.equal(data.downloads, 4);
  assert.deepEqual(
    data.releases.map((r) => [r.tag, r.downloads]),
    [
      ['v1', 4],
      ['old', undefined],
    ],
  );
  assert.equal(complete.github.releases.length, 1);
});

test('never infer a complete release scan from duplicated pages or missing asset counters', () => {
  const data = pkg({ a: 2 });
  const github = { ...data.github, count: 2, releases: [...data.github.releases, ...data.github.releases] };
  assert.equal(activity(github, observe({ ...data, github }, '2026-01-03')).downloads, null);
  const missing = pkg({ a: -1 });
  const result = activity(missing.github, observe(missing, '2026-01-03'));
  assert.equal(result.downloads, null);
  assert.equal(result.releases[0].downloads, undefined);
});

test('complementary partial scans preserve known per-tag counts without inventing a total', async () => {
  const first = pkg({ a: 2 });
  const second = pkg({ b: 0 });
  second.github.releases[0].tag = 'v2';
  first.github.count = second.github.count = 2;
  const { activities, stats } = await statistics([first, second], '2026-01-03');
  assert.equal(stats.observed, 1);
  assert.equal(activities.get(1)?.downloads, null);
  assert.deepEqual(
    activities.get(1)?.releases.map((r) => [r.tag, r.downloads]),
    [
      ['v1', 2],
      ['v2', 0],
    ],
  );
});

test('a complete scan cannot establish totals when a second scan contains another measured tag', async () => {
  const first = pkg({ a: 2 });
  first.github.releases[0].tag = 'v2';
  const second = pkg({ b: 3 });
  const partial = { ...second, github: { ...second.github, count: 2, cursor: 'next' } };
  for (const packages of [
    [first, partial],
    [partial, first],
  ]) {
    const { activities, stats } = await statistics(packages, '2026-01-03');
    const data = activities.get(1);
    assert.deepEqual(data?.releases.map((r) => [r.tag, r.downloads]).sort(), [
      ['v1', 3],
      ['v2', 2],
    ]);
    assert.equal(data?.downloads, null);
    assert.equal(stats.history[1].files, null);
    assert.equal(stats.history[1].points.at(-1)?.[2], null);
  }
});

test('interruption of the optional star archive propagates without fallback', async (t) => {
  const abort = new AbortController();
  t.mock.method(globalThis, 'fetch', async (_url: string, options: { signal: AbortSignal }) => {
    abort.abort(new Error('cancelled'));
    options.signal.throwIfAborted();
  });
  await assert.rejects(starEvents([repository], 2025, undefined, abort.signal), /cancelled/);
});
