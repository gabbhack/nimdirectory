import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, sourceBlobs, updateDocumentation } from '../scripts/docs-worker.mjs';

const pkg = { id: 'demo', repo: 'owner/demo' };
const head = { version: 'devel', commit: 'a'.repeat(40) };
const modules = [{ entries: [{ name: 'hello', signature: 'proc hello()' }] }];
const failed = { status: 'failed', modules: [], diagnostic: 'No exports' };

test('source collection accepts regular Nim blobs regardless of executable mode', () => {
  const file = { mode: '100755', size: 12, path: 'src/nigui.nim', sha: head.commit };
  assert.deepEqual(sourceBlobs([file, { ...file, mode: '120000' }, { ...file, mode: '160000' },
    { ...file, path: 'build.sh' }, { ...file, size: 512 * 1024 + 1 }]), [file]);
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
    name: 'lib' + i, url: 'https://github.com/owner/lib' + i, stars: i,
    manifest: { name: 'lib' + i + (i < 10 ? '.nimk' : '.nimble') },
  }));
  const selected = projects(pool);
  assert.equal(selected.length, 50);
  assert.equal(selected[0].id, 'lib59');
  assert.deepEqual(selected.slice(-5).map(p => p.id), ['lib9', 'lib8', 'lib7', 'lib6', 'lib5']);
});

test('a standard library and diagnostics alone cannot seed the package index', () => {
  for (const result of [failed, { status: 'source', modules: [{ entries: [] }] }, { status: 'full', modules: [{ entries: [{}] }] }]) {
    const cache = { std: { modules }, projects: [] };
    assert.throws(() => updateDocumentation(cache, [pkg], () => [head], () => ({ ...head, ...result })),
      /No usable package documentation/);
  }
});

test('a failed revision keeps the last usable reference without counting an update', () => {
  const old = { ...head, commit: 'b'.repeat(40), status: 'full', modules };
  const cache = { projects: [{ ...pkg, versions: [old] }] };
  const result = updateDocumentation(cache, [pkg], () => [head], () => ({ ...head, ...failed }));
  assert.deepEqual(result, { successful: 0, attempted: 1 });
  assert.deepEqual(cache.projects[0].versions, [{
    version: 'devel', commit: 'b'.repeat(40), status: 'full', modules,
    failure: { commit: head.commit, diagnostic: failed.diagnostic },
  }]);
});

test('only usable revisions count and unchanged diagnostics do not block later runs', () => {
  const cache = { projects: [] };
  const lookup = () => [head, { version: '1.0', commit: 'b'.repeat(40) }];
  const build = (_, rev) => rev === head ? { ...rev, status: 'source', modules } : { ...rev, ...failed };
  assert.deepEqual(updateDocumentation(cache, [pkg], lookup, build), { successful: 1, attempted: 2 });
  assert.deepEqual(updateDocumentation(cache, [pkg], lookup, build), { successful: 0, attempted: 0 });
});

test('refresh flattened comments once per commit, including aliases for the same revision', () => {
  const cache = { projects: [{ ...pkg, versions: [{ ...head, status: 'source', modules }] }] };
  const lookup = () => [head, { ...head, version: '1.0' }];
  let builds = 0;
  const build = () => { builds++; return { ...head, status: 'source', modules }; };
  updateDocumentation(cache, [pkg], lookup, build);
  updateDocumentation(cache, [pkg], lookup, build);
  assert.equal(builds, 1);
});
