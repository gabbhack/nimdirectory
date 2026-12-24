import assert from 'node:assert/strict';
import test from 'node:test';
import { Effect, Layer } from 'effect';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  projects,
  saveDocumentation,
  sourceBlobs,
  Worker,
  updateDocumentation as update,
} from '../scripts/docs-worker.ts';
import { fromSource, readSnapshot, type DocSnapshot, type Revision } from '../scripts/docs-data.ts';

const pkg = { id: 'demo', name: 'demo', repo: 'owner/demo', stars: 0 };
const head = { version: 'devel', commit: 'a'.repeat(40) };
const module = fromSource('demo.nim', 'proc hello*() = discard');
const success: Revision = { ...head, status: 'source', modules: [module], requires: [], builds: [] };
const failed: Revision = { ...success, status: 'failed', modules: [], diagnostic: 'No exports' };

function updateDocumentation(
  cache: DocSnapshot,
  scheduled: (typeof pkg)[],
  lookup: () => (typeof head)[],
  build: (project: typeof pkg, revision: typeof head) => Revision,
) {
  const testWorker = Layer.succeed(Worker, {
    revisions: () => Effect.sync(lookup),
    build: (project, revision) => Effect.sync(() => build(project, revision)),
  });
  return Effect.runSync(Effect.provide(update(cache, scheduled), testWorker));
}

test('source collection accepts regular Nim blobs regardless of executable mode', () => {
  const file = { mode: '100755', size: 12, path: 'src/nigui.nim', sha: head.commit };
  assert.deepEqual(
    sourceBlobs([
      file,
      { ...file, mode: '120000' },
      { ...file, mode: '160000' },
      { ...file, path: 'build.sh' },
      { ...file, size: 512 * 1024 + 1 },
    ]),
    [file],
  );
});

test('large optional test suites never displace sources or relax the size and file limits', () => {
  const lib = { mode: '100644', size: 512 * 1024, path: 'src/lib.nim', sha: head.commit };
  const tests = { ...lib, path: 'tests/test.nim' };
  assert.deepEqual(sourceBlobs([lib, tests]), [lib, tests]);
  assert.deepEqual(sourceBlobs([lib, ...Array(16).fill(tests)]), [lib]);
  assert.throws(() => sourceBlobs(Array(17).fill(lib)), /Source limit/);
  assert.throws(() => sourceBlobs(Array(501).fill({ ...lib, size: 1 })), /Source limit/);
});

test('the worker checks up to 50 popular projects and reserves five slots for Nimony', () => {
  const pool = Array.from({ length: 60 }, (_, i) => ({
    name: 'lib' + i,
    url: 'https://github.com/owner/lib' + i,
    stars: i,
    manifest: { name: 'lib' + i + (i < 10 ? '.nimk' : '.nimble') },
  }));
  const selected = projects(pool);
  assert.equal(selected.length, 50);
  assert.equal(selected[0].id, 'lib59');
  assert.deepEqual(
    selected.slice(-5).map((p) => p.id),
    ['lib9', 'lib8', 'lib7', 'lib6', 'lib5'],
  );
});

test('a standard library and diagnostics alone cannot seed the package index', () => {
  const empty: Revision = { ...success, modules: [{ ...module, entries: [] }] };
  const broken: Revision = {
    ...success,
    status: 'full',
    modules: [{ ...module, entries: [{ ...module.entries[0], signature: '' }] }],
  };
  for (const result of [failed, empty, broken]) {
    const cache: DocSnapshot = { schema: 1, std: success, projects: [] };
    assert.throws(
      () =>
        updateDocumentation(
          cache,
          [pkg],
          () => [head],
          () => result,
        ),
      /No usable package documentation/,
    );
  }
});

test('a failed revision keeps the last usable reference without counting an update', () => {
  const old: Revision = { ...success, commit: 'b'.repeat(40), status: 'full' };
  const cache: DocSnapshot = { schema: 1, projects: [{ ...pkg, versions: [old] }] };
  const result = updateDocumentation(
    cache,
    [pkg],
    () => [head],
    () => failed,
  );
  assert.deepEqual(result, { successful: 0, attempted: 1 });
  assert.deepEqual(cache.projects[0].versions, [old]);
  assert.deepEqual(cache.projects[0].failures, { devel: { commit: head.commit, diagnostic: failed.diagnostic } });
});

