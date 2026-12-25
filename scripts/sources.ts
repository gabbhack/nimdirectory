// Network access is confined to the build. Never check out a repository or run
// a package's NimScript to obtain metadata.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

import { Data, Effect, Result } from 'effect';
import { cachedFiles, Http, httpLive, maxBytes, segment, sourceFiles } from './files.ts';
import {
  decodeRows,
  decodeRegistry,
  decodeTopics,
  decodeGraph,
  githubFailure,
  decodeVisibility,
  decodeMetadata,
  decodeTree,
  decodeBlobs,
  decodeFields,
  decodeReleasePage,
  decodeRefs,
  decodeTag,
  decodeRepoName,
} from './source-schema.ts';
import { enrichGitlab } from './gitlab.ts';
import { collectReleases, readReleases, releasesQuery } from './releases.ts';

import type { FileKey, SourceFile } from './files.ts';
import type { SourceRelease } from './releases.ts';
import type { Activity } from './packages.ts';

export { sourceFiles };

export interface Source {
  url?: string;
  repo?: string;
  gitlab?: string;
  path?: string;
  raw?: string;
  blob?: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  created: string;
  commit?: string;
  treePinned?: boolean;
  latestTag?: string;
  issues: number;
  pulls: number;
  count: number;
  releases: SourceRelease[];
  cursor?: string | null;
  years?: Record<string, number>;
}

export interface SourcePackage {
  name: string;
  alias?: string;
  method?: string;
  url?: string;
  subdir?: string;
  source?: Source;
  description?: string;
  tags?: string[];
  license?: string;
  author?: string;
  web?: string;
  docs?: string;
  doc?: string;
  stars?: number;
  forks?: number;
  updated?: string;
  archived?: boolean;
  unlisted?: boolean;
  nimony?: boolean;
  readme?: SourceFile;
  manifest?: SourceFile;
  manifestLookupFailed?: boolean;
  github?: GitHubRepository;
  release?: { tagName: string; url: string };
  pnakTag?: string;
  tooling?: string[];
  missingRepo?: string;
  activity?: Activity;
}

interface TopicMatch {
  name: string;
  html_url: string;
  description: string | null;
  license?: { spdx_id: string | null } | null;
  topics?: string[];
  homepage?: string | null;
  stargazers_count: number;
  pushed_at: string;
  forks_count: number;
  private: boolean;
  archived: boolean;
  fork: boolean;
}
type GitHubData = Record<string, unknown>;
type Pending = { pkg: SourcePackage; missing: FileKey[] };
export type SourceCache = { get(pkg: SourcePackage): SourcePackage | undefined };

const registry = 'https://raw.githubusercontent.com/nim-lang/packages/master/packages.json';
const registryLimit = 8_000_000;
const cache = '.cache/sources.json';
const topics = ['nimony', 'nim3'];

export function decodeSources(value: unknown): SourcePackage[] {
  return decodeRows(value).map(({ source, web, release, ...pkg }) => ({
    ...pkg,
    web: web ?? undefined,
    release: release ?? undefined,
    github: pkg.github && {
      ...pkg.github,
      releases: pkg.github.releases.map((r) => ({
        ...r,
        url: webUrl(r.url) || undefined,
      })),
    },
    source: repository({ url: pkg.url, subdir: pkg.subdir || source?.path?.slice(0, -1) }),
  }));
}

export function webUrl(value?: string) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
    /* Optional, sometimes missing or malformed. */
  }
  return '';
}

