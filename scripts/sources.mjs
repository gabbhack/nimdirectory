// Network access is confined to the build. Never check out a repository or run
// a package's NimScript to obtain metadata.
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

import { collectReleases, readReleases, releasesQuery } from './releases.mjs';

const registry = 'https://raw.githubusercontent.com/nim-lang/packages/master/packages.json';
const cache = '.cache/sources.json';
const maxBytes = 512 * 1024;
const topics = ['nimony', 'nim3'];
const segment = /^[a-z\d_][a-z\d_.-]*$/i;

export function webUrl(value) {
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch { /* Optional, sometimes missing or malformed. */ }
  return '';
}

export function repository(pkg) {
  if (!webUrl(pkg.url)) return {};
  const url = new URL(pkg.url);
  const parts = url.pathname.replace(/\.git\/?$/, '').split('/').filter(Boolean);
  const subdir = pkg.subdir || url.searchParams.get('subdir') || '';
  const host = url.hostname.replace(/^www\./, '');
  const repo = parts.join('/');
  const path = subdir ? `${subdir}/` : '';
  const owner = host === 'git.sr.ht' ? parts[0]?.replace(/^~/, '') : parts[0];
  if (parts.length !== 2 || !segment.test(owner) || !segment.test(parts[1]) ||
      (subdir && !subdir.split('/').every(part => segment.test(part)))) return { url: url.href };
  const base = `https://${host}/${repo}`;
  switch (host) {
    case 'github.com': return { url: base, repo, path, raw: `https://raw.githubusercontent.com/${repo}/HEAD/`, blob: `${base}/blob/HEAD/` };
    case 'git.sr.ht': return { url: base, path, raw: `${base}/blob/HEAD/`, blob: `${base}/tree/HEAD/item/` };
    case 'gitlab.com': return { url: base, path, raw: `${base}/-/raw/HEAD/`, blob: `${base}/-/blob/HEAD/` };
    case 'codeberg.org': return { url: base, path, raw: `${base}/raw/branch/main/`, blob: `${base}/src/branch/main/` };
    case 'bitbucket.org': return { url: base, path, raw: `${base}/raw/HEAD/`, blob: `${base}/src/HEAD/` };
    default: return { url: url.href };
  }
}

async function get(url, limit) {
  const headers = {};
  if (url.startsWith('https://api.github.com/') && process.env.GH_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;
  }
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000), redirect: 'error' });
  if (res.status === 404) return '';
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  if (res.headers.get('content-type')?.startsWith('text/html')) throw new Error(`Not a raw file: ${url}`);
  let body = '', bytes = 0;
  for await (const chunk of res.body.pipeThrough(new TextDecoderStream())) {
    bytes += Buffer.byteLength(chunk);
    if (bytes > limit) throw new Error(`Too large: ${url}`);
    body += chunk;
  }
  return body;
}

// pnak search --nimony looks for both topics. One repo may have both, or
// already be listed in Nimble; never merge different repos by name alone.
export function addNimony(packages, projects) {
  const active = projects.filter(p => !p.private && !p.archived && !p.fork);
  mergeProjects(packages, active.map(p => ({
    name: p.name, url: p.html_url, description: p.description || '', license: p.license?.spdx_id || '',
    tags: p.topics || [], web: p.homepage, stars: p.stargazers_count, updated: p.pushed_at, forks: p.forks_count,
  })));
}

