import test from 'node:test';
import assert from 'node:assert/strict';
import { type SourcePackage, enrichBatch, includeSource, repository, sourceCache } from '../scripts/sources.ts';
import { decodeGraph, githubFailure } from '../scripts/source-schema.ts';

test('GitHub keeps partial lookups and classifies actionable errors before falling back to CLI text', () => {
  const data = { p0: { name: 'live' }, p1: null };
  const missing = { type: 'NOT_FOUND', message: 'deleted' };
  assert.deepEqual(decodeGraph(JSON.stringify({ data, errors: [missing] })), data);
  const mixed = [{ message: 'failed' }, { type: 'MAX_NODE_LIMIT_EXCEEDED', message: 'too many nodes' }];
  assert.throws(
    () => decodeGraph(JSON.stringify({ data, errors: mixed })),
    (e) => githubFailure(e) === 'split',
  );
  const limited = [...mixed, { type: 'RATE_LIMITED', message: 'wait' }];
  assert.throws(
    () => decodeGraph(JSON.stringify({ data, errors: limited })),
    (e) => githubFailure(e) === 'limit',
  );
  for (const [type, message, action] of [
    ['RATE_LIMITED', 'try again later', 'limit'],
    ['MAX_NODE_LIMIT_EXCEEDED', 'quota exceeded', 'split'],
    ['FORBIDDEN', 'resource limits', undefined],
    ['FORBIDDEN', 'API rate limit exceeded', undefined],
    [undefined, 'Could not resolve repository team/quotations', undefined],
    [undefined, 'Could not resolve repository team/quota', undefined],
    [undefined, 'Could not resolve repository quota/project', undefined],
    [undefined, 'API quota exhausted', 'limit'],
    [undefined, 'Your API quota has been exceeded.', 'limit'],
    [undefined, 'You have exceeded your quota', 'limit'],
    [undefined, 'query timed out', 'split'],
  ]) {
    assert.throws(
      () => decodeGraph(JSON.stringify({ data, errors: [missing, { type, message }] })),
      (error) => {
        assert.equal(githubFailure(error), action);
        return true;
      },
    );
  }
  assert.equal(githubFailure(new Error('API rate limit exceeded')), 'limit');
  assert.equal(githubFailure(new Error('unexpected CLI failure')), undefined);
  for (const response of [
    { message: 'API rate limit exceeded' },
    { data, errors: mixed, message: 'API rate limit exceeded' },
    { errors: [{ message: 'failed' }, { message: 'API rate limit exceeded' }] },
  ]) {
    assert.throws(
      () => decodeGraph(JSON.stringify(response)),
      (e) => githubFailure(e) === 'limit',
    );
  }
});

const packages = (n: number): SourcePackage[] =>
  Array.from({ length: n }, (_, i) => {
    const url = `https://github.com/team/lib${i}`;
    return { name: `lib${i}`, url, source: repository({ url }) };
  });
const file = (id: number) => ({ name: 'README.md', type: 'blob', oid: id.toString(16).padStart(40, '0') });
const meta = (id: number) => ({
  visibility: 'PUBLIC',
  databaseId: id,
  nameWithOwner: `team/lib${id}`,
  createdAt: '2026-01-01',
  issues: { totalCount: 0 },
  pullRequests: { totalCount: 0 },
  stargazerCount: id,
  forkCount: 0,
  isArchived: false,
  releases: { nodes: [], totalCount: 0, pageInfo: { hasNextPage: false, endCursor: '' } },
  tree: { entries: [file(id)] },
});
const contents = (id: number) => ({
  visibility: 'PUBLIC',
  databaseId: id,
  readme: { oid: file(id).oid, text: `# lib${id}` },
});

test('a fresh archive flag disqualifies a recovered topic project but keeps registered packages', async () => {
  const rows = packages(2);
  rows[0].unlisted = true;
  const archived = (id: number) => ({
    ...meta(id),
    isArchived: true,
    tree: { entries: [{ ...file(id), name: `lib${id}.nimble` }] },
  });
  const previous = sourceCache(rows.map((p, i) => ({ ...p, manifest: { ...file(i), text: 'version = "1"' } })));
  await enrichBatch(rows, previous, async () => ({ p0: archived(0), p1: archived(1) }));
  assert.equal(rows[0].manifest, undefined);
  assert.equal(rows[1].manifest?.text, 'version = "1"');
});

