import { Clock, Data, Effect, Result, Schema } from 'effect';
import { cachedFiles, Http, maxBytes, sourceFiles } from './files.ts';
import { oid } from './source-schema.ts';
import type { FileKey, SourceFile } from './files.ts';
import type { SourceCache, SourcePackage } from './sources.ts';

type GitlabPackage = SourcePackage & { source: { path: string; gitlab: string } };

type Options = { directory?: string; cursor?: string | null; paths: string[] };
type Selections = (group: GitlabPackage[]) => Options;
const treeNode = Schema.Struct({ name: Schema.String, sha: oid });
const project = Schema.Struct({
  fullPath: Schema.String,
  visibility: Schema.String,
  maxAccessLevel: Schema.optional(Schema.NullOr(Schema.Struct({ integerValue: Schema.Number }))),
  repository: Schema.NullOr(
    Schema.Struct({
      tree: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            blobs: Schema.Struct({
              nodes: Schema.Array(treeNode),
              pageInfo: Schema.Struct({ hasNextPage: Schema.Boolean, endCursor: Schema.NullOr(Schema.String) }),
            }),
          }),
        ),
      ),
      blobs: Schema.optional(
        Schema.NullOr(
          Schema.Struct({
            nodes: Schema.Array(
              Schema.NullOr(
                Schema.Struct({
                  path: Schema.String,
                  oid,
                  rawTextBlob: Schema.NullOr(Schema.String),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
});
const requestError = Schema.Struct({
  message: Schema.String,
  path: Schema.optional(Schema.Array(Schema.Union([Schema.String, Schema.Number]))),
});
const decodeResponse = Schema.decodeUnknownEffect(
  Schema.fromJsonString(
    Schema.Struct({
      data: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
      errors: Schema.optional(Schema.Array(requestError)),
    }),
  ),
);
const decodeGroup = Schema.decodeUnknownResult(Schema.Struct({ nodes: Schema.Array(Schema.Unknown) }));
const decodeProject = Schema.decodeUnknownResult(project);
type Project = typeof project.Type;
type Repository = NonNullable<Project['repository']> & { partial?: boolean };
type Results = Map<GitlabPackage, Repository | null>;
type Lookup = (batch: GitlabPackage[], options: Selections, auth?: boolean) => Effect.Effect<Results>;

class GitlabError extends Data.TaggedError('GitlabError')<{ message: string }> {}

// Retry-After can be a number of seconds or an HTTP date. GitLab also
// publishes the window reset as a Unix timestamp on some responses.
function retryDelay(headers: Headers, attempt: number, now: number) {
  const after = headers.get('retry-after') ?? '';
  if (/^\d+$/.test(after)) return Number(after) * 1000;
  const reset =
    Date.parse(after) ||
    Date.parse(headers.get('ratelimit-resettime') ?? '') ||
    Number(headers.get('ratelimit-reset')) * 1000;
  if (reset > now) return reset - now + 1000;
  return 5000 * 2 ** attempt;
}

// A projects(fullPaths: ...) selection shares a set of blob paths. Bound both
// the cross product of paths and the anonymous query cost (200 on GitLab.com).
const groupSize = 15;
const batchSize = groupSize * 3;
const endpoint = 'https://gitlab.com/api/graphql';

function selection(group: GitlabPackage[], i: number, { directory, cursor = null, paths }: Options) {
  const repos = [...new Set(group.map((p) => p.source.gitlab))];
  const tree =
    directory == null
      ? ''
      : `tree(path:${JSON.stringify(directory)}){
    blobs(first:100,after:${JSON.stringify(cursor)}){nodes{name sha} pageInfo{hasNextPage endCursor}}
  }`;
  const files = paths.length
    ? `blobs(paths:${JSON.stringify(paths)},first:${paths.length}){nodes{path oid rawTextBlob}}`
    : '';
  return `p${i}:projects(visibilityLevel:public,fullPaths:${JSON.stringify(repos)},first:${repos.length}){
    nodes{fullPath visibility maxAccessLevel{integerValue} repository{${tree} ${files}}}
  }`;
}

// A cold build prefetches common filenames alongside the directory tree. The
// tree is authoritative: select by full path AND Git ID, never by array index.
function prefetch(group: GitlabPackage[], previous: SourceCache) {
  const paths = new Set<string>();
  for (const pkg of group) {
    if (previous.get(pkg)?.source?.gitlab) continue;
    for (const name of [
      'README.md',
      'readme.md',
      'README.rst',
      '.nimble',
      `${pkg.name}.nimble`,
      `${pkg.name.toLowerCase()}.nimble`,
    ]) {
      paths.add(pkg.source.path + name);
    }
  }
  return [...paths];
}

function readFile(pkg: GitlabPackage, key: FileKey, file: SourceFile, repo?: Repository | null) {
  const path = pkg.source.path + file.name;
  const match = repo?.blobs?.nodes.find((b) => b?.path === path && b.oid === file.oid);
  if (!match || (repo?.partial && match.rawTextBlob == null)) return false;
  if (match.rawTextBlob != null && Buffer.byteLength(match.rawTextBlob) <= maxBytes) {
    pkg[key] = { ...file, text: match.rawTextBlob };
  } else if (key === 'manifest') pkg.manifest = file;
  return true;
}

const collectBatch = Effect.fnUntraced(function* (batch: GitlabPackage[], previous: SourceCache, lookup: Lookup) {
  const directory = batch[0].source.path.slice(0, -1);
  const repos = yield* lookup(batch, (group) => ({ directory, paths: prefetch(group, previous) }));
  const missing = new Map<GitlabPackage, { key: FileKey; file: SourceFile }[]>();
  const paged = [];
  let reused = 0;

  function processTree(pkg: GitlabPackage, nodes: readonly (typeof treeNode.Type)[]) {
    const old = previous.get(pkg);
    const entries = nodes.map(({ name, sha }) => ({ name, oid: sha, type: 'blob' }));
    const files = sourceFiles(entries, pkg.name);
    for (const key of ['manifest', 'readme'] as const) {
      const file = files[key];
      if (!file?.oid) continue;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        pkg[key] = { ...file, text: old[key].text };
        reused++;
      } else if (!readFile(pkg, key, file, repos.get(pkg))) {
        const files = missing.get(pkg) ?? [];
        files.push({ key, file });
        missing.set(pkg, files);
      }
    }
  }

  // Apply every complete tree, including deletions, before starting more I/O.
  for (const pkg of batch) {
    if (!repos.has(pkg)) {
      cachedFiles(pkg, previous.get(pkg));
      continue;
    }
    const files = repos.get(pkg)?.tree?.blobs;
    if (!files) continue;
    if (files.pageInfo.hasNextPage) paged.push({ pkg, files });
    else processTree(pkg, files.nodes);
  }

  pagination: for (let { pkg, files } of paged) {
    const nodes = [...files.nodes];
    for (let page = 2; page <= 10 && files.pageInfo.hasNextPage; page++) {
      const cursor = files.pageInfo.endCursor;
      if (!cursor) break;
      const next = yield* lookup([pkg], () => ({ directory, cursor, paths: [] }));
      if (!next.has(pkg)) break; // An incomplete tree cannot establish deletions.
      const pageFiles = next.get(pkg)?.tree?.blobs;
      if (!pageFiles) continue pagination;
      files = pageFiles;
      nodes.push(...files.nodes);
    }
    if (files.pageInfo.hasNextPage) cachedFiles(pkg, previous.get(pkg));
    else processTree(pkg, nodes);
  }

  if (missing.size) {
    const extra = yield* lookup([...missing.keys()], (group) => ({
      paths: [...new Set(group.flatMap((p) => (missing.get(p) ?? []).map(({ file }) => p.source.path + file.name)))],
    }));
    for (const [pkg, files] of missing) {
      const repo = extra.get(pkg);
      for (const { key, file } of files) {
        if (readFile(pkg, key, file, repo)) continue;
        // The tree confirmed this file. Only a confirmed unavailable repository supersedes it.
        if (repo !== null) {
          cachedFiles(pkg, previous.get(pkg), [key]);
          if (key === 'manifest') pkg.manifest ??= file;
        }
      }
    }
  }
  return reused;
});

// A node index refers to response order. An unidentifiable node only makes
// unmatched projects ambiguous, never its fully verified siblings.
function indexGroup(value: unknown, errors: (typeof requestError.Type)[]) {
  const decoded = decodeGroup(value);
  if (Result.isFailure(decoded)) return;
  const nodes = decoded.success.nodes.map(decodeProjectValue);
  const failed = new Set<Project>(),
    partial = new Set<Project>();
  for (const { path } of errors) {
    if (!path) return;
    const [, field, index] = path;
    if (
      field !== 'nodes' ||
      typeof index !== 'number' ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= nodes.length
    )
      return;
    const item = nodes[index];
    if (!item) continue;
    if (path[3] === 'repository' && path[4] === 'blobs' && item.repository) partial.add(item);
    else failed.add(item);
  }
  const byPath = new Map<string, Project>();
  for (const item of nodes) if (item) byPath.set(item.fullPath.toLowerCase(), item);
  return { byPath, failed, partial, unidentified: nodes.includes(undefined) };
}

function decodeProjectValue(value: unknown) {
  const result = decodeProject(value);
  return Result.isSuccess(result) ? result.success : undefined;
}

// Retry limits are per request. GitLab's cooldown budget spans the whole
// queue, including anonymous retries, splits and pagination.
export const enrichGitlab = Effect.fnUntraced(function* (
  packages: GitlabPackage[],
  previous: SourceCache,
  wait?: (ms: number) => Promise<unknown>,
) {
  if (!packages.length) return;
  const http = yield* Http;
  let requests = 0,
    reused = 0,
    budget = 120_000;
  let token = process.env.GITLAB_TOKEN;
  let rateLimited = false;
  const request = Effect.fnUntraced(function* (query: string, auth: boolean) {
    let delay = requests ? 650 : 0;
    for (let attempt = 0; ; attempt++) {
      if (delay > budget) {
        rateLimited = true;
        return yield* new GitlabError({ message: 'GitLab wait budget exhausted' });
      }
      budget -= delay;
      if (delay) yield* wait ? Effect.promise(() => wait(delay)) : Effect.sleep(delay);
      requests++;
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (auth && token) headers.Authorization = `Bearer ${token}`;
      const response = yield* Effect.result(
        http.get(endpoint, 16 * 1024 * 1024, {
          method: 'POST',
          headers,
          body: JSON.stringify({ query }),
        }),
      );
      if (Result.isSuccess(response)) {
        const { data, errors = [] } = yield* decodeResponse(response.success).pipe(
          Effect.mapError(() => new GitlabError({ message: 'Malformed GitLab response' })),
        );
        if (!data) return yield* new GitlabError({ message: errors[0]?.message || 'No data from GitLab GraphQL' });
        if (errors.length) console.warn(`GitLab: partial GraphQL response (${errors.length} errors)`);
        return { data, errors };
      }
      const error = response.failure;
      if (error.status === 401 && headers.Authorization && attempt < 2) {
        token = undefined;
        delay = 650;
        console.warn('GitLab rejected GITLAB_TOKEN; continuing anonymously');
        continue;
      }
      if (error.status !== 429 || attempt >= 2) return yield* error;
      delay = Math.max(650, retryDelay(error.headers ?? new Headers(), attempt, yield* Clock.currentTimeMillis));
      if (delay > budget) return yield* error;
      console.warn(`GitLab rate limit: retrying in ${Math.ceil(delay / 1000)}s`);
    }
  });

  const split: Lookup = Effect.fnUntraced(function* (batch, options, auth) {
    if (batch.length < 2) return new Map();
    const half = Math.floor(batch.length / 2);
    const first = yield* lookup(batch.slice(0, half), options, auth);
    const second = yield* lookup(batch.slice(half), options, auth);
    return new Map([...first, ...second]);
  });

  // Null confirms absence. An absent key permits cached-file fallback.
  const lookup: Lookup = Effect.fnUntraced(function* (batch, options, auth = !!token) {
    if (rateLimited) return new Map();
    const groups = [];
    for (let i = 0; i < batch.length; i += groupSize) groups.push(batch.slice(i, i + groupSize));
    const selections = groups.map((group) => options(group));
    const fields = groups.map((group, i) => selection(group, i, selections[i]));
    const query = `query { ${fields.join('\n')} }`;
    if (query.length > 10_000) return yield* split(batch, options, auth);
    const response = yield* Effect.result(request(query, auth));
    if (Result.isFailure(response)) {
      const error = response.failure;
      const splittable =
        error._tag === 'HttpError' && error.status != null
          ? [408, 413, 504].includes(error.status)
          : /complexity|query too long|too large|timed? out|TimeoutError/i.test(error.message);
      if (batch.length > 1 && splittable) return yield* split(batch, options, auth);
      if (error._tag === 'HttpError' && error.status === 429) rateLimited = true;
      console.warn(`GitLab: ${error.message}; using cached files where available`);
      return new Map();
    }
    const { data, errors } = response.success;
    const aliases = groups.map((_, i) => `p${i}`);
    if (errors.some((e) => typeof e.path?.[0] !== 'string' || !aliases.includes(e.path[0]))) {
      return yield* split(batch, options, auth);
    }

    const projects: Results = new Map();
    const retry = [],
      anonymous = [];
    for (const [i, group] of groups.entries()) {
      const alias = aliases[i];
      const result = indexGroup(
        data[alias],
        errors.filter((e) => e.path?.[0] === alias),
      );
      if (!result) {
        retry.push(...group);
        continue;
      }
      for (const pkg of group) {
        const item = result.byPath.get(pkg.source.gitlab.toLowerCase());
        if (item && result.failed.has(item) && (!item.visibility || item.visibility === 'public')) continue;
        if (!item && result.unidentified) {
          retry.push(pkg);
        } else if (item?.visibility !== 'public') {
          projects.set(pkg, null);
        } else if (auth && token && item.maxAccessLevel?.integerValue !== 0) {
          // A public project can restrict its repository to members.
          anonymous.push(pkg);
        } else if (item.repository && selections[i].directory != null && item.repository.tree === undefined) {
          continue;
        } else if (item.repository && result.partial.has(item)) {
          projects.set(pkg, { ...item.repository, partial: true });
        } else {
          projects.set(pkg, item.repository);
        }
      }
    }
    if (retry.length && batch.length > 1) {
      const recovered = yield* retry.length === 1 ? lookup(retry, options, auth) : split(retry, options, auth);
      for (const [pkg, repo] of recovered) projects.set(pkg, repo);
    }
    if (anonymous.length) {
      const verified = yield* lookup(anonymous, options, false);
      for (const [pkg, repo] of verified) projects.set(pkg, repo);
    }
    return projects;
  });

  for (const group of Map.groupBy(packages, (pkg) => pkg.source.path).values()) {
    for (let i = 0; i < group.length; i += batchSize) {
      reused += yield* collectBatch(group.slice(i, i + batchSize), previous, lookup);
    }
  }
  console.log(`GitLab: ${packages.length} projects, API requests: ${requests}, unchanged files reused: ${reused}`);
});
