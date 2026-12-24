import assert from 'node:assert/strict';
import test from 'node:test';
import { followIndex } from '../scripts/follow.ts';
import { changes, forget, mergeLibrary, readLibrary, visit } from '../src/browser/follow-data.ts';

test('following index keeps exact package identities and only update fields', () => {
  const packages = [
    { id: 'canvas', version: '2', stable: 'v1', updated: '2026-03-01', commit: 'a', readme: '...', stars: 4 },
    { id: 'nimony~other~canvas', version: '', latestTag: 'v2', prerelease: 'v3-rc' },
    { id: '__proto__', commit: '' },
  ];
  assert.deepEqual(followIndex(packages), {
    canvas: { version: '2', stable: 'v1', updated: '2026-03-01', commit: 'a' },
    'nimony~other~canvas': { latestTag: 'v2', prerelease: 'v3-rc' },
    ['__proto__']: {},
  });
});

test('updates distinguish development, published versions, tags and same-day commits', () => {
  const seen = { stable: 'v1', version: '2', commit: 'a', updated: '2026-03-01' };
  assert.deepEqual(changes(seen, seen), []);
  assert.deepEqual(changes(seen, { stable: 'v2', latestTag: 'v2', version: '3', commit: 'b', updated: seen.updated }), [
    'Release v1 → v2',
    'Dev 2 → 3',
    'New commits',
  ]);
  assert.deepEqual(changes(seen, { prerelease: 'v2-rc', latestTag: 'head', updated: '2026-03-02' }), [
    'Pre-release v2-rc',
    'Tag head',
    'New commits',
  ]);
  assert.deepEqual(changes(seen, {}), []);
  assert.deepEqual(changes(seen, undefined), []);
  assert.deepEqual(changes({}, { commit: 'a' }), ['Commit data available']);
});

test('import merges memberships without resetting local snapshots or browsing history', () => {
  const local = readLibrary({
    version: 1,
    following: { canvas: { stable: 'v1' } },
    collections: { Web: ['canvas'] },
    recent: ['canvas'],
  });
  const backup = readLibrary({
    version: 1,
    following: { canvas: { stable: 'v2' }, jsony: {} },
    collections: { Web: ['canvas', 'jsony'], Other: ['jsony'] },
    recent: ['jsony'],
  });
  mergeLibrary(local, backup);
  mergeLibrary(local, backup);
  assert.equal(local.following.canvas.stable, 'v1');
  assert.deepEqual(local.collections.Web, ['canvas', 'jsony']);
  assert.deepEqual(local.recent, ['canvas']);
  forget(local, 'jsony');
  assert.deepEqual(local.collections.Web, ['canvas']);
  assert.deepEqual(local.collections.Other, []);
  assert.deepEqual(Object.keys(local.following), ['canvas']);
});

test('unsafe links, partial backups, dangling memberships and invalid metadata are rejected', () => {
  const valid = { version: 1, following: { canvas: {} }, collections: {} };
  for (const patch of [
    { version: 2 },
    { following: null },
    { following: [] },
    { collections: null },
    { following: { '../x': {} } },
    { following: { 'nimony~x~': {} } },
    { following: { 'x?': {} } },
    { following: { canvas: { url: 'https://other.invalid' } } },
    { following: { canvas: { stable: [] } } },
    { collections: { Web: ['missing'] } },
    { collections: { Web: ['canvas', 'canvas'] } },
    { collections: { ' ': [] } },
    { recent: ['../x'] },
  ])
    assert.throws(() => readLibrary({ ...valid, ...patch }));
});

test('prototype names round trip without shadowing package IDs or collection names', () => {
  const data = readLibrary(
    JSON.parse(
      '{"version":1,"following":{"__proto__":{},"constructor":{}},"collections":{"__proto__":["constructor"]}}',
    ),
  );
  const empty = readLibrary({ version: 1, following: {}, collections: {} });
  mergeLibrary(empty, data);
  assert.deepEqual(readLibrary(JSON.parse(JSON.stringify(empty))), data);
  assert.equal(Object.getPrototypeOf(empty.following), null);
  assert.equal(Object.getPrototypeOf(empty.collections), null);
});

test('recent views are distinct, most recent first and bounded', () => {
  let recent: string[] = [];
  for (let i = 0; i < 30; i++) recent = visit(recent, 'p' + i);
  recent = visit(recent, 'p20');
  assert.equal(recent.length, 20);
  assert.equal(new Set(recent).size, 20);
  assert.deepEqual(recent.slice(0, 3), ['p20', 'p29', 'p28']);
  assert.equal(recent.at(-1), 'p10');
});
