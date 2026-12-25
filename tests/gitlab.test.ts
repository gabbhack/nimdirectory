import test from 'node:test';
import assert from 'node:assert/strict';
import { Clock, Effect, Fiber, Layer } from 'effect';
import { TestClock } from 'effect/testing';
import { Http, HttpError, httpLive, maxBytes } from '../scripts/files.ts';
import { prepareCatalog } from '../scripts/prepare.ts';
import { type SourcePackage, enrichRaw, repository, sourceCache } from '../scripts/sources.ts';

const run = (...args: Parameters<typeof enrichRaw>) => Effect.runPromise(Effect.provide(enrichRaw(...args), httpLive));

type Options = { body: string; method: string; redirect: string; headers: Record<string, string> };
const project = (name: string, subdir = ''): SourcePackage => {
  const url = `https://gitlab.com/group/${name}.git`;
  return { name, url, method: 'git', source: repository({ url, subdir }) };
};
const blob = (name: string, hex: string, text?: string | null, prefix = '') => ({
  path: prefix + name,
  oid: hex.repeat(40),
  rawTextBlob: text,
});
const node = (pkg: SourcePackage, files: ReturnType<typeof blob>[], extra = {}, endCursor: string | null = null) => ({
  fullPath: pkg.source?.gitlab,
  visibility: 'public',
  maxAccessLevel: { integerValue: 0 },
  repository: {
    tree: {
      blobs: {
        nodes: files.map((f) => ({ name: f.path.split('/').pop(), sha: f.oid })),
        pageInfo: { hasNextPage: !!endCursor, endCursor },
      },
    },
    blobs: { nodes: files.filter((f) => f.rawTextBlob !== undefined) },
  },
  ...extra,
});
const reply = (...nodes: unknown[]) => Response.json({ data: { p0: { nodes } } });
const limited = (headers?: Record<string, string>) => new Response(null, { status: 429, headers });
const noWait = async () => {};
const query = (opts: Options): string => JSON.parse(opts.body).query;

test('one GitLab request for 44 projects, matching by project path, filename and blob ID, not response order', async (t) => {
  const packages = Array.from({ length: 44 }, (_, i) => project(`demo${i}`));
  const calls: { url: string; opts: Options }[] = [];
  t.mock.method(globalThis, 'fetch', async (url: string, opts: Options) => {
    calls.push({ url, opts });
    const nodes: { fullPath?: string; visibility: string; repository: { blobs?: unknown } | null }[] = packages.map(
      (p, i) => node(p, [blob('README.md', 'a', `# ${i}`), blob(`${p.name}.nimble`, 'b', p.name)]),
    );
    nodes[0].fullPath = 'Group/Demo0';
    nodes[1].visibility = 'private';
    nodes[2].repository = null;
    if (calls.length > 1) for (const n of nodes) if (n.repository) delete n.repository.blobs;
    return Response.json({
      data: {
        p0: { nodes: nodes.slice(0, 15).reverse() },
        p1: { nodes: nodes.slice(15, 30).reverse() },
        p2: { nodes: nodes.slice(30).reverse() },
      },
    });
  });
  await run(packages, new Map(), noWait);
  assert.equal(calls.length, 1);
  const { url, opts } = calls[0];
  assert.equal(url, 'https://gitlab.com/api/graphql');
  assert.equal(opts.redirect, 'error');
  assert.equal(opts.method, 'POST');
  assert.doesNotMatch(query(opts), /undefined/);
  assert.match(query(opts), /visibilityLevel:public/);
  assert.match(query(opts), /rawTextBlob/);
  for (const [i, p] of packages.entries()) {
    assert(query(opts).includes(`"${p.source?.gitlab}"`));
    assert.equal(p.readme?.text, [1, 2].includes(i) ? undefined : `# ${i}`);
    assert.equal(p.manifest?.text, [1, 2].includes(i) ? undefined : p.name);
  }
  const warm = packages.map((p) => project(p.name));
  await run(warm, sourceCache(packages), noWait);
  assert.equal(calls.length, 2);
  assert.doesNotMatch(query(calls[1].opts), /rawTextBlob/);
  assert.deepEqual(warm, packages);
});