test('only usable revisions count and unchanged diagnostics do not block later runs', () => {
  const cache: DocSnapshot = { schema: 1, projects: [] };
  const lookup = () => [head, { version: '1.0', commit: 'b'.repeat(40) }];
  const build = (_: typeof pkg, rev: typeof head) => (rev === head ? success : { ...failed, ...rev });
  assert.deepEqual(updateDocumentation(cache, [pkg], lookup, build), { successful: 1, attempted: 2 });
  assert.deepEqual(updateDocumentation(cache, [pkg], lookup, build), { successful: 0, attempted: 0 });
});

test('refresh flattened comments once per commit, including aliases for the same revision', () => {
  const cache: DocSnapshot = { schema: 1, projects: [{ ...pkg, versions: [success] }] };
  const lookup = () => [head, { ...head, version: '1.0' }];
  let builds = 0;
  const build = () => {
    builds++;
    return success;
  };
  updateDocumentation(cache, [pkg], lookup, build);
  updateDocumentation(cache, [pkg], lookup, build);
  assert.equal(builds, 1);
});

test('returning to a cached commit clears a failed attempt without contaminating its other version names', () => {
  const cache: DocSnapshot = { schema: 1, projects: [] };
  const build = () => success;
  const bad = { ...head, commit: 'b'.repeat(40) };
  const tag = { ...head, version: '1.0' };
  updateDocumentation(cache, [pkg], () => [head], build);
  updateDocumentation(
    cache,
    [pkg],
    () => [bad, tag],
    (_, rev) => {
      assert.equal(rev.commit, bad.commit);
      return { ...failed, ...bad };
    },
  );
  const record = cache.projects[0];
  assert.ok(record.failures);
  assert.equal(record.failures.devel.commit, bad.commit);
  assert.equal(record.failures[tag.version], undefined);
  assert.equal(
    record.versions.some((r) => 'failure' in r),
    false,
  );
  const cached = updateDocumentation(
    cache,
    [pkg],
    () => [head],
    () => assert.fail('cached result expected'),
  );
  assert.equal(cached.attempted, 0);
  assert.equal(record.failures.devel, undefined);
  assert.deepEqual(record.versions.map((v) => v.version).sort(), [tag.version, 'devel']);
});

test('workers rank by resolved IDs, including aliases and gh: requirements', () => {
  const inputs = [
    { name: 'a', url: 'https://github.com/x/a', manifest: { name: 'a.nimble' } },
    { name: 'z', url: 'https://github.com/x/z', manifest: { name: 'z.nimble' } },
    { name: 'old', alias: 'z' },
    { name: 'first', manifest: { name: 'first.nimble', text: 'requires "gh:x/z#head"' } },
    { name: 'second', manifest: { name: 'second.nimble', text: 'requires "old >= 1.0"' } },
    { name: 'third', manifest: { name: 'third.nimble', text: 'requires "a"' } },
  ];
  assert.deepEqual(
    projects(inputs).map((p) => p.id),
    ['z', 'a'],
  );
});

test('aliases share a failed compiler job even when one version keeps its last good commit', () => {
  const prior = { ...success, commit: 'b'.repeat(40) };
  const cache: DocSnapshot = { schema: 1, projects: [{ ...pkg, versions: [prior] }] };
  let builds = 0;
  const report = updateDocumentation(
    cache,
    [pkg],
    () => [head, { ...head, version: '1.0' }],
    (_, revision) => {
      builds++;
      return { ...failed, ...revision };
    },
  );
  assert.equal(builds, 1);
  assert.deepEqual(report, { successful: 0, attempted: 1 });
  const record = cache.projects[0];
  assert.equal(record.failures?.devel.commit, head.commit);
  assert.deepEqual(
    record.versions.map((v) => [v.version, v.commit]),
    [
      ['1.0', head.commit],
      ['devel', prior.commit],
    ],
  );
});

test('the worker saves its first validated snapshot on a clean machine', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'nim-docs-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root, '.cache', 'docs.json');
  const cache: DocSnapshot = { schema: 1, projects: [{ ...pkg, versions: [success] }] };
  saveDocumentation(cache, file);
  assert.equal(readSnapshot(file).projects[0].versions[0].commit, head.commit);
});
