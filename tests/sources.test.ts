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
    name: 'demo',
    url: 'https://github.com/team/lib',
    web: null,
    release: null,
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
    [],
    [{ ...row, name: '../demo' }],
    [{ ...row, source: { path: '../lib/' } }],
    [{ ...row, manifest: { name: '../test' } }],
    [{ ...row, stars: -1 }],
    [{ ...row, readme: { ...row.readme, text: 'x'.repeat(maxBytes + 1) } }],
    [{ ...row, github: { id: 1 } }],
  ])
    assert.throws(() => decodeSources(invalid));
});

test('an invalid required registry fails before optional source lookups', async () => {
  for (const body of ['[]', '{', '[{"name":1}]', '[{"name":"demo","tags":[0]}]']) {
    let calls = 0;
    const client = Layer.succeed(Http, {
      get: () => {
        calls++;
        return Effect.succeed(body);
      },
    });
    await assert.rejects(Effect.runPromise(Effect.provide(loadRegistry(), client)));
    assert.equal(calls, 1);
  }
});

const topicProject = (name: string) => ({
  name,
  html_url: 'https://github.com/team/' + name,
  description: 'fresh',
  license: null,
  topics: ['nimony'],
  homepage: null,
  stargazers_count: 7,
  pushed_at: '2026-01-30T00:00:00Z',
  forks_count: 1,
  private: false,
  archived: false,
  fork: false,
});

test('preserve fresh topic matches and recover only missing discovery data in either topic order', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const cached = (name: string, unlisted = true) => ({
    name,
    url: topicProject(name).html_url,
    nimony: true,
    description: 'old',
    stars: 2,
    unlisted,
  });
  const previous = [
    cached('listed', false),
    cached('removed', false),
    cached('cached'),
    cached('live'),
    cached('inactive'),
  ];
  for (const topic of ['nimony', 'nim3']) {
    for (const failed of [true, false]) {
      const client = Layer.succeed(Http, {
        get: (url) => {
          if (url.endsWith('packages.json'))
            return Effect.succeed(
              JSON.stringify([{ name: 'listed', url: topicProject('listed').html_url, description: 'registry' }]),
            );
          if (url.includes('topic:' + topic))
            return failed
              ? Effect.fail(new HttpError({ message: 'outage', status: 503 }))
              : Effect.succeed(JSON.stringify({ incomplete_results: true, items: [topicProject('partial')] }));
          return Effect.succeed(
            JSON.stringify({ items: [topicProject('live'), { ...topicProject('inactive'), archived: true }] }),
          );
        },
      });
      const rows = await Effect.runPromise(Effect.provide(loadRegistry(previous), client));
      const packages = new Map(rows.map((p) => [p.name, p]));
      assert.equal(rows.length, failed ? 3 : 4);
      assert.equal(packages.get('live')?.description, 'fresh');
      assert.equal(packages.get('live')?.stars, 7);
      assert.equal(packages.get('cached')?.description, 'old');
      assert.equal(packages.get('cached')?.stars, undefined);
      assert.equal(packages.get('listed')?.nimony, true);
      assert.equal(packages.get('listed')?.description, 'registry');
      if (!failed) assert.equal(packages.get('partial')?.stars, 7);
    }
  }
});

test('a malformed later topic page leaves earlier pages and the next topic available', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const client = Layer.succeed(Http, {
    get: (url) => {
      if (url.endsWith('packages.json')) return Effect.succeed('[{"name":"listed"}]');
      if (url.includes('topic:nim3')) return Effect.succeed(JSON.stringify({ items: [topicProject('last')] }));
      if (url.endsWith('&page=2')) return Effect.succeed('{}');
      return Effect.succeed(JSON.stringify({ items: Array.from({ length: 100 }, (_, i) => topicProject('lib' + i)) }));
    },
  });
  const rows = await Effect.runPromise(Effect.provide(loadRegistry(), client));
  assert.equal(rows.length, 102);
  assert.equal(rows.at(-1)?.name, 'last');
});

test('interruption stops topic discovery without starting the next search', async () => {
  let calls = 0;
  const client = Layer.succeed(Http, {
    get: () => (++calls === 1 ? Effect.succeed('[{"name":"listed"}]') : Effect.interrupt),
  });
  await assert.rejects(Effect.runPromise(Effect.provide(loadRegistry(), client)));
  assert.equal(calls, 2);
});

test('failure of one raw file never rolls back a confirmed deletion of its sibling', async (t) => {
  const [pkg] = decodeSources([{ name: 'demo', method: 'git', url: 'https://codeberg.org/owner/demo' }]);
  const readme = { name: 'README.md', text: 'cached', observedAt: '2026-01-01T00:00:00Z' };
  const old = sourceCache([{ ...pkg, readme, manifest: { name: 'demo.nimble', text: 'old' } }]);
  const client = Layer.succeed(Http, {
    get: (url) =>
      url.endsWith('.nimble') ? Effect.succeed('') : Effect.fail(new HttpError({ message: 'Temporary outage' })),
  });
  t.mock.method(console, 'warn', () => {});
  await Effect.runPromise(Effect.provide(enrichRaw([pkg], old), client));
  assert.equal(pkg.manifest, undefined);
  assert.deepEqual(pkg.readme, readme);
});
