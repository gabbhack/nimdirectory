import { cachedFiles, get, HttpError, maxBytes, sourceFiles } from './files.ts';
import type { FileKey, SourceFile } from './files.ts';
import type { SourceCache, SourcePackage } from './sources.ts';

type GitlabPackage = SourcePackage & {source: {path: string, gitlab: string}};

type Options = {directory?: string, cursor?: string | null, paths: string[]};
type Selections = (group: GitlabPackage[]) => Options;
type RequestError = { path?: [string, string, number, ...string[]], message: string };
type TreeNode = {name: string, sha: string};

interface Repository {
  tree?: {blobs: {nodes: TreeNode[], pageInfo: {hasNextPage: boolean, endCursor: string}}};
  blobs?: {nodes?: {path: string, oid: string, rawTextBlob: string}[], partial?: boolean};
}

interface Project {
  fullPath: string;
  visibility: string;
  maxAccessLevel?: {integerValue: number};
  repository?: Repository;
}

type Results = Map<GitlabPackage, Repository | null>;
type Lookup = (batch: GitlabPackage[], options: Selections, auth?: boolean) => Promise<Results>;
type ResponseBody = {data: Record<string, {nodes: Project[]}>, errors: RequestError[]};


// Retry-After can be a number of seconds or an HTTP date. GitLab also
// publishes the window reset as a Unix timestamp on some responses.
function retryDelay(headers: Headers, attempt: number) {
  const after = headers.get('retry-after') ?? '';
  if (/^\d+$/.test(after)) return Number(after) * 1000;
  const reset = Date.parse(after) || Date.parse(headers.get('ratelimit-resettime') ?? '') ||
    Number(headers.get('ratelimit-reset')) * 1000;
  if (reset > Date.now()) return reset - Date.now() + 1000;
  return 5000 * 2 ** attempt;
}

// A projects(fullPaths: ...) selection shares a set of blob paths. Bound both
// the cross product of paths and the anonymous query cost (200 on GitLab.com).
const groupSize = 15;
const batchSize = groupSize * 3;
const endpoint = 'https://gitlab.com/api/graphql';

function selection(group: GitlabPackage[], i: number, { directory, cursor = null, paths }: Options) {
  const repos = [...new Set(group.map(p => p.source.gitlab))];
  const tree = directory == null ? '' : `tree(path:${JSON.stringify(directory)}){
    blobs(first:100,after:${JSON.stringify(cursor)}){nodes{name sha} pageInfo{hasNextPage endCursor}}
  }`;
  const files = paths.length ? `blobs(paths:${JSON.stringify(paths)},first:${paths.length}){nodes{path oid rawTextBlob}}` : '';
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
    for (const name of ['README.md', 'readme.md', 'README.rst', '.nimble', `${pkg.name}.nimble`, `${pkg.name.toLowerCase()}.nimble`]) {
      paths.add(pkg.source.path + name);
    }
  }
  return [...paths];
}

function readFile(pkg: GitlabPackage, key: FileKey, file: SourceFile, blobs: Repository['blobs']) {
  const path = pkg.source.path + file.name;
  const match = blobs?.nodes?.find(b => b?.path === path && b.oid === file.oid);
  if (!match || (blobs?.partial && match.rawTextBlob == null)) return false;
  if (match.rawTextBlob && Buffer.byteLength(match.rawTextBlob) <= maxBytes) {
    pkg[key] = { ...file, text: match.rawTextBlob };
  }
  return true;
}

