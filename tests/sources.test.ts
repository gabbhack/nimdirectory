import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Effect, Layer } from 'effect';
import { sourceLayer, Sources } from '../scripts/build.ts';
import { projects } from '../scripts/docs-worker.ts';
import { Http, HttpError, httpLive, maxBytes } from '../scripts/files.ts';
import type { Stats } from '../scripts/history.ts';
import { prepareCatalog } from '../scripts/prepare.ts';
import { decodeSources, enrichRaw, includeSource, loadRegistry, sourceCache } from '../scripts/sources.ts';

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
    [{ ...row, manifestLookupFailed: 'true' }],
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

test('a failed unlisted lookup defers adoption on collection and replay without publishing the project', async (t) => {
  const cwd = process.cwd();
  const env = process.env;
  const root = mkdtempSync(join(tmpdir(), 'nim-unlisted-'));
  t.after(() => {
    process.chdir(cwd);
    process.env = env;
    rmSync(root, { recursive: true, force: true });
  });
  process.env = { ...env, NIMDIR_GITHUB: '0' };
  let manifest: Response;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    if (url.endsWith('packages.json')) return Response.json([{ name: 'lib' }]);
    if (url.includes('/search/repositories')) return Response.json({ items: [topicProject('app')] });
    if (url.endsWith('/app.nimble')) return manifest;
    return new Response(null, { status: 404 });
  });
  const load = Effect.flatMap(Sources, (s) => s.load);
  const observe = async (day: string, response: Response, previous?: Stats) => {
    process.chdir(mkdtempSync(join(root, day)));
    manifest = response;
    const asOfUtc = day + 'T00:00:00Z';
    const live = sourceLayer({ mode: 'collect', asOfUtc, origin: 'https://directory.example', github: false });
    const rows = await Effect.runPromise(Effect.provide(load, live));
    const catalog = await Effect.runPromise(prepareCatalog(rows, asOfUtc, previous, false));
    const replay = decodeSources(JSON.parse(readFileSync('.cache/sources.json', 'utf8')));
    assert.deepEqual(await Effect.runPromise(prepareCatalog(replay, asOfUtc, previous, false)), catalog);
    return { ...catalog, scheduled: projects(replay).map((p) => p.id) };
  };
  const sunday = await observe('2026-12-27', new Response('requires "lib"'));
  assert.deepEqual(sunday.scheduled, ['nimony~team~app']);
  assert.equal(sunday.stats.packages?.lib.weekly?.at(-1)?.[1], 1);
  const monday = await observe('2026-12-28', new Response(null, { status: 503 }), sunday.stats);
  assert.deepEqual(
    monday.packages.map((p) => p.id),
    ['lib'],
  );
  assert.deepEqual(monday.scheduled, []);
  assert.deepEqual(monday.stats.registry?.at(-1), ['2026-12-28', 1, 0]);
  assert.deepEqual(monday.stats.packages?.lib.weekly, sunday.stats.packages?.lib.weekly);
  const tuesday = await observe('2026-12-29', new Response('requires "lib"'), monday.stats);
  assert.deepEqual(tuesday.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
  const absent = await observe('2026-12-28', new Response(null, { status: 404 }), sunday.stats);
  assert.deepEqual(absent.stats.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);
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

test('raw files try alternative names only after a 404, including Nimony and README files', async (t) => {
  const project = { name: 'demo', method: 'git', url: 'https://codeberg.org/owner/demo', nimony: true, unlisted: true };
  let status = 200;
  const calls: string[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    const name = url.split('/').at(-1) ?? '';
    calls.push(name);
    if (name === 'README.md') return new Response(null, { status: 404 });
    if (name === 'readme.md') return new Response(null);
    if (name === 'demo.nimk') return new Response('compiler = "nimony"');
    return new Response('', { status });
  });
  for (status of [200, 404, 503]) {
    calls.length = 0;
    const [pkg] = decodeSources([project]);
    await Effect.runPromise(Effect.provide(enrichRaw([pkg], new Map()), httpLive));
    assert.deepEqual(calls, ['demo.nimble', ...(status === 404 ? ['demo.nimk'] : []), 'README.md', 'readme.md']);
    assert.deepEqual(pkg.readme, { name: 'readme.md', text: '' });
    assert.equal(includeSource(pkg), status !== 503);
    assert.equal(pkg.manifest?.name, status === 503 ? undefined : status === 404 ? 'demo.nimk' : 'demo.nimble');
    if (status === 200) {
      const {
        packages: [demo],
      } = await Effect.runPromise(prepareCatalog([pkg], '2026-12-24T00:00:00Z', undefined, false));
      assert.equal(demo.hasManifest, true);
      assert.equal(demo.declaredDirect, 0);
    }
  }
});