export function repository(pkg: { url?: string; subdir?: string }): Source {
  if (!pkg.url || !webUrl(pkg.url)) return {};
  const url = new URL(pkg.url);
  const parts = url.pathname
    .replace(/\.git\/?$/, '')
    .split('/')
    .filter(Boolean);
  const subdir = pkg.subdir || url.searchParams.get('subdir') || '';
  const host = url.hostname.replace(/^www\./, '');
  const repo = parts.join('/');
  const path = subdir ? `${subdir}/` : '';
  const owner = host === 'git.sr.ht' ? parts[0]?.replace(/^~/, '') : parts[0];
  if (
    parts.length !== 2 ||
    !segment.test(owner) ||
    !segment.test(parts[1]) ||
    (subdir && !subdir.split('/').every((part) => segment.test(part)))
  )
    return { url: url.href };
  const base = `https://${host}/${repo}`;
  switch (host) {
    case 'github.com':
      return {
        url: base,
        repo,
        path,
        raw: `https://raw.githubusercontent.com/${repo}/HEAD/`,
        blob: `${base}/blob/HEAD/`,
      };
    case 'git.sr.ht':
      return { url: base, path, raw: `${base}/blob/HEAD/`, blob: `${base}/tree/HEAD/item/` };
    case 'gitlab.com':
      return { url: base, gitlab: repo, path, raw: `${base}/-/raw/HEAD/`, blob: `${base}/-/blob/HEAD/` };
    case 'codeberg.org':
      return { url: base, path, raw: `${base}/raw/branch/main/`, blob: `${base}/src/branch/main/` };
    case 'bitbucket.org':
      return { url: base, path, raw: `${base}/raw/HEAD/`, blob: `${base}/src/HEAD/` };
    default:
      return { url: url.href };
  }
}

// A monorepo can have several manifests in one directory and multiple
// directories sharing the same registry URL. Keep the on-disk snapshot intact.
export function sourceCache(packages: SourcePackage[]): SourceCache {
  function key(pkg: SourcePackage) {
    const { url, path } = pkg.source ?? repository(pkg);
    return JSON.stringify([url, path, pkg.name]);
  }
  const entries = new Map(packages.filter((p) => !p.alias).map((p) => [key(p), p]));
  return { get: (pkg) => entries.get(key(pkg)) };
}

// pnak search --nimony looks for both topics. One repo may have both, or
// already be listed in Nimble; never merge different repos by name alone.
export function addNimony(packages: SourcePackage[], projects: TopicMatch[]) {
  const active = projects.filter((p) => !p.private && !p.archived && !p.fork);
  mergeProjects(
    packages,
    active.map((p) => ({
      name: p.name,
      url: p.html_url,
      description: p.description || '',
      license: p.license?.spdx_id || '',
      tags: p.topics || [],
      web: p.homepage ?? undefined,
      stars: p.stargazers_count,
      updated: p.pushed_at,
      forks: p.forks_count,
    })),
  );
}

function mergeProjects(packages: SourcePackage[], projects: SourcePackage[]) {
  const known = new Map<string, SourcePackage>();
  for (const p of packages) if (p.source?.repo) known.set(p.source.repo.toLowerCase(), p);
  for (const project of projects) {
    const source = repository(project);
    if (!source.repo) continue;
    const key = source.repo.toLowerCase();
    const existing = known.get(key);
    if (existing) {
      existing.nimony = true;
      continue;
    }
    const pkg = { ...project, url: source.url, source, method: 'git', nimony: true, unlisted: true };
    packages.push(pkg);
    known.set(key, pkg);
  }
}

const discover = Effect.fnUntraced(function* () {
  const http = yield* Http;
  const projects: TopicMatch[] = [];
  let incomplete = false;
  for (const topic of topics) {
    for (let page = 1; page <= 10; page++) {
      const url = `https://api.github.com/search/repositories?q=topic:${topic}+language:Nim+is:public+archived:false+fork:false&per_page=100&page=${page}`;
      const result = yield* Effect.result(http.get(url, 4_000_000).pipe(Effect.flatMap(decodeTopics)));
      if (Result.isFailure(result)) {
        console.warn(`Nimony topic search (${topic}, page ${page}): ${result.failure._tag}`);
        incomplete = true;
        break;
      }
      const { items, incomplete_results } = result.success;
      projects.push(...items);
      if (incomplete_results || (page === 10 && items.length === 100)) incomplete = true;
      if (items.length < 100) break;
    }
  }
  return { projects, incomplete };
});