test('GitLab follows tree cursors, reuses matching IDs and fetches only changed files under a subdirectory', async (t) => {
  const pkg = project('demo', 'bindings/nim');
  const old = {
    ...pkg,
    manifest: { name: 'demo.nimble', oid: '0'.repeat(40) },
    readme: { name: 'ReadMe.md', oid: 'b'.repeat(40), text: '# Unchanged' },
  };
  const first = node(pkg, [blob('ReadMe.md', 'b')], {}, 'page2');
  const responses = [
    reply(first),
    reply(node(pkg, [blob('demo.nimble', 'a')])),
    reply(
      node(pkg, [
        blob('demo.nimble', 'a', 'wrong directory'),
        blob('demo.nimble', '0', 'old', 'bindings/nim/'),
        blob('demo.nimble', 'a', 'fresh', 'bindings/nim/'),
      ]),
    ),
  ];
  const calls: string[] = [];
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    return responses.shift();
  });
  await run([pkg], sourceCache([old]), noWait);
  assert.equal(calls.length, 3);
  assert.match(calls[0], /tree\(path:"bindings\/nim"\)/);
  assert.match(calls[1], /after:"page2"/);
  assert.match(calls[2], /paths:\["bindings\/nim\/demo.nimble"\]/);
  assert.equal(pkg.manifest?.text, 'fresh');
  assert.equal(pkg.readme?.name, 'ReadMe.md');
  assert.equal(pkg.readme?.text, '# Unchanged');
});

test('GitLab sends the optional key only to GraphQL and rechecks member access anonymously', async (t) => {
  const before = process.env.GITLAB_TOKEN;
  process.env.GITLAB_TOKEN = 'fake-read-token';
  t.after(() => {
    if (before == null) delete process.env.GITLAB_TOKEN;
    else process.env.GITLAB_TOKEN = before;
  });
  const pkg = project('demo');
  const url = 'https://codeberg.org/owner/demo';
  const other = { url, source: repository({ url }), name: 'demo', method: 'git' };
  const auth: string[] = [],
    otherAuth: string[] = [];
  t.mock.method(globalThis, 'fetch', async (url: string, opts: Options) => {
    if (url !== 'https://gitlab.com/api/graphql') {
      otherAuth.push(opts.headers.Authorization);
      return new Response('unrelated');
    }
    auth.push(opts.headers.Authorization);
    if (auth.length === 1)
      return reply(node(pkg, [blob('README.md', 'a', 'restricted')], { maxAccessLevel: { integerValue: 30 } }));
    return reply(node(pkg, [blob('README.md', 'b', 'public')]));
  });
  await run([pkg, other], new Map(), noWait);
  assert.deepEqual(auth, ['Bearer fake-read-token', undefined]);
  assert.deepEqual(otherAuth, [undefined, undefined]);
  assert.equal(pkg.readme?.text, 'public');
});

test('GitLab retries the same batch after a cooldown before starting the next one', async (t) => {
  const now = Date.parse('2026-01-01T00:00:00Z');
  t.mock.method(Date, 'now', () => now);
  t.mock.method(console, 'warn', () => {});
  const events: (string | number)[] = [];
  const responses = [
    limited({ 'Retry-After': '8' }),
    limited({ 'Retry-After': new Date(now + 12_000).toUTCString() }),
    reply(),
    limited({ 'RateLimit-Reset': String(now / 1000 + 15) }),
    reply(),
  ];
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    events.push(query(opts).includes('group/one') ? 'one' : 'two');
    return responses.shift();
  });
  await run([project('one'), project('two', 'lib')], new Map(), async (ms) => events.push(ms));
  assert.deepEqual(events, ['one', 8000, 'one', 13000, 'one', 650, 'two', 16000, 'two']);
});

