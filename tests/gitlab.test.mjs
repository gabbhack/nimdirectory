import test from 'node:test';
import assert from 'node:assert/strict';
import { enrichRaw, repository } from '../scripts/sources.mjs';

const project = (name, subdir = '') => {
  const url = `https://gitlab.com/group/${name}.git`;
  return { name, url, method: 'git', source: repository({ url, subdir }) };
};
const blob = (name, hex, text, prefix = '') => ({ path: prefix + name, oid: hex.repeat(40), rawTextBlob: text });
const node = (pkg, files, extra = {}) => ({
  fullPath: pkg.source.gitlab, visibility: 'public', maxAccessLevel: { integerValue: 0 },
  repository: {
    tree: { blobs: {
      nodes: files.map(f => ({ name: f.path.split('/').pop(), sha: f.oid })),
      pageInfo: { hasNextPage: false, endCursor: null },
    } },
    blobs: { nodes: files.filter(f => f.rawTextBlob !== undefined) },
  }, ...extra,
});
const reply = (...nodes) => Response.json({ data: { p0: { nodes } } });
const limited = headers => new Response(null, { status: 429, headers });
const noWait = async () => {};
const query = opts => JSON.parse(opts.body).query;

test('one GitLab request for 44 projects, matching by project path, filename and blob ID, not response order', async t => {
  const packages = Array.from({ length: 44 }, (_, i) => project(`demo${i}`));
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    calls.push({ url, opts });
    const nodes = packages.map((p, i) => node(p, [blob('README.md', 'a', `# ${i}`), blob(`${p.name}.nimble`, 'b', p.name)]));
    nodes[0].fullPath = 'Group/Demo0';
    nodes[1].visibility = 'private';
    nodes[2].repository = null;
    if (calls.length > 1) for (const n of nodes) if (n.repository) delete n.repository.blobs;
    return Response.json({ data: {
      p0: { nodes: nodes.slice(0, 15).reverse() },
      p1: { nodes: nodes.slice(15, 30).reverse() },
      p2: { nodes: nodes.slice(30).reverse() },
    } });
  });
  await enrichRaw(packages, new Map(), noWait);
  assert.equal(calls.length, 1);
  const { url, opts } = calls[0];
  assert.equal(url, 'https://gitlab.com/api/graphql');
  assert.equal(opts.redirect, 'error');
  assert.equal(opts.method, 'POST');
  assert.doesNotMatch(query(opts), /undefined/);
  assert.match(query(opts), /visibilityLevel:public/);
  assert.match(query(opts), /rawTextBlob/);
  for (const [i, p] of packages.entries()) {
    assert(query(opts).includes(`"${p.source.gitlab}"`));
    assert.equal(p.readme?.text, [1, 2].includes(i) ? undefined : `# ${i}`);
    assert.equal(p.manifest?.text, [1, 2].includes(i) ? undefined : p.name);
  }
  const warm = packages.map(p => project(p.name));
  await enrichRaw(warm, new Map(packages.map(p => [p.url, p])), noWait);
  assert.equal(calls.length, 2);
  assert.doesNotMatch(query(calls[1].opts), /rawTextBlob/);
  assert.deepEqual(warm, packages);
});

test('GitLab follows tree cursors, reuses matching IDs and fetches only changed files under a subdirectory', async t => {
  const pkg = project('demo', 'bindings/nim');
  const old = { ...pkg, manifest: blob('demo.nimble', '0'), readme: { oid: 'b'.repeat(40), text: '# Unchanged' } };
  const first = node(pkg, [blob('ReadMe.md', 'b')]);
  first.repository.tree.blobs.pageInfo = { hasNextPage: true, endCursor: 'page2' };
  const responses = [reply(first), reply(node(pkg, [blob('demo.nimble', 'a')])), reply(node(pkg, [
    blob('demo.nimble', 'a', 'wrong directory'), blob('demo.nimble', '0', 'old', 'bindings/nim/'),
    blob('demo.nimble', 'a', 'fresh', 'bindings/nim/'),
  ]))];
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (_, opts) => {
    calls.push(query(opts));
    return responses.shift();
  });
  await enrichRaw([pkg], new Map([[pkg.url, old]]), noWait);
  assert.equal(calls.length, 3);
  assert.match(calls[0], /tree\(path:"bindings\/nim"\)/);
  assert.match(calls[1], /after:"page2"/);
  assert.match(calls[2], /paths:\["bindings\/nim\/demo.nimble"\]/);
  assert.equal(pkg.manifest.text, 'fresh');
  assert.equal(pkg.readme.name, 'ReadMe.md');
  assert.equal(pkg.readme.text, '# Unchanged');
});