// Batching avoids thousands of REST calls and stays within the Actions token
// budget. gh returns a non-zero status for partial data (e.g. deleted repos).
export async function githubData(fields: string[], signal?: AbortSignal): Promise<GitHubData> {
  const stdout = await new Promise<string>((resolve, reject) => {
    const request = execFile(
      'gh',
      ['api', 'graphql', '--input', '-'],
      {
        signal,
        timeout: 60000,
        maxBuffer: 32 * 1024 * 1024,
      },
      (error, output) => {
        if (error && !output) reject(error);
        else resolve(output);
      },
    );
    if (!request.stdin) return reject(new Error('GitHub CLI stdin unavailable'));
    request.stdin.on('error', reject);
    request.stdin.end(JSON.stringify({ query: `query { ${fields.join('\n')} }` }));
  });
  return decodeGraph(stdout);
}

export function query(pkg: Pick<SourcePackage, 'source'>, i: number | string, fields: string) {
  if (!pkg.source?.repo) throw Error('Missing GitHub repository');
  const [owner, name, extra] = pkg.source.repo.split('/');
  if (!owner || !name || !segment.test(owner) || !segment.test(name) || extra != null)
    throw Error('Invalid GitHub repository');
  return `p${i}:repository(owner:"${owner}",name:"${name}"){visibility ${fields}}`;
}

const githubBatchSize = 30;
const treeFields = '{__typename ... on Tree{entries{name oid type}}}';

function treeQuery(path: string, commit: string) {
  return `tree:object(expression:${JSON.stringify(commit + ':' + path.slice(0, -1))})${treeFields}`;
}

// Older treeComplete records were read from a moving HEAD and cannot establish absence.
function cachedTree(pkg: SourcePackage, previous: SourceCache) {
  const old = previous.get(pkg);
  if (!old?.github?.commit || !old.github.treePinned || !old.tooling || old.manifestLookupFailed) return;
  if ([old.manifest, old.readme].some((file) => file && (!file.oid || file.text == null))) return;
  return old;
}

function metadataQuery(batch: SourcePackage[], previous: SourceCache) {
  return batch.map((pkg, i) =>
    query(
      pkg,
      i,
      `
    databaseId nameWithOwner createdAt stargazerCount forkCount isArchived latestRelease{tagName url}
    issues(states:OPEN){totalCount} pullRequests(states:OPEN){totalCount}
    ${releasesQuery(6)}
    refs(refPrefix:"refs/tags/",first:1,orderBy:{field:TAG_COMMIT_DATE,direction:DESC}){nodes{name}}
    defaultBranchRef{target{... on Commit{oid committedDate ${pkg.source?.path || cachedTree(pkg, previous) ? '' : 'tree' + treeFields}}}}
  `,
    ),
  );
}

type Lookup = (fields: string[], combinedFiles?: number) => Promise<GitHubData>;