test('persistent 429s stop the GitLab queue, preserve fresh files and fall back only to cached sources', async (t) => {
  const first = project('one'),
    next = project('two', 'lib'),
    removed = project('gone');
  const old = {
    stars: 17,
    github: { id: 1, name: 'demo', created: '', count: 0, issues: 0, pulls: 0, releases: [] },
    manifest: { name: 'demo.nimble', text: 'old' },
    readme: { name: 'README.md', text: '# Old' },
  };
  const previous = sourceCache([first, next, removed].map((p) => ({ ...p, ...old })));
  const calls: string[] = [],
    delays: number[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (calls.length === 1) return reply(node(first, [blob('one.nimble', 'a', 'fresh'), blob('readme.txt', 'b')]));
    return limited();
  });
  await run([first, removed, next], previous, async (ms) => delays.push(ms));
  assert.equal(calls.length, 4);
  assert(!calls.some((q) => q.includes('group/two')));
  assert.deepEqual(delays, [650, 5000, 10000]);
  assert.equal(first.manifest?.text, 'fresh');
  assert.equal(first.readme?.text, '# Old');
  assert.equal(next.manifest?.text, 'old');
  assert.equal(next.github, undefined);
  assert.equal(next.stars, undefined);
  assert.equal(removed.readme, undefined);
  assert.equal(removed.manifest, undefined);
});

test('very long Retry-After skips GitLab rather than retrying early or blocking other forges', async (t) => {
  const other: SourcePackage = { name: 'demo', url: 'https://codeberg.org/owner/demo', method: 'git' };
  other.source = repository(other);
  const requests: string[] = [],
    delays: number[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    if (url.startsWith('https://codeberg.org/')) return new Response('from Codeberg');
    requests.push(url);
    return limited({ 'Retry-After': '3600' });
  });
  await run([project('one'), project('two'), other], new Map(), async (ms) => delays.push(ms));
  assert.equal(requests.length, 1);
  assert.deepEqual(delays, []);
  assert.equal(other.readme?.text, 'from Codeberg');
});

test('GitLab splits an oversized query without losing projects or falling back to raw URLs', async (t) => {
  const one = project('one'),
    two = project('two');
  const calls: string[] = [];
  t.mock.method(globalThis, 'fetch', async (url: string, opts: Options) => {
    calls.push(url);
    if (calls.length === 1) return Response.json({ errors: [{ message: 'Query exceeds maximum complexity' }] });
    const pkg = query(opts).includes('group/one') ? one : two;
    return reply(node(pkg, [blob('README.md', 'a', `# ${pkg.name}`)]));
  });
  await run([one, two], new Map(), noWait);
  assert.deepEqual(calls, Array(3).fill('https://gitlab.com/api/graphql'));
  assert.equal(one.readme?.text, '# one');
  assert.equal(two.readme?.text, '# two');
});

test('GitLab pagination failure preserves fresh files and deletions regardless of project order', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const calls: string[] = [];
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (query(opts).includes('after:"page2"')) return limited({ 'Retry-After': '3600' });
    const partial = node(project('paged'), [], {}, 'page2');
    return reply(partial, node(project('fresh'), [blob('README.md', 'a', '# New')]), node(project('deleted'), []));
  });
  for (const order of [
    ['paged', 'fresh', 'deleted'],
    ['fresh', 'deleted', 'paged'],
  ]) {
    const packages = order.map((name) => project(name));
    const old = ['paged', 'deleted'].map((name) => ({
      ...project(name),
      readme: { name: 'README.md', text: `# Old ${name}` },
    }));
    const previous = sourceCache(old);
    await run(packages, previous, noWait);
    assert.deepEqual(Object.fromEntries(packages.map((p) => [p.name, p.readme?.text])), {
      paged: '# Old paged',
      fresh: '# New',
      deleted: undefined,
    });
  }
  assert.equal(calls.length, 4);
});

test('GitLab fallback separates packages by repository, directory and name', async (t) => {
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => limited({ 'Retry-After': '3600' }));
  const member = (name: string, dir: string, repo = 'mono') => ({ ...project(repo, dir), name });
  const old = [member('first', 'lib/a'), member('second', 'lib/b'), member('third', 'lib/b')].map((p) => ({
    ...p,
    readme: { name: 'README.md', text: `# ${p.name}` },
    manifest: { name: `${p.name}.nimble`, text: `version = "${p.name}"` },
  }));
  const previous = sourceCache(old);
  const packages = [
    member('first', 'lib/a'),
    member('second', 'lib/b'),
    member('third', 'lib/b'),
    member('first', 'lib/b'),
    member('moved', 'lib/a'),
    member('first', 'lib/a', 'another'),
  ];
  await run(packages, previous, noWait);
  assert.deepEqual(
    packages.slice(0, 3),
    old.map((p) => ({ ...p, manifestLookupFailed: true })),
  );
  for (const pkg of packages.slice(3)) {
    assert.equal(pkg.readme, undefined);
    assert.equal(pkg.manifest, undefined);
  }
});