test('GitLab sends the optional key only to GraphQL and rechecks member access anonymously', async t => {
  const before = process.env.GITLAB_TOKEN;
  process.env.GITLAB_TOKEN = 'fake-read-token';
  t.after(() => {
    if (before == null) delete process.env.GITLAB_TOKEN;
    else process.env.GITLAB_TOKEN = before;
  });
  const pkg = project('demo');
  const url = 'https://codeberg.org/owner/demo';
  const other = { url, source: repository({ url }), name: 'demo', method: 'git' };
  const auth = [], otherAuth = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    if (url !== 'https://gitlab.com/api/graphql') {
      otherAuth.push(opts.headers.Authorization);
      return new Response('unrelated');
    }
    auth.push(opts.headers.Authorization);
    if (auth.length === 1) return reply(node(pkg, [blob('README.md', 'a', 'restricted')], { maxAccessLevel: { integerValue: 30 } }));
    return reply(node(pkg, [blob('README.md', 'b', 'public')]));
  });
  await enrichRaw([pkg, other], new Map(), noWait);
  assert.deepEqual(auth, ['Bearer fake-read-token', undefined]);
  assert.deepEqual(otherAuth, [undefined, undefined]);
  assert.equal(pkg.readme.text, 'public');
});

test('GitLab retries the same batch after a cooldown before starting the next one', async t => {
  const now = Date.parse('2026-01-01T00:00:00Z');
  t.mock.method(Date, 'now', () => now);
  t.mock.method(console, 'warn', () => {});
  const events = [];
  const responses = [
    limited({ 'Retry-After': '8' }),
    limited({ 'Retry-After': new Date(now + 12_000).toUTCString() }),
    reply(),
    limited({ 'RateLimit-Reset': String(now / 1000 + 15) }),
    reply(),
  ];
  t.mock.method(globalThis, 'fetch', async (_, opts) => {
    events.push(query(opts).includes('group/one') ? 'one' : 'two');
    return responses.shift();
  });
  await enrichRaw([project('one'), project('two', 'lib')], new Map(), async ms => events.push(ms));
  assert.deepEqual(events, ['one', 8000, 'one', 13000, 'one', 650, 'two', 16000, 'two']);
});

test('persistent 429s stop the GitLab queue, preserve fresh files and fall back only to cached sources', async t => {
  const first = project('one'), next = project('two', 'lib'), removed = project('gone');
  const old = { stars: 17, github: { id: 1 }, manifest: { text: 'old' }, readme: { text: '# Old' } };
  const previous = new Map([[first.url, old], [next.url, old], [removed.url, old]]);
  const calls = [], delays = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_, opts) => {
    calls.push(query(opts));
    if (calls.length === 1) return reply(node(first, [blob('one.nimble', 'a', 'fresh'), blob('readme.txt', 'b')]));
    return limited();
  });
  await enrichRaw([first, removed, next], previous, async ms => delays.push(ms));
  assert.equal(calls.length, 4);
  assert(!calls.some(q => q.includes('group/two')));
  assert.deepEqual(delays, [650, 5000, 10000]);
  assert.equal(first.manifest.text, 'fresh');
  assert.equal(first.readme.text, '# Old');
  assert.equal(next.manifest.text, 'old');
  assert.equal(next.github, undefined);
  assert.equal(next.stars, undefined);
  assert.equal(removed.readme, undefined);
  assert.equal(removed.manifest, undefined);
});

test('very long Retry-After skips GitLab rather than retrying early or blocking other forges', async t => {
  const other = { name: 'demo', url: 'https://codeberg.org/owner/demo', method: 'git' };
  other.source = repository(other);
  const requests = [], delays = [];
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.startsWith('https://codeberg.org/')) return new Response('from Codeberg');
    requests.push(url);
    return limited({ 'Retry-After': '3600' });
  });
  await enrichRaw([project('one'), project('two'), other], new Map(), async ms => delays.push(ms));
  assert.equal(requests.length, 1);
  assert.deepEqual(delays, []);
  assert.equal(other.readme.text, 'from Codeberg');
});

test('GitLab splits an oversized query without losing projects or falling back to raw URLs', async t => {
  const one = project('one'), two = project('two');
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    calls.push(url);
    if (calls.length === 1) return Response.json({ errors: [{ message: 'Query exceeds maximum complexity' }] });
    const pkg = query(opts).includes('group/one') ? one : two;
    return reply(node(pkg, [blob('README.md', 'a', `# ${pkg.name}`)]));
  });
  await enrichRaw([one, two], new Map(), noWait);
  assert.deepEqual(calls, Array(3).fill('https://gitlab.com/api/graphql'));
  assert.equal(one.readme.text, '# one');
  assert.equal(two.readme.text, '# two');
});