test('failed raw reads preserve dated and legacy cache entries without observing a new graph', async (t) => {
  const now = '2026-12-24T00:00:00Z';
  const project = { name: 'demo', method: 'git', url: 'https://codeberg.org/owner/demo' };
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => {
    throw new DOMException('Timed out', 'TimeoutError');
  });
  for (const observedAt of ['2026-12-23T00:00:00Z', undefined, now]) {
    const [pkg] = decodeSources([project]);
    const manifest = { name: 'demo.nimble', text: 'requires "lib"', observedAt };
    const old = sourceCache([{ ...pkg, manifest }]);
    await Effect.runPromise(Effect.provide(enrichRaw([pkg], old), httpLive));
    const {
      packages: [demo],
      stats,
    } = await Effect.runPromise(prepareCatalog(decodeSources([pkg]), now, undefined, false));
    assert.deepEqual(demo.requires, ['lib']);
    assert.equal(demo.cachedManifestAt, observedAt ?? null);
    assert.equal(stats.coverage?.manifests, 0);
    assert.equal(stats.packages?.demo.graph, undefined);
  }
});

test('failure of one raw file never rolls back a confirmed deletion of its sibling', async (t) => {
  const [pkg] = decodeSources([{ name: 'demo', method: 'git', url: 'https://codeberg.org/owner/demo' }]);
  const readme = { name: 'README.md', text: 'cached', observedAt: '2026-01-01T00:00:00Z' };
  const old = sourceCache([{ ...pkg, readme, manifest: { name: 'demo.nimble', text: 'old' } }]);
  const client = Layer.succeed(Http, {
    get: (url) => Effect.fail(new HttpError({ status: url.endsWith('.nimble') ? 404 : 503, message: 'Unavailable' })),
  });
  t.mock.method(console, 'warn', () => {});
  await Effect.runPromise(Effect.provide(enrichRaw([pkg], old), client));
  assert.equal(pkg.manifest, undefined);
  assert.deepEqual(pkg.readme, readme);
});

test('collection uses the supplied registry even when master has another registration', async (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nim-registry-'));
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { recursive: true, force: true });
  });
  process.chdir(root);
  const registryFile = join(root, 'packages.json');
  writeFileSync(registryFile, '[{"name":"old"}]');
  const requests: string[] = [];
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    requests.push(url);
    return url.endsWith('/packages.json')
      ? Response.json([{ name: 'old' }, { name: 'new' }])
      : Response.json({ items: [] });
  });
  const live = sourceLayer({
    mode: 'collect',
    registryFile,
    asOfUtc: '2026-12-25T00:00:00Z',
    origin: 'https://directory.example',
    github: false,
  });
  const sources = Effect.flatMap(Sources, (service) => service.load);
  const load = () => Effect.runPromise(Effect.provide(sources, live));
  assert.deepEqual(
    (await load()).map((p) => p.name),
    ['old'],
  );
  assert(requests.every((url) => url.includes('/search/repositories')));
  requests.length = 0;
  writeFileSync(registryFile, '[]');
  await assert.rejects(load());
  rmSync(registryFile);
  await assert.rejects(load());
  assert.deepEqual(requests, []);
});
