import { cachedFiles, get, maxBytes, sourceFiles } from './files.mjs';

// Retry-After can be a number of seconds or an HTTP date. GitLab also
// publishes the window reset as a Unix timestamp on some responses.
function retryDelay(headers, attempt) {
  const after = headers.get('retry-after');
  if (/^\d+$/.test(after)) return Number(after) * 1000;
  const reset = Date.parse(after) || Date.parse(headers.get('ratelimit-resettime')) ||
    Number(headers.get('ratelimit-reset')) * 1000;
  if (reset > Date.now()) return reset - Date.now() + 1000;
  return 5000 * 2 ** attempt;
}

// A projects(fullPaths: ...) selection shares a set of blob paths. Bound both
// the cross product of paths and the anonymous query cost (200 on GitLab.com).
const groupSize = 15;
const batchSize = groupSize * 3;
const endpoint = 'https://gitlab.com/api/graphql';

function selection(group, i, { directory, cursor = null, paths }) {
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
function prefetch(group, previous) {
  const paths = new Set();
  for (const pkg of group) {
    if (previous.get(pkg.url)?.source?.gitlab) continue;
    for (const name of ['README.md', 'readme.md', 'README.rst', '.nimble', `${pkg.name}.nimble`, `${pkg.name.toLowerCase()}.nimble`]) {
      paths.add(pkg.source.path + name);
    }
  }
  return [...paths];
}

function readFile(pkg, key, file, blobs) {
  const path = pkg.source.path + file.name;
  const match = blobs?.nodes?.find(b => b.path === path && b.oid === file.oid);
  if (!match) return false;
  if (match.rawTextBlob && Buffer.byteLength(match.rawTextBlob) <= maxBytes) {
    pkg[key] = { ...file, text: match.rawTextBlob };
  }
  return true;
}

async function collectBatch(batch, previous, lookup, fallback) {
  const directory = batch[0].source.path.slice(0, -1);
  const repos = await lookup(batch, group => ({ directory, paths: prefetch(group, previous) }));
  const missing = new Map();
  // Once a tree lookup succeeds, never revive deleted files or repositories
  // just because another project needs a second request that might fail.
  for (const pkg of batch) {
    if (!repos.get(pkg.source.gitlab.toLowerCase())?.tree) fallback.set(pkg, []);
  }
  let reused = 0;
  for (const pkg of batch) {
    const id = pkg.source.gitlab.toLowerCase();
    const repo = repos.get(id);
    if (!repo?.tree) continue;
    const entries = [];
    let files = repo.tree.blobs;
    for (let page = 1; page <= 10; page++) {
      for (const { name, sha } of files.nodes) entries.push({ name, oid: sha, type: 'blob' });
      if (!files.pageInfo.hasNextPage || page === 10) break;
      const cursor = files.pageInfo.endCursor;
      const next = await lookup([pkg], () => ({ directory, cursor, paths: [] }));
      files = next.get(id)?.tree?.blobs;
      if (!files) break;
    }
    const old = previous.get(pkg.url);
    const unresolved = [];
    fallback.set(pkg, unresolved);
    if (!files) continue;
    for (const [key, file] of Object.entries(sourceFiles(entries, pkg.name))) {
      if (!file?.oid) continue;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        pkg[key] = { ...file, text: old[key].text };
        reused++;
      } else if (!readFile(pkg, key, file, repo.blobs)) {
        unresolved.push(key);
        if (!missing.has(pkg)) missing.set(pkg, []);
        missing.get(pkg).push({ key, file });
      }
    }
  }
  if (missing.size) {
    const extra = await lookup([...missing.keys()], group => ({
      paths: [...new Set(group.flatMap(p => missing.get(p).map(({ file }) => p.source.path + file.name)))],
    }));
    for (const [pkg, files] of missing) {
      const repo = extra.get(pkg.source.gitlab.toLowerCase());
      for (const { key, file } of files) readFile(pkg, key, file, repo?.blobs);
    }
  }
  return reused;
}

// GitLab's hourly limit applies to the whole queue. Never retry before the
// requested time, or hold the entire site build waiting for the next hour.
export async function enrichGitlab(packages, previous, wait) {
  if (!packages.length) return;
  let requests = 0, reused = 0, budget = 120_000;
  let token = process.env.GITLAB_TOKEN;
  async function request(query, auth) {
    const headers = { 'Content-Type': 'application/json' };
    if (auth && token) headers.Authorization = `Bearer ${token}`;
    let delay = requests ? 650 : 0;
    for (let attempt = 0; ; attempt++) {
      if (delay) await wait(delay);
      requests++;
      try {
        const body = await get(endpoint, 16 * 1024 * 1024, { method: 'POST', headers, body: JSON.stringify({ query }) });
        const { data, errors } = JSON.parse(body);
        if (!data || errors?.length) throw new Error(errors?.[0]?.message || 'No data from GitLab GraphQL');
        return data;
      } catch (error) {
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
  async function lookup(batch, options, auth = !!token) {
    const fields = [];
    for (let i = 0; i < batch.length; i += groupSize) {
      const group = batch.slice(i, i + groupSize);
      fields.push(selection(group, fields.length, options(group)));
    }
    const query = `query { ${fields.join('\n')} }`;
    let data;
    try {
      if (query.length > 10_000) throw new Error('GitLab query too long');
      data = await request(query, auth);
    } catch (error) {
      if (batch.length < 2 || !/complexity|query too long|too large|timed? out/i.test(error.message)) throw error;
      const half = Math.floor(batch.length / 2);
      const first = await lookup(batch.slice(0, half), options, auth);
      const second = await lookup(batch.slice(half), options, auth);
      return new Map([...first, ...second]);
    }
    const projects = new Map();
    for (const [i] of fields.entries()) {
      const { nodes } = data[`p${i}`];
      for (const item of nodes) {
        if (item?.visibility !== 'public') continue;
        // A public project can restrict its repository to members. Do not
        // publish content obtained with membership privileges.
        if (auth && item.maxAccessLevel?.integerValue !== 0) return lookup(batch, options, false);
        projects.set(item.fullPath.toLowerCase(), item.repository);
      }
    }
    return projects;
  }
  const fallback = new Map();
  const batches = [];
  for (const group of Map.groupBy(packages, pkg => pkg.source.path).values()) {
    for (let i = 0; i < group.length; i += batchSize) batches.push(group.slice(i, i + batchSize));
  }
  for (const [i, batch] of batches.entries()) {
    try {
      reused += await collectBatch(batch, previous, lookup, fallback);
    } catch (error) {
      const deferred = error.status === 429 ? batches.slice(i).flat() : batch;
      for (const pkg of deferred) cachedFiles(pkg, previous.get(pkg.url), fallback.get(pkg));
      console.warn(`GitLab: ${error.message}; using cached files where available for ${deferred.length} projects`);
      if (error.status === 429) break;
    }
  }
  console.log(`GitLab: ${packages.length} projects, API requests: ${requests}, unchanged files reused: ${reused}`);
}
