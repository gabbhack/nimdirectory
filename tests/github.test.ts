import test from 'node:test';
import assert from 'node:assert/strict';
import { Effect } from 'effect';
import type { Stats } from '../scripts/history.ts';
import { prepareCatalog } from '../scripts/prepare.ts';
import {
  type SourcePackage,
  decodeSources,
  enrichBatch,
  includeSource,
  repository,
  sourceCache,
} from '../scripts/sources.ts';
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
const listing = (entries: ReturnType<typeof file>[] = []) => ({ __typename: 'Tree', entries });
const head = (id: number, tree?: unknown) => ({ target: { oid: file(id).oid, committedDate: '2026-12-01', tree } });
const treeReply = (databaseId: number, tree: unknown) => ({ visibility: 'PUBLIC', databaseId, tree });
const meta = (id: number, defaultBranchRef = head(id, listing([file(id)]))) => ({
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
  defaultBranchRef,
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
    defaultBranchRef: head(id, listing([{ ...file(id), name: `lib${id}.nimble` }])),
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
  const data = Object.fromEntries(rows.map((_, i) => [`p${i}`, meta(i, head(i, listing(i === 5 ? [] : entries(i))))]));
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
      ? { p0: meta(7, head(7, listing([{ ...file(3), name: 'other файл' }, object]))) }
      : { pfile0: { ...contents(7), readme: { oid: object.oid, text: '# New' } } },
  );
  assert.equal(pkg[0].readme?.text, '# New');
});