async function readMetadata(batch: SourcePackage[], previous: SourceCache, data: GitHubData, lookup: Lookup) {
  type TreeRequest = { pkg: SourcePackage; commit: string; path: string; child?: string };
  const requests: TreeRequest[] = [];
  const pending: Pending[] = [];
  for (const [i, pkg] of batch.entries()) {
    const value = data[`p${i}`];
    if (value === null || decodeVisibility(value).visibility !== 'PUBLIC') continue;
    const repo = decodeMetadata(value);
    // A cached topic hit can have been archived since the last successful search.
    if (pkg.unlisted && repo.isArchived) continue;
    pkg.stars = repo.stargazerCount;
    pkg.forks = repo.forkCount;
    pkg.archived = repo.isArchived;
    const commit = repo.defaultBranchRef?.target;
    pkg.updated = commit?.committedDate;
    pkg.release = repo.latestRelease ?? undefined;
    pkg.github = {
      id: repo.databaseId,
      name: repo.nameWithOwner,
      created: repo.createdAt.slice(0, 10),
      commit: commit?.oid,
      latestTag: repo.refs?.nodes[0]?.name,
      issues: repo.issues.totalCount,
      pulls: repo.pullRequests.totalCount,
      ...readReleases(repo),
    };
    if (!commit) {
      pkg.manifestLookupFailed = true;
      continue;
    }
    const old = cachedTree(pkg, previous);
    const target = { pkg, commit: commit.oid, path: pkg.source?.path ?? '' };
    if (!target.path && !old) {
      if (commit.tree === undefined) throw Error('Missing GitHub tree field');
      readTree(target, commit.tree);
    } else if (old?.github?.id === pkg.github.id && old.github.commit === commit.oid) {
      pkg.github.treePinned = true;
      pkg.tooling = old.tooling;
      // A new observation of the same commit counts as fresh, even for an empty file.
      if (old.manifest) pkg.manifest = { ...old.manifest };
      if (old.readme) pkg.readme = { ...old.readme };
    } else {
      requests.push(target);
    }
  }
  // Batch each level and bound the number of requests even for deeply nested registry paths.
  for (let round = 0; requests.length && round < 8; round++) {
    const level = requests.splice(0);
    const trees = await lookup(
      level.map(({ pkg, path, commit }, i) => query(pkg, i, 'databaseId ' + treeQuery(path, commit))),
    );
    for (const [i, request] of level.entries()) {
      const value = trees[`p${i}`];
      const repo = value !== null && decodeVisibility(value).visibility === 'PUBLIC' ? decodeTree(value) : undefined;
      if (repo && repo.databaseId === request.pkg.github?.id) readTree(request, repo.tree);
      else request.pkg.manifestLookupFailed = true;
    }
  }
  for (const { pkg } of requests) pkg.manifestLookupFailed = true;

  function readTree({ pkg, commit, path, child }: TreeRequest, tree: ReturnType<typeof decodeTree>['tree']) {
    if (tree === null && path) {
      const directory = path.slice(0, -1);
      const start = directory.lastIndexOf('/') + 1;
      requests.push({ pkg, commit, path: directory.slice(0, start), child: directory.slice(start) });
      return;
    }
    const listing = tree?.__typename === 'Tree' ? tree.entries : undefined;
    // A file can replace a subdirectory, but it cannot be a repository root.
    if (
      tree === null ||
      (!path && !listing) ||
      (child && listing?.some((entry) => entry.name === child && entry.type === 'tree'))
    ) {
      pkg.manifestLookupFailed = true;
      return;
    }
    if (pkg.github) pkg.github.treePinned = true;
    // A parent can confirm deletion but its own files never belong to the package.
    const entries = child ? [] : (listing ?? []);
    const files = sourceFiles(entries, pkg.name);
    const markers = new Map([
      ['atlas.config', 'Atlas'],
      ['nimble.lock', 'Nimble'],
      ['pnak.nif', 'pnak'],
    ]);
    pkg.tooling = entries.flatMap((e) => (e.type === 'blob' ? (markers.get(e.name) ?? []) : []));
    const old = previous.get(pkg);
    const missing: FileKey[] = [];
    for (const key of ['manifest', 'readme'] as const) {
      const file = files[key];
      if (!file?.oid) continue;
      pkg[key] = file;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        file.text = old[key].text;
      } else {
        missing.push(key);
      }
    }
    if (missing.length) pending.push({ pkg, missing });
  }
  return pending;
}

function blobQuery(pending: Pending[]) {
  return pending.map(({ pkg, missing }, i) =>
    query(
      pkg,
      `file${i}`,
      'databaseId ' +
        missing.map((key) => `${key}:object(oid:"${pkg[key]?.oid}"){... on Blob{oid isTruncated text}}`).join(' '),
    ),
  );
}