test('GitLab splits a batch when AbortSignal.timeout raises a native TimeoutError', async (t) => {
  const one = project('one'),
    two = project('two');
  const calls: string[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (calls.length === 1) {
      const signal = AbortSignal.timeout(0);
      await new Promise((resolve) => setTimeout(resolve, 1));
      signal.throwIfAborted();
    }
    const pkg = query(opts).includes('group/one') ? one : two;
    return reply(node(pkg, [blob('README.md', 'a', `# ${pkg.name}`)]));
  });
  await run([one, two], new Map(), noWait);
  assert.equal(calls.length, 3);
  assert.equal(one.readme?.text, '# one');
  assert.equal(two.readme?.text, '# two');
});

test('GitLab keeps successful split results when a later part is rate-limited', async (t) => {
  const packages = ['fresh', 'gone', 'deferred', 'later'].map((name) => project(name));
  const previous = sourceCache(
    packages.slice(1).map((p) => ({ ...p, readme: { name: 'README.md', text: `# Old ${p.name}` } })),
  );
  let requests = 0;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    requests++;
    if (requests === 1) throw new DOMException('timeout', 'TimeoutError');
    if (query(opts).includes('group/fresh')) return reply(node(packages[0], [blob('README.md', 'a', '# New')]));
    return limited({ 'Retry-After': '3600' });
  });
  await run(packages, previous, noWait);
  assert.equal(requests, 3);
  assert.deepEqual(
    packages.map((p) => p.readme?.text),
    ['# New', undefined, '# Old deferred', '# Old later'],
  );
});

test('GitLab isolates a repository error by response path without losing fresh files or restoring deletions', async (t) => {
  const failed = project('failed'),
    fresh = project('fresh'),
    deleted = project('deleted');
  const previous = sourceCache(
    [failed, deleted].map((p) => ({ ...p, readme: { name: 'README.md', text: `# Old ${p.name}` } })),
  );
  let calls = 0;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => {
    calls++;
    return Response.json({
      data: {
        p0: {
          nodes: [
            node(fresh, [blob('README.md', 'a', '# New')]),
            node(failed, [], { repository: null }),
            node(deleted, []),
          ],
        },
      },
      errors: [{ path: ['p0', 'nodes', 1, 'repository'], message: 'Repository lookup failed' }],
    });
  });
  await run([failed, fresh, deleted], previous, noWait);
  assert.deepEqual(
    [failed, fresh, deleted].map((p) => p.readme?.text),
    ['# Old failed', '# New', undefined],
  );
  assert.equal(calls, 1);
});

test('GitLab retries only the affected alias when a partial error cannot identify a project', async (t) => {
  const pkgs = Array.from({ length: 17 }, (_, i) => project(`demo${i}`));
  const calls: string[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (calls.length === 1)
      return Response.json({
        data: { p0: { nodes: [node(pkgs[0], [blob('README.md', 'a', '# Kept')])] }, p1: null },
        errors: [{ path: ['p1'], message: 'Group unavailable' }],
      });
    const pkg = calls.at(-1)?.includes('group/demo15') ? pkgs[15] : pkgs[16];
    return reply(node(pkg, [blob('README.md', 'b', `# ${pkg.name}`)]));
  });
  await run(pkgs, new Map(), noWait);
  assert.equal(calls.length, 3);
  assert(calls.slice(1).every((q) => !q.includes('group/demo0')));
  assert.deepEqual(
    [pkgs[0], pkgs[15], pkgs[16]].map((p) => p.readme?.text),
    ['# Kept', '# demo15', '# demo16'],
  );
});