function mergeProjects(packages, projects) {
  const known = new Map(packages.filter(p => p.source.repo).map(p => [p.source.repo.toLowerCase(), p]));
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

async function discover() {
  const projects = [];
  for (const topic of topics) {
    for (let page = 1; page <= 10; page++) {
      const url = `https://api.github.com/search/repositories?q=topic:${topic}+language:Nim+is:public+archived:false+fork:false&per_page=100&page=${page}`;
      const { items } = JSON.parse(await get(url, 4_000_000));
      projects.push(...items);
      if (items.length < 100) break;
    }
  }
  return projects;
}

// Batching avoids thousands of REST calls and stays within the Actions token
// budget. gh returns a non-zero status for partial data (e.g. deleted repos).
async function graphql(fields) {
  const stdout = await new Promise((resolve, reject) => {
    const request = execFile('gh', ['api', 'graphql', '--input', '-'], {
      timeout: 60000, maxBuffer: 32 * 1024 * 1024,
    }, (error, output) => {
      if (error && !output) reject(error);
      else resolve(output);
    });
    request.stdin.on('error', reject);
    request.stdin.end(JSON.stringify({ query: `query { ${fields.join('\n')} }` }));
  });
  const response = JSON.parse(stdout);
  if (!response.data || response.errors?.some(e => e.type !== 'NOT_FOUND')) {
    throw new Error(response.errors?.[0]?.message || 'No data from GitHub GraphQL');
  }
  return response.data;
}

function query(pkg, i, fields) {
  const [owner, name] = pkg.source.repo.split('/');
  return `p${i}:repository(owner:"${owner}",name:"${name}"){visibility ${fields}}`;
}

function blob(field, oid) {
  return `${field}:object(oid:"${oid}"){... on Blob{isTruncated text}}`;
}

export function sourceFiles(entries, name) {
  const files = entries.filter(e => e.type === 'blob');
  const manifests = files.filter(e => segment.test(e.name) && /\.(nimble|nimk)$/i.test(e.name));
  const manifest = manifests.find(e => e.name.split('.').slice(0, -1).join('.').toLowerCase() === name.toLowerCase())
    || (manifests.length === 1 ? manifests[0] : null);
  const readme = files.find(e => /^readme\.(md|markdown|mdown)$/i.test(e.name))
    || files.find(e => /^readme(\.(rst|txt))?$/i.test(e.name));
  return { manifest, readme };
}

export async function enrichBatch(batch, previous, lookup = graphql) {
  const data = await lookup(batch.map((pkg, i) => query(pkg, i, `
    databaseId nameWithOwner createdAt stargazerCount forkCount isArchived latestRelease{tagName url}
    issues(states:OPEN){totalCount} pullRequests(states:OPEN){totalCount}
    ${releasesQuery(6)}
    defaultBranchRef{target{... on Commit{committedDate}}}
    tree:object(expression:"HEAD:${pkg.source.path.slice(0, -1)}"){... on Tree{entries{name oid type}}}
  `)));
  const requests = [], pending = [];
  for (const [i, pkg] of batch.entries()) {
    const repo = data[`p${i}`];
    if (repo?.visibility !== 'PUBLIC') continue;
    pkg.stars = repo.stargazerCount;
    pkg.forks = repo.forkCount;
    pkg.archived = repo.isArchived;
    pkg.updated = repo.defaultBranchRef?.target.committedDate;
    pkg.release = repo.latestRelease;
    pkg.github = {
      id: repo.databaseId, name: repo.nameWithOwner, created: repo.createdAt.slice(0, 10),
      issues: repo.issues.totalCount, pulls: repo.pullRequests.totalCount, ...readReleases(repo),
    };
    const files = sourceFiles(repo.tree?.entries || [], pkg.name);
    const old = previous.get(pkg.url);
    const fields = [];
    for (const [key, file] of Object.entries(files)) {
      if (!file) continue;
      pkg[key] = file;
      if (old?.[key]?.oid === file.oid && old[key].text != null) {
        file.text = old[key].text;
      } else {
        fields.push(blob(key, file.oid));
        pending.push({ i, file, key });
      }
    }
    if (fields.length) requests.push(query(pkg, i, fields.join(' ')));
  }
  if (!requests.length) return;
  const blobs = await lookup(requests);
  for (const { i, file, key } of pending) {
    const repo = blobs[`p${i}`];
    const value = repo?.[key];
    if (repo?.visibility === 'PUBLIC' && value?.text && !value.isTruncated && Buffer.byteLength(value.text) <= maxBytes) {
      file.text = value.text;
    }
  }
}

async function enrichGithub(packages, previous) {
  for (let i = 0; i < packages.length; i += 30) {
    const batch = packages.slice(i, i + 30);
    try {
      await enrichBatch(batch, previous);
    } catch (error) {
      console.warn(`GitHub batch ${i}: ${error.message}`);
      await sleep(2000);
      // Retry transient failures once. Do not silently deploy an empty catalog.
      await enrichBatch(batch, previous);
    }
    if (i % 300 === 0) console.log(`GitHub: ${i + batch.length}/${packages.length}`);
  }
  await extraMetadata(packages);
}

export async function extraMetadata(packages) {
  await collectReleases(packages, graphql, query);
  try { await findPnakTags(packages); }
  catch (error) { console.warn(`Optional pnak tag check: ${error.message}`); }
}

// Other supported forges and local builds without a GitHub token.
export async function enrichRaw(packages, previous) {
  const queue = packages.values();
  let nextGitlabRequest = 0;
  async function throttleGitlab() {
    // Each worker reserves a separate slot; a per-worker delay still caused 429s.
    const now = Date.now();
    const slot = Math.max(now, nextGitlabRequest);
    nextGitlabRequest = slot + 1300;
    await sleep(slot - now);
  }
  async function worker() {
    for (const pkg of queue) {
      const { raw, path } = pkg.source;
      if (!raw || pkg.method !== 'git' || !segment.test(pkg.name)) continue;
      const names = {
        manifest: pkg.nimony ? [`${pkg.name}.nimble`, `${pkg.name}.nimk`] : [`${pkg.name}.nimble`],
        readme: ['README.md', 'readme.md', 'README', 'readme'],
      };
      try {
        for (const [key, choices] of Object.entries(names)) {
          for (const name of choices) {
            if (raw.startsWith('https://gitlab.com/')) await throttleGitlab();
            const text = await get(raw + path + name, maxBytes);
            if (text) { pkg[key] = { name, text }; break; }
          }
        }
      } catch (err) {
        console.warn(`Unavailable source for ${pkg.name}: ${err.message}`);
        const old = previous.get(pkg.url);
        if (old) {
          pkg.manifest ??= old.manifest;
          pkg.readme ??= old.readme;
        }
      }
    }
  }
  await Promise.all(Array.from({ length: 3 }, worker));
}

export async function loadRegistry(previous = []) {
  const packages = JSON.parse(await get(registry, 8_000_000)).map(pkg => ({
    name: pkg.name, alias: pkg.alias, method: pkg.method, url: pkg.url, source: repository(pkg),
    description: pkg.description, tags: pkg.tags, author: pkg.author, license: pkg.license,
    web: pkg.web, docs: pkg.docs, doc: pkg.doc,
  }));
  if (!packages.length) throw new Error('Empty Nimble registry');
  try {
    addNimony(packages, await discover());
  } catch (err) {
    console.warn(`Nimony topic search: ${err.message}`);
    // Only carry over the topic match for registered repositories. An old
    // registry entry must never override a fresh one or resurrect a removal.
    const known = new Set(previous.filter(p => p.nimony && !p.unlisted)
      .map(p => repository(p).repo?.toLowerCase()).filter(Boolean));
    for (const pkg of packages) {
      if (known.has(pkg.source.repo?.toLowerCase())) pkg.nimony = true;
    }
    // Recover discovery fields only; counters and blob IDs need a fresh lookup.
    const projects = previous.filter(p => p.unlisted).map(({ name, url, description, license, tags, web }) =>
      ({ name, url, description, license, tags, web }));
    mergeProjects(packages, projects);
  }
  return packages;
}

export async function collect() {
  const previous = existsSync(cache) ? JSON.parse(readFileSync(cache, 'utf8')) : [];
  const packages = await loadRegistry(previous);
  const active = packages.filter(p => !p.alias);
  const byUrl = new Map(previous.map(p => [p.url, p]));
  if (process.env.NIMDIR_GITHUB === '1') {
    await Promise.all([
      enrichGithub(active.filter(p => p.source.repo), byUrl),
      enrichRaw(active.filter(p => !p.source.repo), byUrl),
    ]);
  } else {
    await enrichRaw(active, byUrl);
  }
  const result = packages.filter(p => !p.unlisted || p.manifest?.text);
  writeFileSync(`${cache}.tmp`, JSON.stringify(result));
  renameSync(`${cache}.tmp`, cache);
  return result;
}

// pnak reads .nimble, not .nimk. Older tags sometimes still include a
// compatible manifest. Verify the file exists at that tag before recommending it.
export async function findPnakTags(packages) {
  const targets = packages.filter(p => p.source?.repo && !p.source.path && p.manifest?.name?.endsWith('.nimk'));
  for (let i = 0; i < targets.length; i += 20) {
    const batch = targets.slice(i, i + 20);
    const tags = await graphql(batch.map((pkg, j) => query(pkg, j,
      'refs(refPrefix:"refs/tags/",first:8,orderBy:{field:TAG_COMMIT_DATE,direction:DESC}){nodes{name}}')));
    const pending = [];
    for (const [j, pkg] of batch.entries()) {
      const repo = tags[`p${j}`];
      if (repo?.visibility !== 'PUBLIC') continue;
      const names = repo.refs.nodes.map(tag => tag.name).filter(name => /^v?\d+(?:\.\d+){1,3}$/.test(name));
      if (names.length) pending.push({ pkg, names });
    }
    if (!pending.length) continue;
    const data = await graphql(pending.map(({ pkg, names }, j) => query(pkg, j, names.map((tag, k) =>
      `t${k}:object(expression:"refs/tags/${tag}:${pkg.manifest.name.slice(0, -5)}.nimble"){__typename}`).join(' '))));
    for (const [j, { pkg, names }] of pending.entries()) {
      const repo = data[`p${j}`];
      if (repo?.visibility === 'PUBLIC') pkg.pnakTag = names.find((_, k) => repo[`t${k}`]?.__typename === 'Blob');
    }
  }
}

// Only query canonical GitHub paths parsed by repository(). A moved project
// may resolve to another name; a failed network request is not a missing repo.
export async function resolveRepos(names) {
  const resolved = new Map();
  for (let i = 0; i < names.length; i += 40) {
    const batch = names.slice(i, i + 40);
    const data = await graphql(batch.map((repo, j) => query({ source: { repo } }, j, 'nameWithOwner')));
    for (const [j, name] of batch.entries()) {
      const repo = data[`p${j}`];
      resolved.set(name, repo?.visibility === 'PUBLIC' ? repo.nameWithOwner.toLowerCase() : null);
    }
  }
  return resolved;
}