function readBlobs(pending: Pending[], data: GitHubData) {
  for (const [i, { pkg, missing }] of pending.entries()) {
    const value = data[`pfile${i}`];
    const repo = value !== null && decodeVisibility(value).visibility === 'PUBLIC' ? decodeBlobs(value) : undefined;
    if (!repo || repo.databaseId !== pkg.github?.id) {
      if (pkg.unlisted) delete pkg.manifest;
      continue;
    }
    for (const key of missing) {
      const value = repo[key];
      if (value === undefined) throw Error('Missing GitHub blob field: ' + key);
      const file = pkg[key];
      if (
        file &&
        value &&
        value.oid === file.oid &&
        value.text != null &&
        !value.isTruncated &&
        Buffer.byteLength(value.text) <= maxBytes
      ) {
        file.text = value.text;
      }
    }
  }
}

// The first query discovers filenames and immutable OIDs. Fold a few changed
// repositories into the next metadata query, but keep cold-cache reads separate
// so a large README batch doesn't push a release query over GitHub's timeout.
export async function enrichBatch(
  packages: SourcePackage[],
  previous: SourceCache,
  lookup: Lookup = (fields) => githubData(fields),
) {
  let pending: Pending[] = [];
  for (let i = 0; i < packages.length; i += githubBatchSize) {
    const batch = packages.slice(i, i + githubBatchSize);
    const data = await lookup([...metadataQuery(batch, previous), ...blobQuery(pending)], pending.length);
    readBlobs(pending, data);
    pending = await readMetadata(batch, previous, data, lookup);
    if (pending.length > 4 || (pending.length && i + batch.length === packages.length)) {
      readBlobs(pending, await lookup(blobQuery(pending)));
      pending = [];
    }
    if (i % 300 === 0) console.log(`GitHub: ${i + batch.length}/${packages.length}`);
  }
}

async function enrichGithub(packages: SourcePackage[], previous: SourceCache, signal: AbortSignal) {
  let requests = 0;
  async function fetchFields(fields: string[]) {
    requests++;
    return githubData(fields, signal);
  }
  await enrichBatch(packages, previous, async (fields, combinedFiles) => {
    try {
      return await fetchFields(fields);
    } catch (error) {
      console.warn(`GitHub request ${requests}: ${String(error)}`);
      if (githubFailure(error) === 'limit') throw error;
      await sleep(2000, undefined, { signal });
      // Retry transient failures once, splitting an oversized combined query.
      // Never silently publish an empty catalogue.
      if (combinedFiles) {
        const meta = await fetchFields(fields.slice(0, -combinedFiles));
        return { ...meta, ...(await fetchFields(fields.slice(-combinedFiles))) };
      }
      return fetchFields(fields);
    }
  });
  console.log(`GitHub: ${requests} metadata and source requests for ${packages.length} packages`);
  await extraMetadata(packages, signal);
}

export async function extraMetadata(packages: SourcePackage[], signal?: AbortSignal) {
  await collectReleases(
    packages,
    async (fields) => {
      const data = await githubData(fields, signal);
      const pages: Record<string, ReturnType<typeof decodeReleasePage>> = {};
      for (const [key, value] of Object.entries(data)) {
        if (/^p\d+$/.test(key) && value && decodeVisibility(value).visibility === 'PUBLIC')
          pages[key] = decodeReleasePage(value);
      }
      return pages;
    },
    query,
    signal,
  );
  try {
    await findPnakTags(packages, signal);
  } catch (error) {
    signal?.throwIfAborted();
    console.warn(`Optional pnak tag check: ${String(error)}`);
  }
}