test('GitHub distinguishes missing response fields from unavailable trees and blobs', async () => {
  for (const tree of [undefined, {}, { entries: [] }, { __typename: 'Tree' }, { __typename: 'Tree', entries: null }]) {
    await assert.rejects(enrichBatch(packages(1), new Map(), async () => ({ p0: meta(1, head(1, tree)) })));
  }
  const rows = packages(1);
  await enrichBatch(rows, new Map(), async () => ({ p0: meta(1, head(1, null)) }));
  assert.equal(rows[0].manifestLookupFailed, true);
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

test('a cold or legacy cache reads the commit tree even when HEAD reports a different listing', async () => {
  const manifest = { ...file(7), name: 'lib0.nimble' };
  const branch = head(1, listing([manifest]));
  const legacy = decodeSources([
    {
      ...packages(1)[0],
      tooling: [],
      github: {
        id: 1,
        name: 'team/lib1',
        created: '2026-01-01',
        commit: branch.target.oid,
        issues: 0,
        pulls: 0,
        count: 0,
        releases: [],
        treeComplete: true,
      },
    },
  ]);
  for (const previous of [[], legacy]) {
    const rows = packages(1);
    const calls: string[] = [];
    await enrichBatch(rows, sourceCache(previous), async ([field]) => {
      calls.push(field);
      if (field.includes('stargazerCount')) return { p0: { ...meta(1, branch), tree: listing() } };
      return { pfile0: { ...contents(1), manifest: { oid: manifest.oid, text: 'requires "lib"' } } };
    });
    assert.equal(rows[0].manifest?.text, 'requires "lib"');
    assert.equal(rows[0].github?.commit, branch.target.oid);
    assert.match(calls[0], /on Commit\{oid committedDate\s+tree\{/);
    assert(!calls[0].includes('HEAD:'));
    assert.equal(calls.length, 2);
  }
});

test('GitHub reuses complete public trees by repository and commit while refreshing activity', async () => {
  const first = packages(4);
  const old = first.map((pkg, i) => ({
    ...meta(i),
    defaultBranchRef: head(
      i,
      listing([
        { ...file(i), name: pkg.name + '.nimble' },
        { ...file(i), name: 'nimble.lock' },
      ]),
    ),
  }));
  await enrichBatch(first, new Map(), async (fields) =>
    Object.fromEntries(
      old.map((repo, i) =>
        fields[0].startsWith('p0:')
          ? ['p' + i, repo]
          : ['pfile' + i, { ...contents(i), manifest: { oid: file(i).oid, text: '' } }],
      ),
    ),
  );
  const prior = decodeSources(JSON.parse(JSON.stringify(first)));
  const current = packages(4);
  const calls: string[][] = [];
  await enrichBatch(current, sourceCache(prior), async (fields) => {
    calls.push(fields);
    if (calls.length === 1)
      return {
        p0: { ...old[0], defaultBranchRef: head(0), stargazerCount: 123, issues: { totalCount: 17 } },
        p1: { ...old[1], defaultBranchRef: head(42) },
        p2: { ...old[2], defaultBranchRef: head(2), databaseId: 55 },
        p3: { visibility: 'PRIVATE' },
      };
    return {
      p0: treeReply(1, listing()),
      p1: treeReply(2, listing([file(2)])),
    };
  });
  assert.equal(calls.length, 2);
  assert(!calls[0].join('').includes('tree'));
  assert.equal(calls[1].length, 2);
  assert(calls[1][0].includes(file(42).oid + ':'));
  assert(calls[1][1].includes(file(2).oid + ':'));
  assert.equal(current[0].stars, 123);
  assert.equal(current[0].github?.issues, 17);
  assert.equal(current[0].manifest?.text, '');
  assert.notEqual(current[0].manifest, prior[0].manifest);
  assert.deepEqual(current[0].tooling, ['Nimble']);
  for (const row of current.slice(1)) assert.equal(row.manifest, undefined);
  assert.equal(current[2].github?.treePinned, undefined);
  assert.equal(current[3].github, undefined);
});

test('GitHub retries unreadable files, absent trees and changed monorepo directories', async () => {
  const rows = packages(3);
  const data = { p0: meta(0), p1: meta(1, head(1, null)), p2: meta(2) };
  await enrichBatch(rows, new Map(), async (fields) =>
    fields[0].startsWith('p0:') ? data : { pfile0: null, pfile1: contents(2) },
  );
  const current = packages(3);
  current[2].source = repository({ url: current[2].url, subdir: 'other' });
  await enrichBatch(current, sourceCache(rows), async (fields) => {
    if (fields[0].includes('stargazerCount')) {
      assert.equal(fields.filter((f) => f.includes('tree{')).length, 2);
      return { p0: null, p1: null, p2: meta(2, head(2)) };
    }
    assert.equal(fields.length, 1);
    assert(fields[0].includes(file(2).oid + ':other"'));
    return { p0: treeReply(2, listing()) };
  });
});

test('a changed GitHub revision refreshes files at the observed commit and rejects an incomplete tree reply', async () => {
  const prior = packages(1);
  const pkg = meta(1);
  await enrichBatch(prior, new Map(), async (fields) =>
    fields[0].startsWith('p0:') ? { p0: pkg } : { pfile0: contents(1) },
  );
  const previous = sourceCache(prior);
  const changed = { ...pkg, defaultBranchRef: head(2) };
  const rows = packages(1);
  await enrichBatch(rows, previous, async ([field]) => {
    if (field.includes('stargazerCount')) return { p0: changed };
    if (field.includes('tree:')) return { p0: treeReply(1, listing([file(2)])) };
    assert(field.includes(file(2).oid));
    return { pfile0: { ...contents(2), databaseId: 1 } };
  });
  assert.equal(rows[0].readme?.text, '# lib2');
  await assert.rejects(enrichBatch(packages(1), previous, async () => ({ p0: changed })));
});

async function observe(day: number, rows: SourcePackage[], previous?: Stats) {
  const sources = [{ name: 'lib' }, ...decodeSources(rows)];
  return (await Effect.runPromise(prepareCatalog(sources, `2026-12-${day}T00:00:00Z`, previous, false))).stats;
}

test('a failed GitHub tree refresh leaves the weekly consumer count open until the next observation', async () => {
  const available = async (id: number, previous: SourcePackage[]) => {
    const rows = packages(1);
    const tree = listing([{ ...file(id), name: 'lib0.nimble' }]);
    await enrichBatch(rows, sourceCache(previous), async ([field]) =>
      field.startsWith('p0:')
        ? { p0: meta(1, head(id, tree)) }
        : { pfile0: { ...contents(1), manifest: { oid: file(id).oid, text: 'requires "lib"' } } },
    );
    return rows;
  };
  const first = await available(1, []);
  const sunday = await observe(27, first);
  assert.equal(sunday.packages?.lib.weekly?.at(-1)?.[1], 1);
  const refresh = async (reply: unknown) => {
    const rows = packages(1);
    await enrichBatch(rows, sourceCache(first), async ([field]) => ({
      p0: field.includes('stargazerCount') ? meta(1, head(2)) : reply,
    }));
    return rows;
  };
  for (const reply of [
    null,
    { visibility: 'PRIVATE' },
    treeReply(2, listing()),
    treeReply(1, null),
    treeReply(1, { __typename: 'Blob' }),
  ]) {
    const rows = await refresh(reply);
    const monday = await observe(28, rows, sunday);
    assert.deepEqual(monday.packages?.lib.weekly, sunday.packages?.lib.weekly);
    assert.equal(rows[0].manifestLookupFailed, true);
    assert.equal(rows[0].manifest, undefined);
    const tuesday = await observe(29, await available(2, rows), monday);
    assert.deepEqual(tuesday.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-29', 1]);
  }
  const empty = await observe(28, await refresh(treeReply(1, listing())), sunday);
  assert.deepEqual(empty.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-28', 0]);

  for (const defaultBranchRef of [undefined, null]) {
    const missingHead = packages(1);
    await enrichBatch(missingHead, sourceCache(first), async ([field]) => {
      assert(!field.includes('tree'));
      return { p0: { ...meta(1), defaultBranchRef } };
    });
    const monday = await observe(28, missingHead, sunday);
    assert.deepEqual(monday.packages?.lib.weekly, sunday.packages?.lib.weekly);

    const retry = packages(1);
    await enrichBatch(retry, sourceCache(missingHead), async ([field]) => {
      assert(field.includes('tree{'));
      return { p0: meta(1, head(2, null)) };
    });
    const tuesday = await observe(29, retry, monday);
    assert.deepEqual(tuesday.packages?.lib.weekly, sunday.packages?.lib.weekly);
    const wednesday = await observe(30, await available(2, retry), tuesday);
    assert.deepEqual(wednesday.packages?.lib.weekly?.at(-1)?.slice(0, 2), ['2026-12-30', 1]);
  }
});

const nested = (n: number) =>
  packages(n).map((pkg) => ({ ...pkg, source: repository({ url: pkg.url, subdir: 'bindings/nim' }) }));

test('a file or symlink replacing a package directory or its parent does not interrupt the batch', async () => {
  const rows = nested(3);
  const blob = { __typename: 'Blob' };
  await enrichBatch(rows, new Map(), async (fields) => {
    const [field] = fields;
    if (field.startsWith('pfile0:')) return { pfile0: contents(3) };
    if (field.includes('stargazerCount')) {
      assert(!field.includes('tree'));
      return Object.fromEntries(rows.map((_, i) => ['p' + i, meta(i + 1, head(i + 1))]));
    }
    assert(field.includes('__typename'));
    if (fields.length === 3) {
      assert(fields.every((f, i) => f.includes(file(i + 1).oid + ':bindings/nim"')));
      return { p0: treeReply(1, null), p1: treeReply(2, blob), p2: treeReply(3, listing([file(3)])) };
    }
    assert(field.includes(file(1).oid + ':bindings"'));
    return { p0: treeReply(1, blob) };
  });
  for (const row of rows.slice(0, 2)) {
    assert.equal(row.github?.treePinned, true);
    assert.equal(row.manifestLookupFailed, undefined);
    assert.equal(row.manifest, undefined);
  }
  assert.equal(rows[2].readme?.text, '# lib3');
});

test('a deleted GitHub subdirectory records weekly zeros only after checking its parent at the same commit', async () => {
  const first = nested(1);
  const manifest = { ...file(1), name: 'lib0.nimble' };
  await enrichBatch(first, new Map(), async ([field]) => {
    if (field.includes('stargazerCount')) return { p0: meta(1, head(1)) };
    if (field.includes('tree:')) {
      assert(field.includes(file(1).oid + ':bindings/nim"'));
      return { p0: treeReply(1, listing([manifest])) };
    }
    return { pfile0: { ...contents(1), manifest: { ...manifest, text: 'requires "lib"' } } };
  });
  const before = await observe(13, first);
  const changed = meta(1, head(2));
  const removed = nested(1);
  await enrichBatch(removed, sourceCache(first), async ([field]) => {
    if (field.includes('stargazerCount')) return { p0: changed };
    if (field.includes(file(2).oid + ':bindings/nim"')) return { p0: treeReply(1, null) };
    assert(field.includes(file(2).oid + ':bindings"'));
    return { p0: treeReply(1, listing([manifest])) };
  });
  const after = await observe(20, removed, before);
  assert.equal(removed[0].manifest, undefined);
  assert.equal(removed[0].manifestLookupFailed, undefined);
  const unchanged = nested(1);
  await enrichBatch(unchanged, sourceCache(decodeSources(removed)), async ([field]) => {
    assert(!field.includes('tree'));
    return { p0: changed };
  });
  const next = await observe(27, unchanged, after);
  assert.deepEqual(
    next.packages?.lib.weekly?.map((row) => row.slice(0, 2)),
    [
      ['2026-12-13', 1],
      ['2026-12-20', 0],
      ['2026-12-27', 0],
    ],
  );
});

test('GitHub batches missing subdirectories and requires a trustworthy ancestor listing', async () => {
  const rows = nested(6);
  const missing = treeReply(1, null);
  const present = treeReply(1, listing([{ ...file(3), name: 'nim', type: 'tree' }]));
  await enrichBatch(rows, new Map(), async (fields) => {
    if (fields[0].includes('stargazerCount'))
      return Object.fromEntries(rows.map((_, i) => ['p' + i, meta(1, head(2))]));
    if (fields[0].includes(file(2).oid + ':bindings/nim"'))
      return Object.fromEntries(rows.map((_, i) => ['p' + i, missing]));
    if (fields.length === 6) {
      assert(fields.every((field) => field.includes(file(2).oid + ':bindings"')));
      return {
        p0: present,
        p1: null,
        p2: { visibility: 'PRIVATE' },
        p3: treeReply(9, listing()),
        p4: missing,
        p5: missing,
      };
    }
    assert.equal(fields.length, 2);
    assert(fields.every((field) => field.includes(file(2).oid + ':"')));
    return { p0: missing, p1: treeReply(1, listing()) };
  });
  for (const row of rows.slice(0, 5)) {
    assert.equal(row.manifestLookupFailed, true);
    assert.equal(row.github?.treePinned, undefined);
  }
  assert.equal(rows[5].manifestLookupFailed, undefined);
  assert.equal(rows[5].github?.treePinned, true);
});