test('GitLab splits a pathless partial error and stops at an unresolved singleton', async (t) => {
  const one = project('one'),
    two = project('two');
  const previous = sourceCache([{ ...one, readme: { name: 'README.md', text: '# Old' } }]);
  let calls = 0;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls++;
    if (query(opts).includes('group/one'))
      return Response.json({
        data: { p0: { nodes: [] } },
        errors: [{ message: 'Incomplete response' }],
      });
    return reply(node(two, [blob('README.md', 'b', '# Two')]));
  });
  await run([one, two], previous, noWait);
  assert.equal(calls, 3);
  assert.equal(one.readme?.text, '# Old');
  assert.equal(two.readme?.text, '# Two');
});

test('a null GitLab node does not invalidate identifiable siblings when retrying the missing project fails', async (t) => {
  const failed = project('failed'),
    fresh = project('fresh'),
    deleted = project('deleted');
  const previous = sourceCache(
    [failed, deleted].map((p) => ({ ...p, readme: { name: 'README.md', text: `# Old ${p.name}` } })),
  );
  const calls: string[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (calls.length > 1) return limited({ 'Retry-After': '3600' });
    return Response.json({
      data: { p0: { nodes: [node(fresh, [blob('README.md', 'a', '# New')]), null, node(deleted, [])] } },
      errors: [{ path: ['p0', 'nodes', 1, 'fullPath'], message: 'No path' }],
    });
  });
  await run([deleted, failed, fresh], previous, noWait);
  assert.deepEqual(
    [failed, fresh, deleted].map((p) => p.readme?.text),
    ['# Old failed', '# New', undefined],
  );
  assert.equal(calls.length, 2);
  assert.match(calls[1], /fullPaths:\["group\/failed"\]/);
});

test('GitLab keeps an authoritative tree when only the prefetched blob field failed', async (t) => {
  const pkg = project('demo');
  const previous = sourceCache([
    {
      name: pkg.name,
      url: pkg.url,
      readme: { name: 'README.md', text: '# Deleted' },
      manifest: { name: 'demo.nimble', text: 'old' },
    },
  ]);
  const calls: string[] = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
    calls.push(query(opts));
    if (calls.length > 1) return limited({ 'Retry-After': '3600' });
    const item = node(pkg, [blob('demo.nimble', 'a')]);
    const repository = { ...item.repository, blobs: null };
    return Response.json({
      data: { p0: { nodes: [{ ...item, repository }] } },
      errors: [{ path: ['p0', 'nodes', 0, 'repository', 'blobs'], message: 'File unavailable' }],
    });
  });
  await run([pkg], previous, noWait);
  assert.equal(pkg.readme, undefined);
  assert.equal(pkg.manifest?.text, 'old');
  assert.equal(calls.length, 2);
  assert.match(calls[1], /paths:\["demo.nimble"\]/);
});

test('GitLab keeps a verified file when another blob fails in a follow-up request', async (t) => {
  const pkg = project('demo');
  const previous = sourceCache([
    { ...pkg, readme: { name: 'README.md', text: '# Old' }, manifest: { name: 'demo.nimble', text: 'old' } },
  ]);
  const files = [blob('demo.nimble', 'a', 'fresh'), blob('README.md', 'b', null)];
  let calls = 0;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => {
    calls++;
    const item = node(pkg, files);
    if (calls === 1) {
      return reply({ ...item, repository: { tree: item.repository.tree } });
    }
    const repository = { blobs: item.repository.blobs };
    return Response.json({
      data: { p0: { nodes: [{ ...item, repository }] } },
      errors: [
        { path: ['p0', 'nodes', 0, 'repository', 'blobs', 'nodes', 1, 'rawTextBlob'], message: 'File unavailable' },
      ],
    });
  });
  await run([pkg], previous, noWait);
  assert.equal(calls, 2);
  assert.equal(pkg.manifest?.text, 'fresh');
  assert.equal(pkg.readme?.text, '# Old');
});

