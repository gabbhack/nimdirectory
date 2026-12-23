import test from 'node:test';
import assert from 'node:assert/strict';
import { consumers, retain, updatePackageHistory } from '../scripts/history.mjs';
import { collectDetails, summarize } from '../scripts/maintenance.mjs';
import { updateHistory } from '../scripts/statistics.mjs';

test('monthly gauges close at the last observation and downloads require complete months', () => {
  const leap = Array.from({ length: 29 }, (_, i) => [`2024-02-${String(i + 1).padStart(2, '0')}`, i, 2, i + 1]);
  const points = [['2024-01-31', 7, 9], ...leap, ['2024-03-01', 29, null, 30]];
  assert.deepEqual(retain({ points }, '2026-03-10'), {
    points: points.slice(-1), monthly: [['2024-01-31', 7, null, null], ['2024-02-29', 28, 58, 29]],
  });
});

test('release events survive truncated refreshes, with daily forks and weekly counts', () => {
  const github = { id: 1, count: 1, issues: 2, pulls: 3, releases: [{ tag: 'v1', date: '2026-01-01', files: {} }] };
  const p = { github, stars: 4, forks: 3 };
  const first = updateHistory([p], '2026-01-05');
  first.history[1].development = [['2026-01-05', 8, 4]];
  github.releases = [];
  github.pulls = 5;
  const second = updateHistory([p], '2026-01-10', first.history);
  const third = updateHistory([p], '2026-01-12', second.history);
  assert.deepEqual(third.history[1].points.at(-1), ['2026-01-12', 4, null, 3]);
  assert.deepEqual(third.history[1].weekly, [['2026-01-05', 2, 3], ['2026-01-12', 2, 5]]);
  assert.equal(third.history[1].releases[0].tag, 'v1');
  assert.deepEqual(third.history[1].development, first.history[1].development);
});

test('adoption excludes self and archives and deduplicates active repositories and owners independently', () => {
  const records = [[11, 'self'], [11, 'Self'], [12, 'SELF'], [13, 'a'], [13, 'a'], [14, 'A'], [15, 'b'], [0, 'c']];
  const packages = records.map(([repoId, owner], id) => ({ id, owner, activity: { repoId }, updated: '2026-01-20', archived: id === 6 }));
  const pkg = packages[0];
  pkg.dependents = packages.slice(1);
  const byId = new Map(packages.map(p => [p.id, p]));
  const read = () => consumers(pkg, byId, '2026-01-01', '2026-01-31');
  assert.deepEqual(read(), { active: 3, unknown: 1, external: 2, owners: 1 });
  pkg.owner = '';
  assert.equal(read().external, null);
});

test('versioned graph tracks changes and monthly snapshots without treating a missing manifest as a deletion', () => {
  const pkg = { id: '__proto__', hasManifest: true, owner: 'A', activity: { repoId: 7 }, nimony: true,
    nimMin: '2.0', tags: ['web'], dependents: [], dependencies: [{ id: 'nim', text: 'nim >= 2.0' }, { id: 'jsony', text: 'jsony' }] };
  const stats = { observed: 1, history: { 7: { details: { asOf: '2026-01-05', development: { commits365: 5, contributors: 3 } } } } };
  const record = day => updatePackageHistory({ packages: [pkg], byId: new Map(), stats, day });
  record('2026-01-05');
  record('2026-01-05');
  record('2026-01-06');
  pkg.dependencies = [];
  pkg.hasManifest = false;
  record('2026-01-07');
  pkg.hasManifest = true;
  record('2026-01-08');
  record('2026-02-01');
  assert.equal(stats.registry.length, 5);
  assert.equal(stats.compilers.length, 2);
  assert.equal(stats.categories.length, 2);
  assert.deepEqual(stats.history[7].development, [['2026-01-05', 5, 3]]);
  const row = stats.packages[pkg.id];
  assert.equal(row.nimonySince, '2026-01-05');
  assert.equal(row.weekly.length, 2);
  assert.deepEqual(row.graph, [['2026-01-05', ['jsony'], stats.method], ['2026-01-08', [], stats.method], ['2026-02-01', [], stats.method]]);
});

