import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Effect } from 'effect';
import { httpLive } from '../scripts/files.ts';
import { parsePackages } from '../scripts/packages.ts';
import { prepareCatalog } from '../scripts/prepare.ts';
import { decodeSources, enrichRaw, sourceCache, type SourcePackage } from '../scripts/sources.ts';
import {
  type Point,
  type Stats,
  decodeStats,
  consumers,
  readHistory,
  retain,
  updatePackageHistory,
  validateHistory,
} from '../scripts/history.ts';
import { collectDetails, summarize } from '../scripts/maintenance.ts';
import { updateHistory } from '../scripts/statistics.ts';
import { delta, dependencyChanges } from '../scripts/insights-data.ts';

test('only explicit initialization or a readable previous snapshot can start a publication', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'nim-history-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, 'stats.json');
  const load = (value: unknown) => {
    writeFileSync(file, JSON.stringify(value));
    return readHistory(file);
  };
  assert.throws(() => readHistory(file), /ENOENT/);
  assert.equal(load({ initialize: 'bootstrap' }), undefined);
  assert.equal(load({ initialize: 'reset' }), undefined);
  const legacy = { history: { 1: { points: [['2026-01-01', 1, null]] } } };
  assert.deepEqual(load(legacy), legacy);
  for (const bad of [
    {},
    { history: {} },
    { history: { 1: {} } },
    { ...legacy, observed: 2 },
    { ...legacy, schema: 2 },
    { ...legacy, schema: 3 },
    { initialize: 'reset', history: {} },
  ]) {
    assert.throws(() => load(bad), assert.AssertionError);
  }
});

test('monthly gauges close at the last observation and downloads require complete months', () => {
  const leap: Point[] = Array.from({ length: 29 }, (_, i) => [
    `2024-02-${String(i + 1).padStart(2, '0')}`,
    i,
    2,
    i + 1,
  ]);
  const points: Point[] = [['2024-01-31', 7, 9], ...leap, ['2024-03-01', 29, null, 30]];
  assert.deepEqual(retain({ points }, '2026-03-10'), {
    points: points.slice(-1),
    monthly: [
      ['2024-01-31', 7, null, null],
      ['2024-02-29', 28, 58, 29],
    ],
  });
});

test('release events survive truncated refreshes, with daily forks and weekly counts', () => {
  const github = {
    id: 1,
    name: 'org/pkg',
    created: '2026-01-01',
    count: 1,
    issues: 2,
    pulls: 3,
    releases: [{ tag: 'v1', date: '2026-01-01', files: {} }],
  };
  const p = { name: 'pkg', github, stars: 4, forks: 3 };
  const first = updateHistory([p], '2026-01-05');
  first.history[1].development = [['2026-01-05', 8, 4]];
  github.releases = [];
  github.pulls = 5;
  const second = updateHistory([p], '2026-01-10', first.history);
  const third = updateHistory([p], '2026-01-12', second.history);
  assert.deepEqual(third.history[1].points.at(-1), ['2026-01-12', 4, null, 3]);
  assert.deepEqual(third.history[1].weekly, [
    ['2026-01-05', 2, 3],
    ['2026-01-12', 2, 5],
  ]);
  assert.equal(third.history[1].releases?.[0].tag, 'v1');
  assert.deepEqual(third.history[1].development, first.history[1].development);
});

test('adoption excludes self and archives and deduplicates active repositories and owners independently', () => {
  const records: [number, string][] = [
    [11, 'self'],
    [11, 'Self'],
    [12, 'SELF'],
    [13, 'a'],
    [13, 'a'],
    [14, 'A'],
    [15, 'b'],
    [0, 'c'],
  ];
  const packages = parsePackages(
    records.map(([repoId, owner], id) => ({
      name: 'lib' + id,
      owner,
      activity: { repoId },
      updated: '2026-01-20',
      archived: id === 6,
    })),
  );
  const pkg = packages[0];
  pkg.dependents = packages.slice(1).map((p) => ({ id: p.id, text: p.name }));
  const byId = new Map(packages.map((p) => [p.id, p]));
  const read = () => consumers(pkg, byId, '2026-01-01', '2026-01-31');
  assert.deepEqual(read(), { active: 3, unknown: 1, external: 2, owners: 1 });
  pkg.owner = '';
  assert.equal(read().external, null);
});