// Other supported forges and local builds without a GitHub token.
export const enrichRaw = Effect.fnUntraced(function* (
  packages: SourcePackage[],
  previous: SourceCache,
  wait?: (ms: number) => Promise<unknown>,
) {
  const http = yield* Http;
  const supported = packages.filter(
    (p): p is SourcePackage & { source: Source & { raw: string; path: string } } =>
      !!p.source?.raw && p.source.path != null && p.method === 'git' && segment.test(p.name),
  );
  const gitlab = supported.filter((p): p is typeof p & { source: { gitlab: string } } => !!p.source.gitlab);
  const files = Effect.forEach(
    supported.filter((p) => !p.source.gitlab),
    Effect.fnUntraced(function* (pkg) {
      const { raw, path } = pkg.source;
      const names = {
        manifest: pkg.nimony ? [`${pkg.name}.nimble`, `${pkg.name}.nimk`] : [`${pkg.name}.nimble`],
        readme: ['README.md', 'readme.md', 'README', 'readme'],
      };
      for (const key of ['manifest', 'readme'] as const) {
        for (const name of names[key]) {
          const response = yield* Effect.result(http.get(raw + path + name, maxBytes));
          if (Result.isFailure(response)) {
            if (response.failure.status === 404) continue;
            console.warn(`Unavailable source for ${pkg.name}: ${response.failure.message}`);
            cachedFiles(pkg, previous.get(pkg), [key]);
          } else {
            pkg[key] = { name, text: response.success };
          }
          break;
        }
      }
    }),
    { concurrency: 3, discard: true },
  );
  yield* Effect.all([enrichGitlab(gitlab, previous, wait), files], { concurrency: 2 });
});

class CollectorError extends Data.TaggedError('CollectorError')<{ cause: unknown }> {}

export const loadRegistry = Effect.fnUntraced(function* (previous: SourcePackage[] = [], registryFile?: string) {
  const body =
    registryFile === undefined
      ? yield* (yield* Http).get(registry, registryLimit)
      : yield* Effect.try({
          try: () => {
            if (statSync(registryFile).size > registryLimit) throw Error('Registry exceeds the size limit');
            return readFileSync(registryFile, 'utf8');
          },
          catch: (cause) => new CollectorError({ cause }),
        });
  const rows = yield* decodeRegistry(body);
  const packages: SourcePackage[] = rows.map((pkg) => ({
    name: pkg.name,
    alias: pkg.alias,
    method: pkg.method,
    url: pkg.url,
    source: repository(pkg),
    description: pkg.description,
    tags: pkg.tags,
    author: pkg.author,
    license: pkg.license,
    web: pkg.web ?? undefined,
    docs: pkg.docs,
    doc: pkg.doc,
  }));
  const { projects, incomplete } = yield* discover();
  addNimony(packages, projects);
  if (incomplete) {
    // Even an inactive project is an authoritative observation for its repo.
    const seen = new Set(projects.map((p) => repository({ url: p.html_url }).repo?.toLowerCase()));
    const missing = previous.filter((p) => !seen.has(repository(p).repo?.toLowerCase()));
    // Only carry over the topic match for registered repositories. An old
    // registry entry must never override a fresh one or resurrect a removal.
    const known = new Set(
      missing
        .filter((p) => p.nimony && !p.unlisted)
        .map((p) => repository(p).repo?.toLowerCase())
        .filter(Boolean),
    );
    for (const pkg of packages) {
      if (known.has(pkg.source?.repo?.toLowerCase())) pkg.nimony = true;
    }
    // Recover discovery fields only; counters and blob IDs need a fresh lookup.
    const fallback = missing
      .filter((p) => p.unlisted)
      .map(({ name, url, description, license, tags, web }) => ({ name, url, description, license, tags, web }));
    mergeProjects(packages, fallback);
  }
  return packages;
});

// A public listing identifies the manifest even if its body is temporarily unavailable.
export const includeSource = (p: SourcePackage) => !p.unlisted || !!p.manifest?.name;