const connection = (...nodes) => ({ nodes, pageInfo: { hasNextPage: false } });
const day = '2026-01-31';
const commit = (date, id) => ({ committedDate: date + 'T12:00:00Z', author: { user: { id } } });
const thread = { createdAt: '2026-01-15T00:00:00Z', author: { login: 'opener' }, comments: connection(
  { createdAt: '2026-01-15T01:00:00Z', author: { login: 'opener' } },
  { createdAt: '2026-01-15T03:00:00Z', author: { login: 'peer' } }) };
function repo() {
  const count = { totalCount: 2 };
  return {
    visibility: 'PUBLIC', databaseId: 7, oldest: connection(thread), issues: connection(thread),
    closed: connection({ ...thread, closedAt: '2026-01-16T00:00:00Z' }), merged: connection(),
    pullRequests: connection(thread, { ...thread, comments: connection() }),
    defaultBranchRef: { target: { oid: 'head', month: count, quarter: count, year: count,
      history: connection(commit(day, 'A'), commit(day, 'B'), commit('2025-01-01', 'B')) } },
  };
}

test('count replies by other people and distinct contributors without retaining actor identifiers', () => {
  const item = repo();
  const result = summarize(item, day);
  assert.deepEqual(result.maintenance, { sampled: false, opened: 1, closed: 1, firstReplyHours: 3,
    closeHours: 24, mergeHours: null, replyRate: 0.5, oldestOpenDays: 16 });
  assert.deepEqual(result.development, { commits30: 2, commits90: 2, commits365: 2, sinceRelease: null,
    days: [[day, 2]], contributors: 2, newContributors: 1 });
  assert(!JSON.stringify(result).includes('peer'));
  item.pullRequests.nodes[1].comments.pageInfo.hasNextPage = true;
  item.defaultBranchRef.target.history.nodes = [];
  assert.equal(summarize(item, day).maintenance.replyRate, null);
  assert.equal(summarize(item, day).development.contributors, null);
});

test('pin commit pages to a public repository and keep the last successful aggregate on outage', async t => {
  const pkg = { source: { repo: 'team/lib' }, github: { id: 7, releases: [], commit: 'head' } };
  const history = { 7: {} };
  const data = repo();
  const more = repo();
  more.defaultBranchRef.target.history.nodes = data.defaultBranchRef.target.history.nodes.splice(1);
  data.defaultBranchRef.target.history.pageInfo = { hasNextPage: true, endCursor: 'cursor' };
  const calls = [];
  await collectDetails([pkg, pkg], history, day, async fields => {
    calls.push(fields);
    return { p0: calls.length === 1 ? data : more, rateLimit: { remaining: 500 } };
  });
  assert.equal(calls.length, 2);
  assert.equal(calls[0].length, 2);
  assert.match(calls[1][0], /after:"cursor"/);
  const saved = history[7].details;
  assert.equal(saved.development.contributors, 2);
  t.mock.method(console, 'warn', () => {});
  for (const lookup of [async () => { throw Error('quota'); }, async () => ({ p0: { ...repo(), visibility: 'PRIVATE' }, rateLimit: { remaining: 50 } })]) {
    await collectDetails([pkg], history, '2026-02-01', lookup);
    assert.equal(history[7].details, saved);
  }
});

test('quota interruption during pagination leaves the previous complete day intact and retryable', async () => {
  const pkg = { source: { repo: 'team/lib' }, github: { id: 7, releases: [], commit: 'head' } };
  const last = summarize(repo(), '2026-01-30');
  const history = { 7: { details: last } };
  const first = repo();
  first.defaultBranchRef.target.history = { nodes: [], pageInfo: { hasNextPage: true, endCursor: 'more' } };
  await collectDetails([pkg], history, day, async () => ({ p0: first, rateLimit: { remaining: 149 } }));
  assert.equal(history[7].details, last);
  await collectDetails([pkg], history, day, async () => ({ p0: repo(), rateLimit: { remaining: 500 } }));
  assert.equal(history[7].details.asOf, day);
  assert.equal(history[7].details.development.contributors, 2);
});