test('versioned graph tracks changes and monthly snapshots without treating a missing manifest as a deletion', () => {
  const [pkg] = parsePackages([
    {
      name: '__proto__',
      hasManifest: true,
      owner: 'A',
      activity: { repoId: 7 },
      nimony: true,
      nimMin: '2.0',
      tags: ['web'],
      requires: ['nim >= 2.0', 'jsony'],
    },
    { name: 'jsony' },
  ]);
  const details = summarize(repo(), '2026-01-05');
  assert(details.development);
  Object.assign(details.development, { commits365: 5, contributors: 3, days: [['2026-01-05', 5]] });
  let stats: Stats = { observed: 1, history: { 7: { day: '2026-01-05', points: [['2026-01-05', 0, null]], details } } };
  const record = (day: string) => {
    const next = updatePackageHistory({ packages: [pkg], byId: new Map(), stats, day });
    validateHistory(stats, next.stats, day);
    stats = next.stats;
  };
  record('2026-01-05');
  record('2026-01-05');
  record('2026-01-06');
  pkg.dependencies = [];
  pkg.declaredDirect = pkg.resolvedDirect = 0;
  pkg.hasManifest = false;
  record('2026-01-07');
  pkg.hasManifest = true;
  record('2026-01-08');
  record('2026-02-01');
  assert.equal(stats.registry?.length, 5);
  assert.equal(stats.method, 4);
  assert(!('activeDependents' in pkg));
  assert.equal(stats.compilers?.length, 2);
  assert.equal(stats.categories?.length, 2);
  assert.deepEqual(stats.history[7].development, [['2026-01-05', 5, 3]]);
  const row = stats.packages?.[pkg.id];
  assert(row);
  assert.equal(row.nimonySince, '2026-01-05');
  assert.equal(row.weekly?.length, 2);
  assert.deepEqual(row.graph, [
    ['2026-01-05', ['jsony'], stats.method],
    ['2026-01-08', [], stats.method],
    ['2026-02-01', [], stats.method],
  ]);
});

test('a failed raw lookup across Monday leaves adoption open for the first successful read', async (t) => {
  const app = { name: 'app', url: 'https://codeberg.org/owner/app', method: 'git' };
  let manifest: Response;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) =>
    url.endsWith('.nimble') ? manifest : new Response(null, { status: 404 }),
  );
  const observe = async (day: string, response: Response, previous?: Stats, cache = sourceCache([])) => {
    manifest = response;
    const rows = decodeSources([{ name: 'lib' }, app]);
    await Effect.runPromise(Effect.provide(enrichRaw(rows, cache), httpLive));
    return Effect.runPromise(prepareCatalog(decodeSources(rows), day + 'T00:00:00Z', previous, false));
  };
  const sunday = await observe('2026-12-27', new Response('requires "lib"'));
  const monday = await observe('2026-12-28', new Response(null, { status: 503 }), sunday.stats);
  assert.deepEqual(monday.stats.packages?.lib.weekly, sunday.stats.packages?.lib.weekly);
  assert.deepEqual(monday.stats.packages?.app.graph, sunday.stats.packages?.app.graph);
  assert.equal(monday.stats.packages?.app.weekly?.at(-1)?.[0], '2026-12-28');
  const recovered = await observe('2026-12-29', new Response(''), monday.stats);
  assert.deepEqual(recovered.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 0]);
  assert.deepEqual(recovered.stats.packages?.app.graph?.at(-1)?.slice(0, 2), ['2026-12-29', []]);
  const repeated = await observe('2026-12-29', new Response(''), recovered.stats);
  assert.deepEqual(repeated.stats.packages, recovered.stats.packages);
  const absent = await observe('2026-12-28', new Response(null, { status: 404 }), sunday.stats);
  assert.equal(absent.packages[0].hasManifest, false);
  assert.deepEqual(absent.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
  const old = sourceCache([
    { ...app, manifest: { name: 'app.nimble', text: 'requires "lib"', observedAt: '2026-12-27T00:00:00Z' } },
  ]);
  const stale = await observe('2026-12-28', new Response(null, { status: 503 }), absent.stats, old);
  assert.equal(stale.packages[0].cachedManifestAt, '2026-12-27T00:00:00Z');
  const confirmed = await observe('2026-12-29', new Response(null, { status: 404 }), stale.stats);
  assert.deepEqual(confirmed.stats.packages?.lib.weekly, absent.stats.packages?.lib.weekly);
});

const topic = (name: string) => ({
  name,
  method: 'git',
  url: 'https://github.com/team/' + name,
  nimony: true,
  unlisted: true,
});

async function observeHistory(date: number, sources: SourcePackage[], previous?: Stats) {
  const day = '2026-12-' + date;
  const { stats } = await Effect.runPromise(prepareCatalog(sources, day + 'T00:00:00Z', previous, false));
  return decodeStats(JSON.parse(JSON.stringify(stats)), day);
}

test('a cached manifest can identify a new library before the first resolved graph', async () => {
  const lib = { name: 'lib' };
  const app = { name: 'app', manifest: { name: 'app.nimble', text: 'requires "lib"' } };
  const before = await observeHistory(26, [app]);
  const sunday = await observeHistory(27, [lib, { ...app, manifestLookupFailed: true }], before);
  const monday = await observeHistory(28, [lib, { name: 'app', manifestLookupFailed: true }], sunday);
  assert.deepEqual(monday.packages?.app.graph, before.packages?.app.graph);
  assert.deepEqual(monday.packages?.lib.weekly, [['2026-12-27', 1, 0, null, 4]]);
  const recovered = await observeHistory(29, [lib, app], monday);
  assert.deepEqual(recovered.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
  assert.equal(recovered.hiddenDependencies, undefined);
  const removed = await observeHistory(29, [lib, { name: 'app' }], monday);
  assert.deepEqual(removed.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 0]);
  assert.equal(removed.hiddenDependencies, undefined);
});