test('GitHub reads a few changed blobs in the next metadata query, keeping fresh stats and flushing the final batch', async () => {
  const pkgs = packages(31);
  const previous = sourceCache(
    pkgs.slice(1, 30).map((p, i) => ({ ...p, stars: 500, readme: { ...file(i + 1), text: 'cached' } })),
  );
  const calls: string[][] = [];
  await enrichBatch(pkgs, previous, async (fields) => {
    calls.push(fields);
    if (calls.length === 1) return Object.fromEntries(fields.map((_, i) => [`p${i}`, meta(i)]));
    if (calls.length === 2) return { pfile0: contents(0), p0: meta(30) };
    return { pfile0: contents(30) };
  });
  assert.deepEqual(
    calls.map((c) => c.length),
    [30, 2, 1],
  );
  assert.match(calls[1][0], /p0:repository\(owner:"team",name:"lib30"\)/);
  assert.match(calls[1][1], /pfile0:repository\(owner:"team",name:"lib0"\)/);
  assert(calls[2][0].includes(`object(oid:"${file(30).oid}")`));
  assert.equal(pkgs[0].readme?.text, '# lib0');
  assert.equal(pkgs[1].readme?.text, 'cached');
  assert.equal(pkgs[1].stars, 1);
  assert.equal(pkgs[30].readme?.text, '# lib30');
});

test('only a verified public project keeps its listed manifest when the body is unavailable', async () => {
  const rows = packages(6).map((p) => ({ ...p, unlisted: true }));
  const entries = (i: number) => [{ ...file(i), name: `lib${i}.nimble` }];
  const data = Object.fromEntries(
    rows.map((_, i) => [`p${i}`, { ...meta(i), tree: { entries: i === 5 ? [] : entries(i) } }]),
  );
  await enrichBatch(rows, new Map(), async (fields) =>
    fields[0].startsWith('p0:')
      ? data
      : {
          pfile0: { ...contents(0), manifest: null },
          pfile1: { ...contents(1), visibility: 'PRIVATE' },
          pfile2: { ...contents(2), databaseId: 99 },
          pfile3: null,
          pfile4: { ...contents(4), manifest: { oid: file(4).oid, text: '' } },
        },
  );
  assert.deepEqual(rows.filter(includeSource), [rows[0], rows[4]]);
  assert.equal(rows[0].manifest?.name, 'lib0.nimble');
  assert.equal(rows[0].manifest?.text, undefined);
  assert.equal(rows[4].manifest?.text, '');
  assert(includeSource({ name: 'registered' }));
});

test('GitHub isolates a cold file batch and rejects private, moved, mismatched and truncated results', async () => {
  const pkgs = packages(31);
  const calls: number[] = [];
  await enrichBatch(pkgs, new Map(), async (fields) => {
    calls.push(fields.length);
    if (calls.length === 1) return Object.fromEntries(fields.map((_, i) => [`p${i}`, meta(i)]));
    if (calls.length === 3) return { p0: null };
    return {
      ...Object.fromEntries(Array.from({ length: 30 }, (_, j) => [`pfile${j}`, null])),
      pfile0: { ...contents(0), visibility: 'PRIVATE' },
      pfile1: { ...contents(1), databaseId: 99 },
      pfile2: { ...contents(2), readme: contents(3).readme },
      pfile3: { ...contents(3), readme: { ...contents(3).readme, isTruncated: true } },
      pfile4: contents(4),
    };
  });
  assert.deepEqual(calls, [30, 30, 1]);
  assert(pkgs.slice(0, 4).every((p) => p.readme && p.readme.text === undefined));
  assert.equal(pkgs[4].readme?.text, '# lib4');
});

test('GitHub rejects malformed counters and missing aliases without turning them into empty projects', async () => {
  for (const value of [{ ...meta(1), forkCount: -1 }, { ...meta(1), stargazerCount: null }, undefined]) {
    const pkgs = packages(1);
    await assert.rejects(enrichBatch(pkgs, new Map(), async () => ({ p0: value })));
    assert.equal(pkgs[0].github, undefined);
  }
  const pkgs = packages(1);
  await enrichBatch(pkgs, new Map(), async () => ({ p0: null }));
  assert.equal(pkgs[0].github, undefined);
});

test('GitHub ignores unrelated tree names and accepts both Git object hash lengths', async () => {
  const pkg = packages(1);
  const object = { ...file(7), oid: '0'.repeat(64) };
  await enrichBatch(pkg, new Map(), async (fields) =>
    fields[0].startsWith('p0:')
      ? { p0: { ...meta(7), tree: { entries: [{ ...file(3), name: 'other файл' }, object] } } }
      : { pfile0: { ...contents(7), readme: { oid: object.oid, text: '# New' } } },
  );
  assert.equal(pkg[0].readme?.text, '# New');
});

test('GitHub distinguishes omitted tree and requested blob fields from confirmed absence', async () => {
  await assert.rejects(enrichBatch(packages(1), new Map(), async () => ({ p0: { ...meta(1), tree: undefined } })));
  await enrichBatch(packages(1), new Map(), async () => ({ p0: { ...meta(1), tree: null } }));
  for (const pfile0 of [undefined, { ...contents(1), readme: undefined }]) {
    await assert.rejects(
      enrichBatch(packages(1), new Map(), async (fields) =>
        fields[0].startsWith('p0:') ? { p0: meta(1) } : { pfile0 },
      ),
    );
  }
  for (const pfile0 of [null, { ...contents(1), readme: null }]) {
    await enrichBatch(packages(1), new Map(), async (fields) =>
      fields[0].startsWith('p0:') ? { p0: meta(1) } : { pfile0 },
    );
  }
});
