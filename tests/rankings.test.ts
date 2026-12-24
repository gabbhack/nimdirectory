import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePackages } from '../scripts/packages.ts';
import { percent, rankings, releaseSplit } from '../scripts/rankings.ts';

test('rank packages once per repository and prefer uninterrupted download windows', () => {
  const rows = parsePackages([
    {
      name: 'tools',
      tags: ['Web', 'web'],
      stars: 8,
      updated: '2026-02-28',
      activity: {
        repoId: 42,
        created: '2026-02-01',
        downloads: 1100,
        releases: [
          { tag: 'v1', date: '2025-12-01', downloads: 1000 },
          { tag: 'v2', date: '2025-12-02', downloads: 90 },
          { tag: 'test', date: '2026-02-01', downloads: 10, prerelease: true },
        ],
      },
    },
    { name: 'toolsExtra', activity: { repoId: 42, downloads: 1100 } },
    { name: 'oldname', alias: 'tools' },
    {
      name: 'app',
      requires: ['tools', 'oldname >= 1.0'],
      stars: 7,
      activity: { repoId: 7, created: '2026-02-22', downloads: 0 },
    },
  ]);
  const run = () => rankings(rows, '2026-03-01');
  const first = run();
  assert.deepEqual(
    [first.repositories, first.links, first.consumers, first.dependencies, first.downloads],
    [2, 1, 1, 1, 1100],
  );
  assert.equal(first.tags[0].value, '1');
  assert.equal(first.boards[0].id, 'recent');
  assert.equal(first.boards[0].entries[0].value, '100');
  assert.equal(first.boards[1].entries[0].name, 'app');
  assert.equal(first.boards[2].entries[0].url, '/pkg/tools.html#used-by');
  Object.assign(rows[0].activity, { starChange7: 3, downloads7: 19 });
  assert.deepEqual(
    run()
      .boards.slice(0, 2)
      .map((b) => b.id),
    ['week', 'gains'],
  );
  rows[0].activity.downloads30 = 32;
  assert.equal(run().boards[0].id, 'month');
});

test('missing counters stay unknown and small release shares remain visible', () => {
  const [p] = parsePackages([{ name: 'unknown', stars: -1, activity: { downloads: -1 } }]);
  assert.equal(p.stars, null);
  assert.equal(p.activity.downloads, null);
  assert.equal(percent(null, 200), '—');
  assert.equal(percent(50, 160), '31.2%');
  assert.equal(percent(1, 2000), '<0.1%');
  assert.deepEqual(releaseSplit({ downloads: 0, releases: [] }), []);
  const parts = releaseSplit({
    downloads: 100,
    releases: [5, 60, 25, 10].map((downloads, i) => ({ tag: 'abcd'[i], date: '2026-01-01', downloads })),
  });
  assert.deepEqual(
    parts.map((p) => p.label),
    ['b', 'c', 'Other versions'],
  );
  assert.equal(parts[2].share, '15.0%');
});