async function collectBatch(batch: GitlabPackage[], previous: SourceCache, lookup: Lookup) {
  const directory = batch[0].source.path.slice(0, -1);
  const repos = await lookup(batch, group => ({ directory, paths: prefetch(group, previous) }));
  const missing = new Map<GitlabPackage, {key: FileKey, file: SourceFile}[]>();
  const paged = [];
  let reused = 0;

  function processTree(pkg: GitlabPackage, nodes: TreeNode[]) {
    const old = previous.get(pkg);
    const entries = nodes.map(({ name, sha }) => ({ name, oid: sha, type: 'blob' }));
    const files = sourceFiles(entries, pkg.name);
    for (const key of ['manifest', 'readme'] as const) {
      const file = files[key];
      if (!file?.oid) continue;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        pkg[key] = { ...file, text: old[key].text };
        reused++;
      } else if (!readFile(pkg, key, file, repos.get(pkg)?.blobs)) {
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
    if (files.pageInfo.hasNextPage) paged.push({pkg, files});
    else processTree(pkg, files.nodes);
  }

  pagination: for (let {pkg, files} of paged) {
    const nodes = [...files.nodes];
    for (let page = 2; page <= 10 && files.pageInfo.hasNextPage; page++) {
      const cursor = files.pageInfo.endCursor;
      const next = await lookup([pkg], () => ({ directory, cursor, paths: [] }));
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
    const extra = await lookup([...missing.keys()], group => ({
      paths: [...new Set(group.flatMap(p => (missing.get(p) ?? []).map(({ file }) => p.source.path + file.name)))],
    }));
    for (const [pkg, files] of missing) {
      const blobs = extra.get(pkg)?.blobs;
      for (const { key, file } of files) {
        if (readFile(pkg, key, file, blobs)) continue;
        if (!extra.has(pkg) || blobs?.partial) cachedFiles(pkg, previous.get(pkg), [key]);
      }
    }
  }
  return reused;
}

// GraphQL indices refer to returned nodes, not the order of fullPaths in the
// query. If a node itself is null, only *unmatched* projects are ambiguous.
function indexGroup(nodes: Project[], errors: RequestError[]) {
  if (!Array.isArray(nodes)) return null;
  const failed = new Set<Project>();
  let unidentified = false;
  for (const { path } of errors) {
    if (!path) return null;
    const [, field, index] = path;
    if (field !== 'nodes' || !Number.isInteger(index) || index < 0 || index >= nodes.length) return null;
    const item = nodes[index];
    if (!item?.fullPath) {
      unidentified = true;
    } else if (path[3] === 'repository' && path[4] === 'blobs' && item.repository) {
      // A file read failure does not invalidate the tree or other verified
      // blobs. Retry missing content by path, never a confirmed deletion.
      item.repository.blobs = { ...item.repository.blobs, partial: true };
    } else {
      failed.add(item);
    }
  }
  const byPath = new Map<string, Project>();
  for (const item of nodes) {
    if (item?.fullPath) byPath.set(item.fullPath.toLowerCase(), item);
  }
  return { byPath, failed, unidentified };
}

// GitLab's hourly limit applies to the whole queue. Never retry before the
// requested time, or hold the entire site build waiting for the next hour.
export async function enrichGitlab(packages: GitlabPackage[], previous: SourceCache, wait: (ms: number) => Promise<unknown>) {
  if (!packages.length) return;
  let requests = 0, reused = 0, budget = 120_000;
  let token = process.env.GITLAB_TOKEN;
  let rateLimited = false;
  async function request(query: string, auth: boolean): Promise<ResponseBody> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (auth && token) headers.Authorization = `Bearer ${token}`;
    let delay = requests ? 650 : 0;
    for (let attempt = 0; ; attempt++) {
      if (delay) await wait(delay);
      requests++;
      try {
        const body = await get(endpoint, 16 * 1024 * 1024, { method: 'POST', headers, body: JSON.stringify({ query }) });
        const { data, errors = [] } = JSON.parse(body);
        if (!data) throw new Error(errors[0]?.message || 'No data from GitLab GraphQL');
        if (errors.length) console.warn(`GitLab: partial GraphQL response (${errors.length} errors)`);
        return { data, errors };
      } catch (error) {
        if (!(error instanceof HttpError)) throw error;
        if (error.status === 401 && auth) {
          token = undefined;
          console.warn('GitLab rejected GITLAB_TOKEN; continuing anonymously');
          return request(query, false);
        }
        if (error.status !== 429) throw error;
        delay = Math.max(650, retryDelay(error.headers, attempt));
        if (attempt >= 2 || delay > budget) throw error;
        budget -= delay;
        console.warn(`GitLab rate limit: retrying in ${Math.ceil(delay / 1000)}s`);
      }
    }
  }

  async function split(batch: GitlabPackage[], options: Selections, auth: boolean): Promise<Results> {
    if (batch.length < 2) return new Map();
    const half = Math.floor(batch.length / 2);
    const first = await lookup(batch.slice(0, half), options, auth);
    const second = await lookup(batch.slice(half), options, auth);
    return new Map([...first, ...second]);
  }

  // Map entries are authoritative, including null for a missing or private
  // repository. An absent key means its request failed and permits fallback.
  async function lookup(batch: GitlabPackage[], options: Selections, auth = !!token): Promise<Results> {
    if (rateLimited) return new Map();
    const groups = [];
    for (let i = 0; i < batch.length; i += groupSize) groups.push(batch.slice(i, i + groupSize));
    const fields = groups.map((group, i) => selection(group, i, options(group)));
    const query = `query { ${fields.join('\n')} }`;
    try {
      if (query.length > 10_000) throw new Error('GitLab query too long');
      const { data, errors } = await request(query, auth);
      const aliases = groups.map((_, i) => `p${i}`);
      if (errors.some(e => !Array.isArray(e.path) || !aliases.includes(e.path[0]))) {
        return split(batch, options, auth);
      }

      const projects: Results = new Map();
      const retry = [], anonymous = [];
      for (const [i, group] of groups.entries()) {
        const alias = aliases[i];
        const result = indexGroup(data[alias]?.nodes, errors.filter(e => e.path?.[0] === alias));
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
          } else if (auth && item.maxAccessLevel?.integerValue !== 0) {
            // A public project can restrict its repository to members.
            anonymous.push(pkg);
          } else {
            projects.set(pkg, item.repository ?? null);
          }
        }
      }
      if (retry.length && batch.length > 1) {
        const recovered = retry.length === 1 ? await lookup(retry, options, auth) : await split(retry, options, auth);
        for (const [pkg, repo] of recovered) projects.set(pkg, repo);
      }
      if (anonymous.length) {
        const verified = await lookup(anonymous, options, false);
        for (const [pkg, repo] of verified) projects.set(pkg, repo);
      }
      return projects;
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      const splittable = error.name === 'TimeoutError' || /complexity|query too long|too large|timed? out/i.test(error.message);
      if (batch.length > 1 && splittable) return split(batch, options, auth);
      if (error instanceof HttpError && error.status === 429) rateLimited = true;
      console.warn(`GitLab: ${error.message}; using cached files where available`);
      return new Map();
    }
  }

  for (const group of Map.groupBy(packages, pkg => pkg.source.path).values()) {
    for (let i = 0; i < group.length; i += batchSize) {
      reused += await collectBatch(group.slice(i, i + batchSize), previous, lookup);
    }
  }
  console.log(`GitLab: ${packages.length} projects, API requests: ${requests}, unchanged files reused: ${reused}`);
}
