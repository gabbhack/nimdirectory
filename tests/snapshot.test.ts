import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Effect, Layer } from 'effect';
import { build, prepare, Sources, type BuildContext } from '../scripts/build.ts';
import { decodeSnapshot, readJson, snapshotFile, type Snapshot } from '../scripts/snapshot.ts';
import { decodeSources } from '../scripts/sources.ts';
import { origin } from '../scripts/site.ts';
import { buildTime } from '../scripts/time.ts';

const source = fileURLToPath(new URL('packages.json', import.meta.url));
const options: BuildContext = { mode: 'build', source, asOfUtc: '2026-12-24T00:00:00Z', origin, github: false };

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