export const collect = Effect.fnUntraced(function* (asOfUtc: string, github: boolean, registryFile?: string) {
  let previous: SourcePackage[] = [];
  if (existsSync(cache)) {
    try {
      previous = decodeSources(JSON.parse(readFileSync(cache, 'utf8')));
    } catch {
      console.warn('Invalid source cache, fetching fresh metadata');
    }
  }
  const packages = yield* Effect.provide(loadRegistry(previous, registryFile), httpLive);
  const active = packages.filter((p) => !p.alias);
  const sources = sourceCache(previous);
  const raw = github ? active.filter((p) => !p.source?.repo) : active;
  yield* Effect.all(
    [
      enrichRaw(raw, sources).pipe(Effect.provide(httpLive)),
      github
        ? Effect.tryPromise({
            try: (signal) =>
              enrichGithub(
                active.filter((p) => p.source?.repo),
                sources,
                signal,
              ),
            catch: (cause) => new CollectorError({ cause }),
          })
        : Effect.void,
    ],
    { concurrency: 2 },
  );
  // Keep failed topic lookups in the source cache so offline replay can protect weekly history.
  const result = packages.filter((pkg) => includeSource(pkg) || pkg.manifestLookupFailed);
  for (const pkg of result) {
    const prior = sources.get(pkg);
    for (const key of ['manifest', 'readme'] as const) {
      const file = pkg[key];
      // Older caches have no timestamp. Preserve that uncertainty on a failed lookup.
      if (file) pkg[key] = { ...file, observedAt: file === prior?.[key] ? (file.observedAt ?? null) : asOfUtc };
    }
  }
  return yield* Effect.try({
    try: () => {
      const rows = decodeSources(result);
      mkdirSync('.cache', { recursive: true });
      writeFileSync(`${cache}.tmp`, JSON.stringify(rows));
      renameSync(`${cache}.tmp`, cache);
      return rows;
    },
    catch: (cause) => new CollectorError({ cause }),
  });
});

// pnak reads .nimble, not .nimk. Older tags sometimes still include a
// compatible manifest. Verify the file exists at that tag before recommending it.
export async function findPnakTags(packages: SourcePackage[], signal?: AbortSignal) {
  const targets = packages.filter((p) => p.source?.repo && !p.source.path && p.manifest?.name?.endsWith('.nimk'));
  for (let i = 0; i < targets.length; i += 20) {
    const batch = targets.slice(i, i + 20);
    const tags = await githubData(
      batch.map((pkg, j) =>
        query(
          pkg,
          j,
          'refs(refPrefix:"refs/tags/",first:8,orderBy:{field:TAG_COMMIT_DATE,direction:DESC}){nodes{name}}',
        ),
      ),
      signal,
    );
    const pending: { pkg: SourcePackage; names: string[]; file: string }[] = [];
    for (const [j, pkg] of batch.entries()) {
      const value = tags[`p${j}`];
      if (!value || decodeVisibility(value).visibility !== 'PUBLIC') continue;
      const names = (decodeRefs(value).refs?.nodes ?? [])
        .map((tag) => tag.name)
        .filter((name) => /^v?\d+(?:\.\d+){1,3}$/.test(name));
      if (names.length && pkg.manifest) pending.push({ pkg, names, file: pkg.manifest.name.slice(0, -5) });
    }
    if (!pending.length) continue;
    const data = await githubData(
      pending.map(({ pkg, names, file }, j) =>
        query(
          pkg,
          j,
          names.map((tag, k) => `t${k}:object(expression:"refs/tags/${tag}:${file}.nimble"){__typename}`).join(' '),
        ),
      ),
      signal,
    );
    for (const [j, { pkg, names }] of pending.entries()) {
      const value = data[`p${j}`];
      if (!value || decodeVisibility(value).visibility !== 'PUBLIC') continue;
      const repo = decodeFields(value);
      pkg.pnakTag = names.find((_, k) => repo[`t${k}`] && decodeTag(repo[`t${k}`]).__typename === 'Blob');
    }
  }
}

// Only query canonical GitHub paths parsed by repository(). A moved project
// may resolve to another name; a failed network request is not a missing repo.
export async function resolveRepos(names: string[], signal?: AbortSignal) {
  const resolved = new Map<string, string | null>();
  for (let i = 0; i < names.length; i += 40) {
    const batch = names.slice(i, i + 40);
    const data = await githubData(
      batch.map((repo, j) => query({ source: { repo } }, j, 'nameWithOwner')),
      signal,
    );
    for (const [j, name] of batch.entries()) {
      const repo = data[`p${j}`];
      if (repo === undefined) continue;
      resolved.set(
        name,
        repo && decodeVisibility(repo).visibility === 'PUBLIC'
          ? decodeRepoName(repo).nameWithOwner.toLowerCase()
          : null,
      );
    }
  }
  return resolved;
}
