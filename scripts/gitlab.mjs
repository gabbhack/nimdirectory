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
    if (previous.get(pkg)?.source?.gitlab) continue;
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

async function collectBatch(batch, previous, lookup) {
  const directory = batch[0].source.path.slice(0, -1);
  const repos = await lookup(batch, group => ({ directory, paths: prefetch(group, previous) }));
  const missing = new Map();
  const paged = [];
  let reused = 0;

  function processTree(pkg, nodes) {
    const old = previous.get(pkg);
    const entries = nodes.map(({ name, sha }) => ({ name, oid: sha, type: 'blob' }));
    for (const [key, file] of Object.entries(sourceFiles(entries, pkg.name))) {
      if (!file?.oid) continue;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        pkg[key] = { ...file, text: old[key].text };
        reused++;
      } else if (!readFile(pkg, key, file, repos.get(pkg).blobs)) {
        if (!missing.has(pkg)) missing.set(pkg, []);
        missing.get(pkg).push({ key, file });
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
    if (files.pageInfo.hasNextPage) paged.push(pkg);
    else processTree(pkg, files.nodes);
  }

  for (const pkg of paged) {
    let files = repos.get(pkg).tree.blobs;
    const nodes = [...files.nodes];
    for (let page = 2; page <= 10 && files.pageInfo.hasNextPage; page++) {
      const cursor = files.pageInfo.endCursor;
      const next = await lookup([pkg], () => ({ directory, cursor, paths: [] }));
      if (!next.has(pkg)) break; // An incomplete tree cannot establish deletions.
      files = next.get(pkg)?.tree?.blobs;
      if (!files) break;
      nodes.push(...files.nodes);
    }
    if (!files) continue;
    if (files.pageInfo.hasNextPage) cachedFiles(pkg, previous.get(pkg));
    else processTree(pkg, nodes);
  }

  if (missing.size) {
    const extra = await lookup([...missing.keys()], group => ({
      paths: [...new Set(group.flatMap(p => missing.get(p).map(({ file }) => p.source.path + file.name)))],
    }));
    for (const [pkg, files] of missing) {
      if (!extra.has(pkg)) {
        cachedFiles(pkg, previous.get(pkg), files.map(f => f.key));
        continue;
      }
      for (const { key, file } of files) readFile(pkg, key, file, extra.get(pkg)?.blobs);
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
  let rateLimited = false;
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

  // Map entries are authoritative, including null for a missing or private
  // repository. An absent key means its request failed and permits fallback.
  async function lookup(batch, options, auth = !!token) {
    if (rateLimited) return new Map();
    const groups = [];
    for (let i = 0; i < batch.length; i += groupSize) groups.push(batch.slice(i, i + groupSize));
    const fields = groups.map((group, i) => selection(group, i, options(group)));
    const query = `query { ${fields.join('\n')} }`;
    try {
      if (query.length > 10_000) throw new Error('GitLab query too long');
      const data = await request(query, auth);
      const projects = new Map();
      for (const [i, group] of groups.entries()) {
        const byPath = new Map();
        for (const item of data[`p${i}`].nodes) {
          if (item?.visibility !== 'public') continue;
          // A public project can restrict its repository to members. Do not
          // publish content obtained with membership privileges.
          if (auth && item.maxAccessLevel?.integerValue !== 0) return lookup(batch, options, false);
          byPath.set(item.fullPath.toLowerCase(), item.repository);
        }
        for (const pkg of group) projects.set(pkg, byPath.get(pkg.source.gitlab.toLowerCase()) ?? null);
      }
      return projects;
    } catch (error) {
      const splittable = error.name === 'TimeoutError' || /complexity|query too long|too large|timed? out/i.test(error.message);
      if (batch.length > 1 && splittable) {
        const half = Math.floor(batch.length / 2);
        const first = await lookup(batch.slice(0, half), options, auth);
        const second = await lookup(batch.slice(half), options, auth);
        return new Map([...first, ...second]);
      }
      if (error.status === 429) rateLimited = true;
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