test('a new consumer can identify an unavailable library before its first resolved graph', async () => {
  const id = 'nimony~team~lib';
  const lib = { ...topic('lib'), manifest: { name: 'lib.nimble', text: '' } };
  const app = { ...topic('app'), manifest: { name: 'app.nimble', text: 'requires "gh:team/lib"' } };
  const sunday = await observeHistory(27, [lib]);
  const monday = await observeHistory(28, [app, { ...topic('lib'), manifestLookupFailed: true }], sunday);
  const tuesday = await observeHistory(29, [lib, { ...topic('app'), manifestLookupFailed: true }], monday);
  assert.deepEqual(tuesday.packages?.[id].weekly, sunday.packages?.[id].weekly);
  const recovered = await observeHistory(30, [lib, app], tuesday);
  assert.deepEqual(recovered.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-30', 1]);
  assert.equal(recovered.hiddenDependencies, undefined);
});

test('a failed read during registration or a rename can hide an existing consumer', async () => {
  const lib = { name: 'lib' };
  const listed = { name: 'app', url: topic('app').url };
  const mixed = { ...topic('App'), url: 'https://github.com/Team/App' };
  const renamed = { ...listed, name: 'newApp' };
  const manifest = { name: 'app.nimble', text: 'requires "lib"' };
  for (const [before, after] of [
    [topic('app'), listed],
    [mixed, listed],
    [mixed, topic('app')],
    [listed, topic('app')],
    [listed, mixed],
    [listed, renamed],
  ]) {
    const registry = after === renamed ? [lib, { name: 'app', alias: renamed.name }] : [lib];
    const earlier = await observeHistory(20, [...registry, { ...after, manifest: { ...manifest, text: '' } }]);
    const sunday = await observeHistory(27, [lib, { ...before, manifest }], earlier);
    const failed = [...registry, { ...after, manifestLookupFailed: true }];
    const monday = await observeHistory(28, failed, sunday);
    const repeated = await observeHistory(29, failed, monday);
    assert.deepEqual(repeated.packages?.lib.weekly, sunday.packages?.lib.weekly);
    assert.deepEqual(repeated.packages?.['nimony~Team~App']?.graph, sunday.packages?.['nimony~Team~App']?.graph);
    const recovered = await observeHistory(30, [...registry, { ...after, manifest }], repeated);
    assert.deepEqual(recovered.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-30', 1]);
    assert.equal(recovered.hiddenDependencies, undefined);
  }
  const sunday = await observeHistory(27, [lib, { ...listed, manifest }]);
  const separate = { ...topic('app'), url: 'https://github.com/other/app', manifestLookupFailed: true };
  const monday = await observeHistory(28, [lib, listed, separate], sunday);
  assert.deepEqual(monday.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
});

test('a failed consumer read defers adoption when the library or both IDs change', async () => {
  const project = { ...topic('lib'), manifest: { name: 'lib.nimble', text: '' } };
  const listed = { name: 'lib', url: project.url };
  const renamed = { ...listed, name: 'newLib' };
  const app = { name: 'app', url: topic('app').url };
  const manifest = { name: 'app.nimble', text: 'requires "gh:team/lib"' };
  for (const [id, before, after, consumer] of [
    ['nimony~team~lib', { ...project, url: 'https://github.com/Team/lib' }, project, app],
    ['nimony~team~lib', listed, project, app],
    ['lib', project, listed, topic('app')],
    ['newLib', listed, renamed, app],
  ] as const) {
    const registry = after === renamed ? [after, { name: 'lib', alias: renamed.name }] : [after];
    const earlier = await observeHistory(20, [...registry, { name: 'seed', manifest }]);
    const sunday = await observeHistory(27, [before, { ...consumer, manifest }], earlier);
    const monday = await observeHistory(28, [...registry, { ...app, manifestLookupFailed: true }], sunday);
    assert.deepEqual(monday.packages?.[id].weekly, earlier.packages?.[id].weekly);
    const recovered = await observeHistory(29, [...registry, { ...app, manifest }], monday);
    assert.deepEqual(recovered.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
    const absent = await observeHistory(28, [...registry, app], sunday);
    assert.deepEqual(absent.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
  }
});

test('only absent registrations can explain an unreadable GitHub namesake', async () => {
  const libraries = [{ name: 'lib' }, { name: 'other' }];
  const sunday = await observeHistory(27, [
    ...libraries,
    { name: 'app', manifest: { name: 'app.nimble', text: 'requires "lib"' } },
    { name: 'APP', manifest: { name: 'APP.nimble', text: 'requires "other"' } },
  ]);
  const failed = { ...topic('App'), manifestLookupFailed: true };
  const ambiguous = await observeHistory(28, [...libraries, failed], sunday);
  assert.deepEqual(ambiguous.packages, sunday.packages);
  const active = await observeHistory(28, [...libraries, failed, { name: 'APP' }], sunday);
  const alias = [
    { name: 'app', alias: 'renamed' },
    { name: 'renamed', manifestLookupFailed: true },
  ];
  const renamed = await observeHistory(28, [...libraries, ...alias], sunday);
  for (const result of [active, renamed]) {
    assert.deepEqual(result.packages?.lib.weekly, sunday.packages?.lib.weekly);
    assert.deepEqual(result.packages?.other.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
  }
});

test('a manifest alone can select a Nimony sibling over a registry alias', async () => {
  const lib = { name: 'Lib', url: 'https://github.com/team/lib-classic' };
  const project = { ...lib, manifest: { name: 'Lib.nimble', text: 'compiler = "nimony"' } };
  const app = {
    name: 'app',
    url: topic('app').url,
    manifest: { name: 'app.nimble', text: 'compiler = "nimony"\nrequires "lib"' },
  };
  const registry = [{ name: 'lib', alias: 'other' }, { name: 'other' }];
  const sunday = await observeHistory(27, [...registry, project, app]);
  assert.deepEqual(sunday.packages?.app.graph?.at(-1)?.[1], ['Lib']);
  for (const failure of [{ manifestLookupFailed: true }, { manifest: { name: 'Lib.nimble' } }]) {
    const monday = await observeHistory(28, [...registry, { ...lib, ...failure }, app], sunday);
    assert.deepEqual(monday.packages?.app.graph?.at(-1)?.[1], ['other']);
    for (const id of ['Lib', 'other']) assert.deepEqual(monday.packages?.[id].weekly, sunday.packages?.[id].weekly);
  }
  const cached = { ...app, manifestLookupFailed: true, manifest: { ...app.manifest, text: 'requires "lib"' } };
  const before = await observeHistory(27, [...registry, project]);
  const outage = await observeHistory(28, [...registry, project, cached], before);
  const fresh = await observeHistory(29, [...registry, project, app], outage);
  assert.deepEqual(fresh.packages?.Lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
  const tagged = await observeHistory(28, [...registry, project, { ...cached, nimony: true }], before);
  assert.deepEqual(tagged.packages?.other.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
  const absent = await observeHistory(28, [...registry, lib, app], sunday);
  assert.deepEqual(absent.packages?.Lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
  const untagged = await observeHistory(28, [...registry, { ...lib, manifest: { name: 'Lib.nimk' } }, app], sunday);
  assert.deepEqual(untagged.packages?.Lib.weekly, absent.packages?.Lib.weekly);
});

test('losing a namesake can make an ambiguous Nimony sibling appear unique', async () => {
  const lib = { name: 'Lib', url: 'https://github.com/team/lib-classic', nimony: true };
  const twin = topic('lib');
  const app = { ...topic('app'), manifest: { name: 'app.nimble', text: 'requires "Lib"' } };
  const read = (pkg: SourcePackage, failed = false) =>
    failed ? { ...pkg, manifestLookupFailed: true } : { ...pkg, manifest: { name: pkg.name + '.nimble', text: '' } };
  const sunday = await observeHistory(27, [read(lib), read(twin), app]);
  const local = 'nimony~team~lib';
  for (const both of [false, true]) {
    const monday = await observeHistory(28, [read(lib, true), read(twin, both), app], sunday);
    assert.deepEqual(monday.packages?.['nimony~team~app'].graph?.at(-1)?.[1], [both ? 'Lib' : local]);
    for (const id of ['Lib', local]) assert.deepEqual(monday.packages?.[id].weekly, sunday.packages?.[id].weekly);
  }
  const unchanged = await observeHistory(28, [read(lib), read(twin, true), app], sunday);
  assert.deepEqual(unchanged.packages?.Lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 1]);
});

test('a compiler alias or direct URL can hide a Nimony sibling during an outage', async () => {
  const id = 'nimony~team~compiler';
  const registry = [{ name: 'nim' }, { name: 'compiler', alias: 'nim' }, { name: 'other' }];
  const compiler = { ...topic('compiler'), manifest: { name: 'compiler.nimble', text: '' } };
  const failed = { ...topic('compiler'), manifestLookupFailed: true };
  const app = (text: string) => ({ ...topic('app'), manifest: { name: 'app.nimble', text } });
  const missingApp = { ...topic('app'), manifestLookupFailed: true };
  const observe = (day: number, lib: SourcePackage, project: SourcePackage, previous?: Stats) =>
    Effect.runPromise(prepareCatalog([...registry, lib, project], `2026-12-${day}T00:00:00Z`, previous, false));
  for (const name of ['compiler', 'gh:team/compiler', compiler.url]) {
    const consumer = app(`requires "${name}"`);
    const sunday = await observe(27, compiler, consumer);
    const evening = await observe(27, failed, consumer, sunday.stats);
    const monday = await observe(28, compiler, missingApp, evening.stats);
    assert.deepEqual(monday.stats.packages?.[id].weekly, sunday.stats.packages?.[id].weekly);
    const recovered = await observe(29, compiler, consumer, monday.stats);
    assert.deepEqual(recovered.stats.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
    const removed = await observe(28, failed, app('requires "nim >= 2", "other"'), evening.stats);
    assert.equal(removed.stats.hiddenDependencies, undefined);
  }
  const consumer = app('requires "compiler"');
  const sunday = await observe(27, compiler, consumer);
  const stale = { ...failed, manifest: { name: 'compiler.nimk', text: '' } };
  const monday = await observe(28, stale, consumer, sunday.stats);
  const current = monday.packages.find((p) => p.name === 'app');
  assert.equal(current?.dependencies[0].id, 'nim');
  assert.equal(current?.dependencies[0].kind, 'compiler');
  assert.equal(current?.declaredDirect, 0);
  assert.deepEqual(monday.stats.packages?.['nimony~team~app'].graph?.at(-1)?.[1], []);
  assert.deepEqual(monday.stats.packages?.[id].weekly, sunday.stats.packages?.[id].weekly);
});

test('a failed Nimony sibling lookup defers weekly adoption with or without a cached manifest', async (t) => {
  const siblings = [topic('lib'), topic('helper')];
  let response: 'nimble' | 'nimk' | 503 | 404;
  let appStatus: number;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    if (url.endsWith('app.nimble')) return new Response('requires "lib", "helper", "other"', { status: appStatus });
    if (url.endsWith('app.nimk')) return new Response(null, { status: 404 });
    if (typeof response === 'number') return new Response(null, { status: response });
    if (url.endsWith('.' + response)) return new Response('version = "1"');
    return new Response(null, { status: 404 });
  });
  const local = ['nimony~team~helper', 'nimony~team~lib', 'other'];
  const fallback = ['lib', 'other'];
  for (const cached of [undefined, 'nimk', 'nimble']) {
    const fresh = cached === 'nimble' ? 'nimk' : 'nimble';
    const cache = sourceCache(
      (cached ? siblings : []).map((p) => ({
        ...p,
        manifest: { name: p.name + '.' + cached, text: '', observedAt: '2026-12-20T00:00:00Z' },
      })),
    );
    const observe = async (day: string, result: typeof response, previous?: Stats, status = 200) => {
      response = result;
      appStatus = status;
      const rows = decodeSources([{ name: 'lib' }, { name: 'other' }, ...siblings, topic('app')]);
      await Effect.runPromise(Effect.provide(enrichRaw(rows, cache), httpLive));
      const time = day === previous?.coverage?.day ? 'T20:00:00Z' : 'T00:00:00Z';
      const { stats } = await Effect.runPromise(prepareCatalog(rows, day + time, previous, false));
      return decodeStats(JSON.parse(JSON.stringify(stats)), day);
    };
    const sunday = await observe('2026-12-27', fresh);
    const evening = await observe('2026-12-27', 503, sunday);
    const switched = await observe('2026-12-28', fresh, evening, 503);
    const monday = await observe('2026-12-28', 503, sunday);
    const repeated = await observe('2026-12-29', 503, monday);
    const recovered = await observe('2026-12-30', fresh, repeated);
    const alternating = await observe('2026-12-29', fresh, monday, 503);
    const resumed = await observe('2026-12-30', fresh, alternating);
    const removed = await observe('2026-12-29', fresh, monday, 404);
    const app = 'nimony~team~app';
    const expected = fresh === 'nimble' ? local : fallback;
    assert.deepEqual(sunday.packages?.[app].graph?.at(-1)?.[1], expected);
    assert.deepEqual(evening.packages?.[app].graph, [['2026-12-27', cached === 'nimble' ? local : fallback, 4]]);
    assert.deepEqual(switched.hiddenDependencies, { [app]: expected.filter((id) => id !== 'other') });
    for (const result of [sunday, resumed, recovered, removed]) assert.equal(result.hiddenDependencies, undefined);
    assert.deepEqual(monday.packages?.[app].graph?.at(-1)?.[1], cached === 'nimble' ? local : fallback);
    assert.deepEqual(alternating.packages?.[app].graph, monday.packages?.[app].graph);
    assert.equal(monday.coverage?.manifests, 1);
    for (const id of ['lib', 'nimony~team~lib', 'nimony~team~helper']) {
      for (const outage of [switched, monday, repeated, alternating])
        assert.deepEqual(outage.packages?.[id].weekly, sunday.packages?.[id].weekly);
      const count = expected.includes(id) ? 1 : 0;
      for (const result of [recovered, resumed])
        assert.deepEqual(result.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-30', count]);
      assert.deepEqual(removed.packages?.[id].weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 0]);
    }
    assert.deepEqual(monday.packages?.other.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 1]);
    const absent = await observe('2026-12-28', 404, sunday);
    assert.deepEqual(absent.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 1]);
  }
});

const connection = <T = never>(
  ...nodes: T[]
): { nodes: T[]; pageInfo: { hasNextPage: boolean; endCursor?: string } } => ({
  nodes,
  pageInfo: { hasNextPage: false },
});
const day = '2026-01-31';
const commit = (date: string, id: string) => ({ committedDate: date + 'T12:00:00Z', author: { user: { id } } });
const thread = {
  createdAt: '2026-01-15T00:00:00Z',
  author: { login: 'opener' },
  comments: connection(
    { createdAt: '2026-01-15T01:00:00Z', author: { login: 'opener' } },
    { createdAt: '2026-01-15T03:00:00Z', author: { login: 'peer' } },
  ),
};
function repo() {
  const count = { totalCount: 2 };
  return {
    visibility: 'PUBLIC',
    databaseId: 7,
    oldest: connection(thread),
    issues: connection(thread),
    closed: connection({ ...thread, closedAt: '2026-01-16T00:00:00Z', updatedAt: '2026-01-16T00:00:00Z' }),
    merged: connection(),
    pullRequests: connection(thread, { ...thread, comments: connection() }),
    defaultBranchRef: {
      target: {
        oid: 'head',
        month: count,
        quarter: count,
        year: count,
        history: connection(commit(day, 'A'), commit(day, 'B'), commit('2025-01-01', 'B')),
      },
    },
  };
}

test('count replies by other people and distinct contributors without retaining actor identifiers', () => {
  const item = repo();
  const result = summarize(item, day);
  assert.deepEqual(result.maintenance, {
    sampled: false,
    opened: 1,
    closed: 1,
    firstReplyHours: 3,
    closeHours: 24,
    mergeHours: null,
    replyRate: 0.5,
    oldestOpenDays: 16,
  });
  assert.deepEqual(result.development, {
    commits30: 2,
    commits90: 2,
    commits365: 2,
    sinceRelease: null,
    days: [[day, 2]],
    contributors: 2,
    newContributors: 1,
  });
  assert(!JSON.stringify(result).includes('peer'));
  item.pullRequests.nodes[1].comments.pageInfo.hasNextPage = true;
  item.defaultBranchRef.target.history.nodes = [];
  assert.equal(summarize(item, day).maintenance.replyRate, null);
  assert.equal(summarize(item, day).development?.contributors, null);
});

test('pin commit pages to a public repository and keep the last successful aggregate on outage', async (t) => {
  const pkg = {
    name: 'lib',
    stars: 1,
    source: { repo: 'team/lib' },
    github: {
      id: 7,
      name: 'team/lib',
      created: day,
      count: 0,
      issues: 0,
      pulls: 0,
      commit: 'head',
      releases: [{ tag: 'v1', date: '2026-01-15', publishedAt: '2026-01-15T12:00:00Z', files: {} }],
    },
  };
  const history: Stats['history'] = { 7: { day, points: [] } };
  const data = repo();
  const more = repo();
  more.defaultBranchRef.target.history.nodes = data.defaultBranchRef.target.history.nodes.splice(1);
  data.defaultBranchRef.target.history.pageInfo = { hasNextPage: true, endCursor: 'cursor' };
  const calls: string[][] = [];
  await collectDetails([pkg, pkg], history, day, async (fields) => {
    calls.push(fields);
    return { p0: calls.length === 1 ? data : more, rateLimit: { remaining: 500 } };
  });
  assert.equal(calls.length, 2);
  assert.equal(calls[0].length, 2);
  assert.match(calls[1][0], /after:"cursor"/);
  for (const [i, count] of [5, 1].entries()) {
    const windows = calls[i][0].match(/history\([^)]*\)/g);
    assert.equal(windows?.length, count);
    for (const window of windows ?? []) assert.match(window, /since:"[^"]+",until:"2026-01-31T23:59:59\.999Z"/);
  }
  const saved = history[7].details;
  assert.equal(saved?.development?.contributors, 2);
  t.mock.method(console, 'warn', () => {});
  for (const lookup of [
    async () => {
      throw Error('quota');
    },
    async () => ({ p0: { ...repo(), visibility: 'PRIVATE' }, rateLimit: { remaining: 50 } }),
  ]) {
    await collectDetails([pkg], history, '2026-02-01', lookup);
    assert.equal(history[7].details, saved);
  }
});

test('out-of-window commits on any page leave prior maintenance details intact', async () => {
  const pkg = {
    name: 'lib',
    stars: 1,
    source: { repo: 'team/lib' },
    github: { id: 7, name: 'team/lib', created: day, count: 0, issues: 0, pulls: 0, releases: [], commit: 'head' },
  };
  const last = summarize(repo(), '2026-01-30');
  for (const date of ['2026-02-01', '2024-01-01', 'invalid']) {
    for (const page of [1, 2]) {
      const history = { 7: { day, points: [], details: last } };
      const first = repo(),
        bad = repo();
      first.defaultBranchRef.target.history.pageInfo = { hasNextPage: true, endCursor: 'more' };
      bad.defaultBranchRef.target.history.nodes[0] = commit(date, 'A');
      let calls = 0;
      await collectDetails([pkg], history, day, async () => ({
        p0: ++calls === page ? bad : first,
        rateLimit: { remaining: 500 },
      }));
      assert.equal(calls, page);
      assert.equal(history[7].details, last);
    }
  }
});

test('quota interruption during pagination leaves the previous complete day intact and retryable', async () => {
  const pkg = {
    name: 'lib',
    stars: 1,
    source: { repo: 'team/lib' },
    github: { id: 7, name: 'team/lib', created: day, count: 0, issues: 0, pulls: 0, releases: [], commit: 'head' },
  };
  const last = summarize(repo(), '2026-01-30');
  const history = { 7: { day, points: [], details: last } };
  const first = repo();
  first.defaultBranchRef.target.history = { nodes: [], pageInfo: { hasNextPage: true, endCursor: 'more' } };
  await collectDetails([pkg], history, day, async () => ({ p0: first, rateLimit: { remaining: 149 } }));
  assert.equal(history[7].details, last);
  await collectDetails([pkg], history, day, async () => ({ p0: repo(), rateLimit: { remaining: 500 } }));
  assert.equal(history[7].details.asOf, day);
  assert.equal(history[7].details.development?.contributors, 2);
});

test('validateHistory allows normal compaction and same-day repair but rejects erased historical measurements', () => {
  const day = '2026-03-10';
  const previous: Stats = {
    history: {
      1: {
        day,
        points: [
          ['2024-02-29', 5, 6, 3],
          ['2026-03-09', 14, null, 2],
          [day, 16, 5, 2],
        ],
        weekly: [['2026-03-02', 3, 1]],
        development: [['2026-03-02', 5, 1]],
        releases: [{ tag: 'old', date: '2021-01-01' }],
      },
    },
    packages: {
      lib: { weekly: [['2026-03-02', 5, 1, 0, 2]], graph: [['2026-03-02', ['a'], 2]], nimonySince: '2025-01-01' },
    },
    registry: [['2026-03-02', 5, 2]],
    compilers: [['2026-03-02', { '2.2': 1 }]],
    categories: [['2026-03-02', { web: 1 }]],
    archive: { through: 2025, years: { 1: { 2021: 5 } } },
    observed: 1,
    coverage: {
      day,
      packages: 1,
      repositories: 1,
      manifests: 1,
      readmes: 0,
      nimRequirements: 0,
      dependencies: 1,
      resolved: 1,
      maintenance: 0,
    },
  };
  const next = structuredClone(previous);
  Object.assign(next.history[1], retain(previous.history[1], day));
  next.history[1].points[1][1] = 18;
  next.packages?.lib.graph?.push([day, ['b'], 3]);
  validateHistory(previous, next, day);
  const changes: ((s: Stats) => void)[] = [
    (s) => {
      delete s.history[1];
    },
    (s) => {
      s.history[1].points.shift();
    },
    (s) => {
      s.history[1].points.pop();
    },
    (s) => {
      assert(s.history[1].monthly);
      s.history[1].monthly[0][1] = 4;
    },
    (s) => {
      delete s.history[1].weekly;
    },
    (s) => {
      delete s.history[1].development;
    },
    (s) => {
      s.history[1].releases = [];
    },
    (s) => {
      delete s.packages;
    },
    (s) => {
      delete s.packages?.lib.weekly;
    },
    (s) => {
      s.packages?.lib.graph?.shift();
    },
    (s) => {
      delete s.packages?.lib.nimonySince;
    },
    (s) => {
      delete s.registry;
    },
    (s) => {
      delete s.compilers;
    },
    (s) => {
      delete s.categories;
    },
    (s) => {
      delete s.archive;
    },
    (s) => {
      assert(s.archive);
      s.archive.years[1][2021] = 4;
    },
  ];
  for (const change of changes) {
    const broken = structuredClone(next);
    change(broken);
    assert.throws(() => validateHistory(previous, broken, day), assert.AssertionError, change.toString());
  }
  assert.throws(() => validateHistory(previous, next, '2026-03-09'), /newer than/);
});

test('a new extraction method starts a new observation, even in a week already sampled with method 2', () => {
  const packages = parsePackages([{ name: 'lib', hasManifest: true }]);
  const previous: Stats = {
    history: {},
    observed: 0,
    method: 2,
    packages: { lib: { weekly: [['2026-03-02', 3, 2, 1, 2]], graph: [['2026-03-02', ['old'], 2]] } },
  };
  const ctx = { day: '2026-03-03', packages, byId: new Map(packages.map((p) => [p.id, p])), stats: previous };
  const { stats } = updatePackageHistory(ctx);
  validateHistory(previous, stats, ctx.day);
  assert.deepEqual(stats.packages?.lib.weekly, [
    ['2026-03-02', 3, 2, 1, 2],
    ['2026-03-03', 0, 0, null, 4],
  ]);
  assert.deepEqual(stats.packages?.lib.graph, [
    ['2026-03-02', ['old'], 2],
    ['2026-03-03', [], 4],
  ]);
  assert.deepEqual(updatePackageHistory({ ...ctx, stats }).stats, stats);
});

test('newly readable requirements do not count as growth against the previous parser', () => {
  const packages = parsePackages([{ name: 'lib' }, { name: 'app', hasManifest: true, requires: ['lib'] }]);
  const previous: Stats = {
    history: {},
    observed: 0,
    method: 3,
    packages: {
      lib: { weekly: [['2026-03-01', 0, 0, null, 3]] },
      app: { weekly: [['2026-03-01', 0, 0, null, 3]], graph: [['2026-03-01', [], 3]] },
    },
  };
  const day = '2026-03-02';
  const { stats } = updatePackageHistory({
    day,
    packages,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: previous,
  });
  validateHistory(previous, stats, day);
  assert.deepEqual(stats.packages?.app.graph?.at(-1), [day, ['lib'], 4]);
  assert.equal(dependencyChanges(stats).size, 0);
  assert.equal(delta(stats.packages?.lib.weekly, day, day, 1, true), null);
});

test('reject invalid, future or truncated baselines and invalid initial outputs', () => {
  const day = '2026-03-02';
  const packages = parsePackages([{ name: 'lib', hasManifest: true }]);
  const { stats } = updatePackageHistory({
    day,
    packages,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: { observed: 1, history: { 1: { day, points: [[day, 1, null]], weekly: [[day, 3, null]], releases: [] } } },
  });
  validateHistory(undefined, stats, day);
  const changes: ((s: Stats) => void)[] = [
    (s) => {
      s.history[1].points = [];
    },
    (s) => {
      s.history[1].points.unshift(['2026-02-29', 1, null]);
    },
    (s) => {
      s.history[1].points.unshift(['2026-05-01', 1, null]);
    },
    (s) => {
      s.history[1].points.push([day, 1, null]);
    },
    (s) => {
      s.history[1].points[0][2] = -1;
    },
    (s) => {
      s.history[1].weekly?.push(['2026-03-03', 0, 0]);
    },
    (s) => {
      s.history[1].development = [['2026-03-04', 1, null]];
    },
    (s) => {
      s.history[1].releases = [{ date: '2026-03-03', tag: 'future' }];
    },
    (s) => {
      s.history[1].monthly = [['2026-03-03', 1, null]];
    },
    (s) => {
      delete s.packages?.lib.weekly;
    },
    (s) => {
      delete s.packages?.lib.graph;
    },
    (s) => {
      s.packages?.lib.graph?.push(['2026-03-03', ['bad'], 3]);
    },
    (s) => {
      s.archive = { through: 2026, years: {} };
    },
    (s) => {
      delete s.method;
    },
    (s) => {
      s.registry?.pop();
    },
    (s) => {
      s.observed = 2;
    },
  ];
  for (const change of changes) {
    const broken = structuredClone(stats);
    change(broken);
    assert.throws(() => validateHistory(undefined, broken, day), assert.AssertionError, change.toString());
    assert.throws(() => validateHistory(broken, stats, day), assert.AssertionError, change.toString());
  }
});

test('production cannot use missing, fixture or stale cached history', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'nim-deploy-'));
  const cwd = process.cwd();
  const env = process.env;
  process.env = { ...env, NIMDIR_DEPLOY: '1' };
  process.chdir(dir);
  t.after(() => {
    process.env = env;
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
  });
  delete process.env.NIMDIR_HISTORY;
  delete process.env.NIMDIR_SOURCE;
  delete process.env.NIMDIR_RESET_HISTORY;
  assert.throws(() => readHistory(), /restored/);
  writeFileSync('fixture.json', JSON.stringify({ initialize: 'bootstrap' }));
  process.env.NIMDIR_HISTORY = 'fixture.json';
  assert.throws(() => readHistory(), /restored/);
  process.env.NIMDIR_HISTORY = '.cache/stats.json';
  mkdirSync('.cache');
  writeFileSync('.cache/stats.json', JSON.stringify({ initialize: 'bootstrap' }));
  assert.throws(() => readHistory(), /restored/);
  process.env.NIMDIR_HISTORY = '.build/restored-stats.json';
  mkdirSync('.build');
  const path = '.build/restored-stats.json';
  writeFileSync(path, JSON.stringify({ history: { 621775: { points: [] } } }));
  assert.throws(() => readHistory(), /deployment history/);
  const day = '2026-03-02';
  const packages = parsePackages([{ name: 'lib', hasManifest: true }]);
  const { stats } = updatePackageHistory({
    day,
    packages,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: {
      observed: 1,
      history: { 1: { day, points: [[day, 1, null]], weekly: [[day, 0, 0]], files: null, releases: [] } },
    },
  });
  writeFileSync(path, JSON.stringify(stats));
  assert.equal(readHistory()?.observed, 1);
  for (const field of ['releases', 'weekly', 'files']) {
    const repo = { ...stats.history[1], [field]: undefined };
    writeFileSync(path, JSON.stringify({ ...stats, history: { 1: repo } }));
    assert.throws(() => readHistory(), /deployment history/);
  }
  writeFileSync(path, JSON.stringify({ ...stats, synthetic: true }));
  assert.throws(() => readHistory(), /deployment history/);
  writeFileSync(path, JSON.stringify({ ...stats, observed: 0, coverage: { ...stats.coverage, repositories: 0 } }));
  assert.throws(() => readHistory(), /deployment history/);
  delete stats.packages?.lib.graph;
  writeFileSync(path, JSON.stringify(stats));
  assert.throws(() => readHistory(), /graph/);
  writeFileSync(path, JSON.stringify({ initialize: 'reset' }));
  assert.throws(() => readHistory(), /reset/);
  process.env.NIMDIR_RESET_HISTORY = '1';
  assert.equal(readHistory(), undefined);
  process.env.NIMDIR_SOURCE = 'fixture.json';
  assert.throws(() => readHistory(), /restored/);
});

test('prepared statistics validate nested rows and belong to this exact UTC snapshot', () => {
  const day = '2026-03-02';
  const packages = parsePackages([{ name: '__proto__', hasManifest: true }]);
  const { stats } = updatePackageHistory({
    day,
    packages,
    byId: new Map(packages.map((p) => [p.id, p])),
    stats: { observed: 1, history: { 1: { day, points: [[day, 1, null]], releases: [] } } },
  });
  const raw: unknown = JSON.parse(JSON.stringify(stats));
  const decoded = decodeStats(raw, day);
  assert(decoded.packages && Object.hasOwn(decoded.packages, '__proto__'));
  assert.throws(() => decodeStats(raw, '2026-03-03'), /Stale/);
  assert.throws(() => decodeStats({ ...stats, schema: undefined }, day));
  assert.throws(() => decodeStats({ ...stats, hiddenDependencies: { lib: [null] } }, day));
  assert.throws(() => decodeStats({ ...stats, coverage: { ...stats.coverage, manifests: '1' } }, day));
  const base = stats.history[1];
  for (const fields of [
    { releases: [{ tag: 'old', date: day, url: 'javascript:alert(1)' }] },
    { details: { asOf: day } },
    { files: { asset: -1 } },
    { points: [[day, 1, '0']] },
  ]) {
    assert.throws(() => decodeStats({ ...stats, history: { 1: { ...base, ...fields } } }, day), assert.AssertionError);
  }
});
