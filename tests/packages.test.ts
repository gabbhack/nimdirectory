import assert from 'node:assert/strict';
import test from 'node:test';
import { packageId, parseDependency, parsePackages, searchRecord } from '../scripts/packages.ts';

test('chained aliases and qualified URLs resolve once, excluding cycles, ambiguous roots and the compiler', () => {
  const [lib, , , nim, consumer] = parsePackages([
    { name: 'old', alias: 'middle' },
    { name: 'middle', alias: 'new_lib' },
    { name: 'loop', alias: 'cycle' },
    { name: 'cycle', alias: 'loop' },
    { name: 'new_lib', url: 'https://github.com/team/lib', registryUrl: 'https://github.com/old/lib' },
    { name: 'one', url: 'https://github.com/org/shared', subdir: 'one/' },
    { name: 'two', url: 'https://github.com/org/shared', subdir: 'two/' },
    { name: 'nim' },
    {
      name: 'test',
      requires: [
        'old>=0.1',
        'https://github.com/old/lib.git#head',
        'newlib==1.0',
        'https://github.com/org/shared.git?subdir=two',
        'https://github.com/org/shared',
        'loop',
        'nim >= 1',
      ],
    },
  ]);
  assert.deepEqual(lib.aliases, ['old', 'middle']);
  assert.deepEqual(lib.dependents, [{ id: 'test', text: 'test' }]);
  assert.deepEqual(
    consumer.dependencies.map((d) => d.id),
    ['new_lib', 'new_lib', 'new_lib', 'two', '', '', 'nim'],
  );
  assert.equal(nim.dependents.length, 0);
  assert.deepEqual([consumer.declaredDirect, consumer.resolvedDirect, consumer.unresolvedDirect], [4, 2, 2]);
  assert.deepEqual(searchRecord(lib).aliases, lib.aliases);
  assert(!('dependencies' in searchRecord(consumer)));
});

test('GitHub shorthand uses owner and path without guessing a same-name or shared repository', () => {
  const raw = 'gh:elcritch/figdraw#fed7512 [siwin]';
  assert.deepEqual(parseDependency(raw), {
    raw,
    kind: 'github',
    name: 'gh:elcritch/figdraw',
    constraint: '#fed7512 [siwin]',
    id: '',
    text: raw,
  });
  const shared = 'https://github.com/a/shared';
  const rows = parsePackages([
    { name: 'figdraw', url: 'https://github.com/ELCRITCH/figdraw' },
    { name: 'shared', url: shared },
    { name: 'another', url: shared },
    { name: 'merenda', requires: [raw, 'figdraw >= 1', 'gh:wrong/figdraw', 'gh:a/shared', 'Nim >= 2'] },
  ]);
  assert.deepEqual(
    rows[3].dependencies.map((d) => d.resolvedId),
    ['figdraw', 'figdraw', undefined, undefined, undefined],
  );
  assert.equal(rows[3].declaredDirect, 3);
  assert.equal(rows[3].unresolvedDirect, 2);
  assert.equal(rows[3].dependencies.at(-1)?.kind, 'compiler');
  assert.equal(rows[0].dependents.length, 1);
});

test('pnak keeps transitive unpinned same-owner siblings separate from registered names and deduplicates cycles', () => {
  const member = (name: string, requires: string[]) => ({
    name,
    requires,
    owner: 'team',
    nimony: true,
    unlisted: true,
    pnakUrl: 'https://github.com/team/' + name,
  });
  const [root] = parsePackages([
    member('root', ['child', 'pinned >= 2']),
    member('child', ['leaf']),
    member('leaf', ['root']),
    member('pinned', []),
    { name: 'child' },
  ]);
  assert.equal(root.dependencies[0].id, 'nimony~team~child');
  assert.deepEqual(
    root.pnakRequirements,
    ['root', 'child', 'leaf'].map((name) => `requires "https://github.com/team/${name}"`),
  );
  assert.throws(() => packageId({ name: '../traversal' }), /Invalid package/);
  assert.throws(() => packageId({ name: 'good', unlisted: true, owner: '../bad' }), /Invalid owner/);
  assert.throws(() => parsePackages([{ name: 'dup' }, { name: 'dup' }]), /Duplicate/);
});

test('exact names, alias targets and subdirectories survive normalized collisions in either order', () => {
  const url = 'https://github.com/org/shared';
  const records = [
    { name: 'Lib', url, subdir: 'Foo/' },
    { name: 'lib', url, subdir: 'foo/' },
    { name: 'Old', alias: 'Lib' },
    { name: 'old', alias: 'lib' },
    { name: 'chain', alias: 'Old' },
    {
      name: 'app',
      requires: [
        'Lib',
        'lib',
        'LIB',
        'Old',
        'old',
        'OLD',
        'chain',
        url + '?subdir=Foo',
        url + '?subdir=foo',
        url + '?subdir=FOO',
      ],
    },
  ];
  for (const input of [records, records.toReversed()]) {
    const packages = parsePackages(input);
    assert.deepEqual(
      packages.find((p) => p.id === 'app')?.dependencies.map((dep) => dep.id),
      ['Lib', 'lib', '', 'Lib', 'lib', '', 'Lib', 'Lib', 'lib', ''],
    );
    assert.deepEqual(packages.find((p) => p.id === 'Lib')?.aliases.sort(), ['Old', 'chain']);
    assert.deepEqual(packages.find((p) => p.id === 'lib')?.aliases, ['old']);
  }
});
