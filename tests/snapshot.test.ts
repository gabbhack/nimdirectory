import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Effect, Layer } from 'effect';
import { build, prepare, sourceLayer, Sources, type BuildContext } from '../scripts/build.ts';
import { decodeSnapshot, readJson, snapshotFile, type Snapshot } from '../scripts/snapshot.ts';
import { decodeSources } from '../scripts/sources.ts';
import { prepareCatalog } from '../scripts/prepare.ts';
import { dependencyChanges } from '../scripts/insights-data.ts';
import { origin } from '../scripts/site.ts';
import { buildTime } from '../scripts/time.ts';

const source = fileURLToPath(new URL('packages.json', import.meta.url));
const options: BuildContext = { mode: 'build', source, asOfUtc: '2026-12-24T00:00:00Z', origin, github: false };

test('cached manifests remain readable without inventing graph changes or fresh observations', async () => {
  const rows = (dep: string, observedAt: string | null) =>
    decodeSources([
      { name: 'lib', manifest: { name: 'lib.nimble', text: `requires "${dep}"`, observedAt } },
      { name: 'old' },
      { name: 'current' },
    ]);
  const first = await Effect.runPromise(
    prepareCatalog(rows('current', '2026-12-23T00:00:00Z'), '2026-12-23T00:00:00Z', undefined, false),
  );
  assert.equal(first.stats.coverage?.manifests, 1);
  for (const observedAt of ['2026-12-22T00:00:00Z', '2026-12-24T00:00:00Z', null]) {
    const next = await Effect.runPromise(
      prepareCatalog(rows('old', observedAt), '2026-12-24T01:00:00Z', first.stats, false),
    );
    assert.equal(next.packages.find((p) => p.id === 'lib')?.dependencies[0].id, 'old');
    assert.equal(next.stats.coverage?.manifests, 0);
    assert.deepEqual(next.stats.packages?.lib.graph, first.stats.packages?.lib.graph);
    assert.equal(dependencyChanges(next.stats).size, 0);
  }
  const monday = await Effect.runPromise(
    prepareCatalog(rows('old', '2026-12-22T00:00:00Z'), '2026-12-28T00:00:00Z', first.stats, false),
  );
  const tuesday = await Effect.runPromise(
    prepareCatalog(rows('current', '2026-12-29T00:00:00Z'), '2026-12-29T00:00:00Z', monday.stats, false),
  );
  for (const id of ['old', 'current']) {
    const prior = first.stats.packages?.[id].weekly;
    assert.deepEqual(monday.stats.packages?.[id].weekly, prior);
    assert.equal(tuesday.stats.packages?.[id].weekly?.at(-1)?.[0], '2026-12-29');
    assert.equal(tuesday.stats.packages?.[id].weekly?.at(-1)?.[1], prior?.[0][1]);
  }
  assert.equal(monday.stats.packages?.lib.weekly?.at(-1)?.[0], '2026-12-28');
});

test('an unreadable manifest on Monday cannot lock in a lost dependent for the week', async () => {
  const rows = (text?: string) =>
    decodeSources([{ name: 'lib' }, { name: 'app', manifest: { name: 'app.nimble', text } }]);
  const current = rows('requires "lib"');
  const sunday = await Effect.runPromise(prepareCatalog(current, '2026-12-27T00:00:00Z', undefined, false));
  const monday = await Effect.runPromise(prepareCatalog(rows(), '2026-12-28T00:00:00Z', sunday.stats, false));
  const tuesday = await Effect.runPromise(prepareCatalog(current, '2026-12-29T00:00:00Z', monday.stats, false));
  assert.deepEqual(monday.stats.packages?.lib.weekly, sunday.stats.packages?.lib.weekly);
  assert.equal(monday.stats.packages?.app.weekly?.at(-1)?.[0], '2026-12-28');
  assert.deepEqual(tuesday.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
  const absent = await Effect.runPromise(
    prepareCatalog([{ name: 'lib' }, { name: 'app' }], '2026-12-28T00:00:00Z', sunday.stats, false),
  );
  assert.deepEqual(absent.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
});

test('snapshot replay needs no source files, compiler or network and failed builds keep the last good input', async (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-build-'));
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { recursive: true, force: true });
  });
  process.chdir(root);
  t.mock.method(globalThis, 'fetch', () => {
    throw Error('unexpected network request');
  });
  const snapshots: Snapshot[] = [];
  const render = async (data: Snapshot) => {
    snapshots.push(data);
  };
  await Effect.runPromise(build(options, render));
  const saved = readFileSync(snapshotFile, 'utf8');
  assert(!('readme' in snapshots[0].packages[0]));
  assert.equal(snapshots[0].stats.history[123].points.length, 1);
  writeFileSync('.build/catalog.json', 'stale');
  await Effect.runPromise(
    build({ ...options, asOfUtc: '2027-01-01T00:00:00Z', source: undefined, docs: 'missing' }, render),
  );
  assert.equal(JSON.stringify(snapshots[1]), JSON.stringify(snapshots[0]));
  await assert.rejects(
    Effect.runPromise(
      build(options, async () => {
        throw Error('failed export');
      }),
    ),
  );
  await assert.rejects(Effect.runPromise(build({ ...options, docs: 'missing' }, render)));
  assert.equal(readFileSync(snapshotFile, 'utf8'), saved);
  const snapshot = snapshots[0];
  assert.throws(() => decodeSnapshot({ ...snapshot, schema: 99 }, origin));
  assert.throws(() => decodeSnapshot({ ...snapshot, packages: snapshot.packages.slice(1) }, origin));
  assert.throws(() => decodeSnapshot(snapshot, 'https://other.invalid'));
  const target = snapshot.packages.find((p) => p.id === 'colors');
  const dep = snapshot.packages.find((p) => p.id === 'canvas')?.dependencies.find((d) => d.id === 'colors');
  assert(target && dep);
  dep.resolvedId = 'unknown';
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot edge/);
  dep.id = 'unknown';
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot edge/);
  dep.id = dep.resolvedId = 'colors';
  target.dependents[0].id = 'unknown';
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot edge/);
  assert.throws(() => buildTime('2026-02-31T00:00:00Z'));
});

