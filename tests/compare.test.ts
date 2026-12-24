import assert from 'node:assert/strict';
import test from 'node:test';
import { recommendations } from '../scripts/compare.ts';
import { dependencyGraph, footprint, trend, type Series, type metrics } from '../src/browser/compare-data.ts';

type Fixture = Parameters<typeof dependencyGraph>[0][number] & Parameters<typeof recommendations>[0][number];

function pkg(
  id: string,
  ids: (string | Fixture['dependencies'][number])[] = [],
  fields: Partial<Fixture> = {},
): Fixture {
  const dependencies = ids.map((value) => {
    const dep = typeof value === 'string' ? { id: value, text: value } : value;
    return /^nim\b/i.test(dep.text) || dep.id === 'nim' ? { ...dep, kind: 'compiler' } : dep;
  });
  return { id, name: id, tags: [], hasManifest: true, dependencies, ...fields };
}

test('footprints count a shared subtree once, including a longer path and multiple constraints', () => {
  const graph = dependencyGraph([
    pkg('app', [
      'leaf',
      'via',
      { id: 'via', text: 'alias >= 2' },
      { text: 'Nim >= 2' },
      { id: 'nim', text: 'compiler#head' },
    ]),
    pkg('nim'),
    pkg('via', ['lib', { text: 'missing < 3' }]),
    pkg('other', ['via']),
    pkg('lib', ['leaf'], { archived: true }),
    pkg('leaf', [], { hasManifest: false, missingRepo: 'org/gone' }),
  ]);
  const deps = footprint(graph, 'app');
  assert.equal(deps.direct, 2);
  assert.deepEqual(graph.get('nim')?.usedBy, []);
  assert.equal(deps.transitive, 1);
  assert.equal(deps.depth, 3);
  assert.deepEqual(deps.archived, ['lib']);
  assert.deepEqual(deps.unknown, ['leaf']);
  assert.deepEqual([...deps.unresolved], ['missing < 3']);
  assert.deepEqual([...deps.missing], ['org/gone']);
  const consumers = footprint(graph, 'leaf', 'usedBy');
  assert.equal(consumers.direct, 2);
  assert.equal(consumers.transitive, 2);
  assert.equal(consumers.depth, 3);
  assert.deepEqual(graph.get('via')?.usedBy, [
    ['app', 'via'],
    ['app', 'alias >= 2'],
    ['other', 'via'],
  ]);
});

test('cycles are reported in both directions without counting the root', () => {
  const graph = dependencyGraph([pkg('a', ['b']), pkg('b', ['c']), pkg('c', ['a'])]);
  for (const direction of ['requires', 'usedBy'] as const) {
    const row = footprint(graph, 'a', direction);
    assert.deepEqual(row.all, new Set(['b', 'c']));
    assert.equal(row.depth, null);
    assert.deepEqual(row.cycles, [direction === 'requires' ? ['a', 'b', 'c', 'a'] : ['a', 'c', 'b', 'a']]);
  }
});

test('recommendations use specific shared features, exclude archived alternatives and escape labels', () => {
  const packages = [
    pkg('old', ['util'], { archived: true, author: 'A', tags: ['<web>'], symbols: [{ name: 'serve_http' }] }),
    pkg('new', [], { tags: ['<web>'] }),
    pkg('dead', [], { archived: true, tags: ['<web>'] }),
    pkg('other', [], { author: 'A' }),
    pkg('util'),
    pkg('sibling', ['util']),
    pkg('similar', [], { symbols: [{ name: 'serveHttp' }] }),
    pkg('pair'),
    pkg('uses', ['old', 'pair', 'pair']),
    pkg('uses2', ['old', 'pair']),
  ];
  const render = recommendations(
    packages,
    dependencyGraph(packages),
    new Map(packages.map((p) => [p.id, p])),
    '2026-01-01',
  );
  const { html, alternatives } = render(Object.freeze(packages[0]));
  assert.deepEqual(alternatives, [{ id: 'new', reason: '#<web>' }]);
  assert.match(html, /Alternatives to old.*new\.html.*#&lt;web&gt;/);
  assert.match(html, /Frequently used together.*pair\.html.*2 shared consumers/);
  assert.match(html, /Similar libraries.*similar\.html/);
  assert.match(html, /Related packages.*sibling\.html/);
  assert.match(html, /Other projects by this author.*other\.html/);
  assert.doesNotMatch(html, /dead\.html|old\.html|<web>/);
});

test('Nim Trends preserves missing values, method boundaries, net losses and the actual sample dates', () => {
  const data: Series = {
    points: [
      ['2025-01-02', 3, 5],
      ['2026-01-01', 10, null],
      ['2026-01-04', 8, 0],
    ],
    monthly: [['2022-10-30', 4, 12]],
    weekly: [
      ['2025-12-29', 2, 1, 0, 1],
      ['2026-01-05', 4, 3, 1, 2],
    ],
    releases: ['2026-01-01', '2026-01-02', '2024-01-01', '2026-01-12'],
    development: [
      ['2026-01-01', 47, null],
      ['2026-01-05', 48, 3],
    ],
    issues: [
      ['2026-01-01', 0],
      ['2026-01-05', null],
    ],
  };
  const series = (metric: keyof typeof metrics, period = '1y') => trend(data, metric, period, '2026-01-05');
  assert.deepEqual(series('growth'), [
    ['2026-01-01', 0],
    ['2026-01-04', -2],
  ]);
  assert.deepEqual(series('stars', '5y')[0], ['2022-10-30', 4]);
  assert.deepEqual(series('stars', '3y')[0], ['2025-01-02', 3]);
  assert.deepEqual(series('downloads'), [['2026-01-04', 0]]);
  assert.deepEqual(series('releases', 'all'), [
    ['2024-01', 1],
    ['2026-01', 2],
  ]);
  assert.deepEqual(series('active'), [
    ['2025-12-29', 1, 1],
    ['2026-01-05', 3, 2],
  ]);
  assert.deepEqual(series('dependents'), [
    ['2025-12-29', 2, 1],
    ['2026-01-05', 4, 2],
  ]);
  assert.deepEqual(series('contributors'), [['2026-01-05', 3]]);
  assert.deepEqual(series('commits'), [
    ['2026-01-01', 47],
    ['2026-01-05', 48],
  ]);
  assert.deepEqual(series('issues'), [['2026-01-01', 0]]);
  data.points.pop();
  assert.deepEqual(series('growth'), []);
});

test('asset totals never compare an incomplete month with complete monthly history', () => {
  const data: Series = {
    weekly: [],
    development: [],
    releases: [],
    issues: [],
    monthly: [
      ['2021-08-31', 1, 97],
      ['2021-09-30', 2, null],
    ],
    points: Array.from({ length: 29 }, (_, i) => [`2024-02-${String(i + 1).padStart(2, '0')}`, 0, 2]),
  };
  const monthly = () => trend(data, 'downloads', 'all', '2026-01-01', true);
  assert.deepEqual(monthly(), [
    ['2021-08', 97],
    ['2024-02', 58],
  ]);
  assert.deepEqual(trend(data, 'downloads', '3y', '2024-08-01', true), monthly());
  assert.deepEqual(trend(data, 'downloads', '3y', '2024-08-02', true), [['2024-02', 58]]);
  data.points[2][2] = null;
  assert.deepEqual(monthly(), [['2021-08', 97]]);
});
