import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Effect, Layer } from 'effect';
import { Http, HttpError, maxBytes } from '../scripts/files.ts';
import { decodeSources, enrichRaw, loadRegistry, sourceCache } from '../scripts/sources.ts';

test('validate saved files and derive trusted URLs while preserving old monorepo paths', () => {
  const fixture = decodeSources(JSON.parse(readFileSync('tests/packages.json', 'utf8')));
  assert.equal(fixture[0].github?.releases[0].files?.a, 20);
  const row = {
    name: 'demo', url: 'https://github.com/team/lib', web: null, release: null,
    source: { path: 'bindings/nim/', raw: 'https://external.example/' },
    readme: { name: 'README.md', text: 'cached', observedAt: '2026-01-01T00:00:00Z' },
  };
  const [pkg] = decodeSources([row]);
  assert.equal(pkg.source?.path, 'bindings/nim/');
  assert.equal(pkg.source?.raw, 'https://raw.githubusercontent.com/team/lib/HEAD/');
  assert.equal(pkg.readme?.observedAt, row.readme.observedAt);
  assert.equal(pkg.release, undefined);
  assert.equal(pkg.web, undefined);
  assert.deepEqual(decodeSources([pkg]), [pkg]);
  for (const invalid of [
    [], [{ ...row, name: '../demo' }], [{ ...row, source: { path: '../lib/' } }],
    [{ ...row, manifest: { name: '../test' } }], [{ ...row, stars: -1 }],
    [{ ...row, readme: { ...row.readme, text: 'x'.repeat(maxBytes + 1) } }],
    [{ ...row, github: { id: 1 } }],
  ]) assert.throws(() => decodeSources(invalid));
});

test('an invalid required registry fails before optional source lookups', async () => {
  for (const body of ['[]', '{', '[{"name":1}]', '[{"name":"demo","tags":[0]}]']) {
    let calls = 0;
    const client = Layer.succeed(Http, { get: () => { calls++; return Effect.succeed(body); } });
    await assert.rejects(Effect.runPromise(Effect.provide(loadRegistry(), client)));
    assert.equal(calls, 1);
  }
});

test('failure of one raw file never rolls back a confirmed deletion of its sibling', async t => {
  const [pkg] = decodeSources([{ name: 'demo', method: 'git', url: 'https://codeberg.org/owner/demo' }]);
  const readme = { name: 'README.md', text: 'cached', observedAt: '2026-01-01T00:00:00Z' };
  const old = sourceCache([{ ...pkg, readme, manifest: { name: 'demo.nimble', text: 'old' } }]);
  const client = Layer.succeed(Http, {
    get: url => url.endsWith('.nimble') ? Effect.succeed('') : Effect.fail(new HttpError({ message: 'Temporary outage' })),
  });
  t.mock.method(console, 'warn', () => {});
  await Effect.runPromise(Effect.provide(enrichRaw([pkg], old), client));
  assert.equal(pkg.manifest, undefined);
  assert.deepEqual(pkg.readme, readme);
});