test('a failed GitLab tree or manifest lookup cannot record a weekly dependency loss', async (t) => {
  const app = project('app');
  const current = [{ name: 'lib' }, { ...app, manifest: { name: 'app.nimble', text: 'requires "lib"' } }];
  const sunday = await Effect.runPromise(prepareCatalog(current, '2026-12-27T00:00:00Z', undefined, false));
  t.mock.method(console, 'warn', () => {});
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () =>
    ++calls === 1 ? reply(node(app, [blob('app.nimble', 'a')])) : new Response(null, { status: 504 }),
  );
  await run([app], new Map(), noWait);
  assert.equal(calls, 2);
  assert.equal(app.manifest?.name, 'app.nimble');
  assert.equal(app.manifest?.text, undefined);
  const monday = await Effect.runPromise(
    prepareCatalog([{ name: 'lib' }, app], '2026-12-28T00:00:00Z', sunday.stats, false),
  );
  assert.deepEqual(monday.stats.packages?.lib.weekly, sunday.stats.packages?.lib.weekly);
  const unknown = project('app');
  await run([unknown], new Map(), noWait);
  assert.equal(unknown.manifest, undefined);
  const outage = await Effect.runPromise(
    prepareCatalog([{ name: 'lib' }, unknown], '2026-12-28T00:00:00Z', sunday.stats, false),
  );
  assert.deepEqual(outage.stats.packages?.lib.weekly, sunday.stats.packages?.lib.weekly);
});

test('GitLab distinguishes empty manifests from unavailable and oversized bodies', async (t) => {
  const projects = [project('missing'), project('big'), project('empty')];
  t.mock.method(globalThis, 'fetch', async () =>
    reply(
      node(projects[0], [blob('missing.nimble', 'a', null)]),
      node(projects[1], [blob('big.nimble', 'b', 'x'.repeat(maxBytes + 1))]),
      node(projects[2], [blob('empty.nimble', 'c', '')]),
    ),
  );
  await run(projects, new Map(), noWait);
  for (const p of projects) {
    assert.equal(p.manifest?.name, p.name + '.nimble');
    assert.equal(p.manifest?.text, p.name === 'empty' ? '' : undefined);
  }
});

test('a missing or mismatched GitLab blob cannot erase a known manifest or restore a deleted README', async (t) => {
  const missing = project('missing'),
    changed = project('changed'),
    gone = project('gone');
  const packages = [missing, changed, gone];
  const previous = sourceCache(
    packages.map((pkg) => ({
      ...pkg,
      manifest: { name: pkg.name + '.nimble', text: 'old' },
      readme: { name: 'README.md', text: 'deleted' },
    })),
  );
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () =>
    ++calls === 1
      ? reply(...packages.map((pkg) => node(pkg, [blob(pkg.name + '.nimble', 'a')])))
      : reply(
          node(missing, [], { repository: {} }),
          node(changed, [blob('changed.nimble', 'b', 'other')]),
          node(gone, [], { repository: null }),
        ),
  );
  await run(packages, previous, noWait);
  assert.equal(calls, 2);
  assert.deepEqual(
    packages.map((p) => p.manifest?.text),
    ['old', 'old', undefined],
  );
  assert(packages.every((p) => !p.readme));
});

test('invalid GitLab object IDs are isolated before saving the source snapshot', async (t) => {
  const pkg = project('demo');
  const previous = sourceCache([{ ...pkg, manifest: { name: 'demo.nimble', text: 'old' } }]);
  t.mock.method(globalThis, 'fetch', async () => reply(node(pkg, [blob('demo.nimble', 'x', 'bad')])));
  await run([pkg], previous, noWait);
  assert.equal(pkg.manifest?.text, 'old');
});

test('a rejected token is discarded permanently, including the next GitLab batch', async (t) => {
  const before = process.env.GITLAB_TOKEN;
  process.env.GITLAB_TOKEN = 'fake-token';
  t.after(() => {
    if (before == null) delete process.env.GITLAB_TOKEN;
    else process.env.GITLAB_TOKEN = before;
  });
  t.mock.method(console, 'warn', () => {});
  const auth: (string | undefined)[] = [];
  const client = Layer.succeed(Http, {
    get: (_, __, options) => {
      auth.push(options?.headers?.Authorization);
      return auth.length === 1
        ? Effect.fail(new HttpError({ message: 'Rejected', status: 401 }))
        : Effect.succeed('{"data":{"p0":{"nodes":[]}}}');
    },
  });
  const pkgs = [project('one'), project('two', 'lib')];
  await Effect.runPromise(Effect.provide(enrichRaw(pkgs, new Map(), noWait), client));
  assert.deepEqual(auth, ['Bearer fake-token', undefined, undefined]);
});