test('a fresh manifest must agree with the last graph even when its reverse edges match', async () => {
  const snapshot = await Effect.runPromise(prepare(options).pipe(Effect.provide(sourceLayer(options))));
  const dep = snapshot.packages.find((p) => p.id === 'canvas')?.dependencies.find((d) => d.name === 'colour');
  const colors = snapshot.packages.find((p) => p.id === 'colors');
  const streams = snapshot.packages.find((p) => p.id === 'streams');
  const graph = snapshot.stats.packages?.canvas.graph?.at(-1);
  assert(dep && colors && streams && graph);
  assert.deepEqual(graph[1], ['colors']);
  graph[0] = '2026-12-23';
  assert.doesNotThrow(() => decodeSnapshot(snapshot, origin));
  graph[2]--;
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot graph: canvas/);
  graph[2]++;
  dep.id = dep.resolvedId = 'streams';
  streams.dependents = colors.dependents;
  colors.dependents = [];
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot graph: canvas/);
});

test('cached and unavailable manifests may disagree with the last observed graph', async () => {
  const rows = decodeSources([
    { name: 'lib' },
    { name: 'fresh', manifest: { name: 'fresh.nimble', text: 'requires "unavailable", "lib", "nim"' } },
    { name: 'cached', manifest: { name: 'cached.nimble', text: 'requires "lib"', observedAt: null } },
    { name: 'unavailable', manifestLookupFailed: true },
  ]);
  const snapshot = await Effect.runPromise(
    prepare(options).pipe(Effect.provide(Layer.succeed(Sources, { load: Effect.succeed(rows) }))),
  );
  const history = snapshot.stats.packages;
  assert(history);
  history.cached.graph = [['2026-12-23', [], 3]];
  history.unavailable.graph = [['2026-12-23', ['lib'], 3]];
  assert.doesNotThrow(() => decodeSnapshot(snapshot, origin));
  history.fresh.graph?.at(-1)?.[1].reverse();
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot graph: fresh/);
  delete history.fresh.graph;
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot graph: fresh/);
});

test('snapshot reverse edges must exactly match distinct non-compiler dependencies', async () => {
  const rows = decodeSources([
    { name: 'nim' },
    { name: 'lib', manifest: { name: 'lib.nimble', text: 'requires "app"' } },
    { name: 'old', alias: 'lib' },
    { name: 'app', manifest: { name: 'app.nimble', text: 'requires "lib", "old >= 1", "nim"' } },
    { name: 'worker', manifest: { name: 'worker.nimble', text: 'requires "lib"' } },
  ]);
  const snapshot = await Effect.runPromise(
    prepare(options).pipe(Effect.provide(Layer.succeed(Sources, { load: Effect.succeed(rows) }))),
  );
  const [app, lib, nim] = snapshot.packages;
  assert.equal(app.resolvedDirect, 1);
  assert.deepEqual(nim.dependents, []);
  const [edge, second] = lib.dependents;
  assert.deepEqual(edge, { id: 'app', text: 'app' });
  for (const invalid of [
    [second],
    [edge, edge],
    [...lib.dependents, ...app.dependents],
    [{ ...edge, text: 'wrong' }, second],
  ]) {
    lib.dependents = invalid;
    assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot edge/);
  }
});

test('snapshot counts must include distinct unresolved requirements even when the totals add up', async () => {
  const rows = decodeSources([
    { name: 'app', manifest: { name: 'app.nimble', text: 'requires "missing", "gh:team/lib"' } },
  ]);
  const snapshot = await Effect.runPromise(
    prepare(options).pipe(Effect.provide(Layer.succeed(Sources, { load: Effect.succeed(rows) }))),
  );
  const [app] = snapshot.packages;
  assert.equal(app.unresolvedDirect, 2);
  const [first, second] = app.dependencies;
  for (const change of [
    { text: 'other' },
    { name: first.name },
    { kind: 'compiler' as const },
    { constraint: '> 1' },
  ]) {
    app.dependencies[1] = { ...second, ...change };
    assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot edge/);
  }
  app.dependencies[1] = second;
  app.declaredDirect = app.unresolvedDirect = 0;
  assert.throws(() => decodeSnapshot(snapshot, origin), /Invalid snapshot package/);
});

test('file and test layers share validation and never emit unsafe release links', async () => {
  const rows = decodeSources(readJson(source));
  const repo = rows[0].github;
  assert(repo);
  repo.releases[0].url = 'javascript:alert(1)';
  const fake = Layer.succeed(Sources, { load: Effect.succeed(decodeSources(rows)) });
  const snapshot = await Effect.runPromise(prepare(options).pipe(Effect.provide(fake)));
  const pkg = snapshot.packages.find((p) => p.id === 'canvas');
  assert(pkg);
  assert(!pkg.activity.releases[0].url);
  assert.equal(pkg.stableUrl, '');
});