test('GitLab shares a 120 second retry budget across batches under TestClock', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const attempts: number[] = [];
  const client = Layer.succeed(Http, {
    get: () =>
      Effect.gen(function* () {
        attempts.push(yield* Clock.currentTimeMillis);
        if (attempts.length === 2) return '{"data":{"p0":{"nodes":[]}}}';
        return yield* new HttpError({
          message: 'Limited',
          status: 429,
          headers: new Headers({ 'Retry-After': attempts.length === 1 ? '80' : '41' }),
        });
      }),
  });
  const pkgs = [project('one'), project('two', 'lib')];
  const program = Effect.gen(function* () {
    const fiber = yield* Effect.forkChild(enrichRaw(pkgs, new Map()));
    yield* TestClock.adjust(121_000);
    yield* Fiber.join(fiber);
  });
  await Effect.runPromise(program.pipe(Effect.provide(client), Effect.provide(TestClock.layer())));
  assert.deepEqual(attempts, [0, 80_000, 80_650]);
});

test('interrupting the collector aborts the in-flight GitLab request', async (t) => {
  let aborted = false;
  const started = Promise.withResolvers<void>();
  t.mock.method(
    globalThis,
    'fetch',
    (_: string, { signal }: { signal: AbortSignal }) =>
      new Promise((_, reject) => {
        signal.addEventListener('abort', () => {
          aborted = true;
          reject(signal.reason);
        });
        started.resolve();
      }),
  );
  const fiber = Effect.runFork(Effect.provide(enrichRaw([project('demo')], new Map()), httpLive));
  await started.promise;
  await Effect.runPromise(Fiber.interrupt(fiber));
  assert.equal(aborted, true);
});

test('malformed GitLab data cannot erase a cached README or invalidate verified siblings', async (t) => {
  const one = project('one'),
    two = project('two');
  const previous = sourceCache([{ ...one, readme: { name: 'README.md', text: '# Old' } }]);
  t.mock.method(globalThis, 'fetch', async () =>
    reply(
      { fullPath: 'group/one', visibility: 'public', repository: { tree: 1 } },
      node(two, [blob('README.md', 'a', '# New')]),
    ),
  );
  await run([one, two], previous, noWait);
  assert.deepEqual([one.readme?.text, two.readme?.text], ['# Old', '# New']);
});

for (const status of [408, 413, 504]) {
  test(`GitLab splits HTTP ${status} responses even without explanatory text`, async (t) => {
    const one = project('one'),
      two = project('two');
    let calls = 0;
    t.mock.method(globalThis, 'fetch', async (_: string, opts: Options) => {
      calls++;
      if (calls === 1) return new Response(null, { status });
      const pkg = query(opts).includes('group/one') ? one : two;
      return reply(node(pkg, [blob('README.md', 'a', pkg.name)]));
    });
    await run([one, two], new Map(), noWait);
    assert.equal(calls, 3);
    assert.deepEqual([one.readme?.text, two.readme?.text], ['one', 'two']);
  });
}

test('GitLab falls back for an omitted requested tree while preserving confirmed deletions and fresh siblings', async (t) => {
  const missing = project('missing'),
    gone = project('gone'),
    empty = project('empty'),
    fresh = project('fresh');
  const previous = sourceCache(
    [missing, gone, empty].map((p) => ({ ...p, readme: { name: 'README.md', text: 'cached' } })),
  );
  t.mock.method(globalThis, 'fetch', async () =>
    reply(
      node(missing, [], { repository: {} }),
      node(gone, [], { repository: null }),
      node(empty, []),
      node(fresh, [blob('README.md', 'a', 'fresh')]),
    ),
  );
  const packages = [missing, gone, empty, fresh];
  await run(packages, previous, noWait);
  assert.deepEqual(
    packages.map((p) => p.readme?.text),
    ['cached', undefined, undefined, 'fresh'],
  );
});
