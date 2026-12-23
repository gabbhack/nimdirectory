import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, renameSync, chmodSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { manifestFields } from './prepare.mjs';
import { repository } from './sources.mjs';
import { fromSource, fromJsondoc, modulePath, publicStd } from './docs-data.mjs';

// linux/amd64, nimlang/nim images. No package can choose an executable or image.
const images = {
  '2.4.4': 'ae1e8e304495338d8041d75ccfb15231e81b5e640708852f8248b576458421c7',
  '2.2.4': 'bdc5e9ad1ad7b1b2a75835af1a650dc6872e7ebb1a1d667cc0c7b2497ab62d09',
};
const image = version => 'docker.io/nimlang/nim@sha256:' + images[version];
const validSha = sha => /^[0-9a-f]{40}$/.test(sha);
const size = 8 * 1024 * 1024;
const platform = 'Linux amd64';
function api(...args) {
  const output = execFileSync('gh', ['api', ...args], { timeout: 45000, maxBuffer: size,
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return JSON.parse(output);
}

export function projects(packages) {
  const used = new Map(), library = [], nimony = [];
  for (const pkg of packages) {
    for (const ref of new Set(manifestFields(pkg.manifest?.text).requires)) {
      const dep = ref.match(/^[\w-]+/)?.[0].toLowerCase();
      used.set(dep, (used.get(dep) || 0) + 1);
    }
    const source = repository(pkg);
    const repo = pkg.github?.name ? repository({ url: 'https://github.com/' + pkg.github.name }).repo : source.repo;
    if (!repo || source.path || !pkg.manifest?.name || !/^[\w][\w.-]{0,100}$/.test(pkg.name) || pkg.archived || pkg.name === 'nim') continue;
    const id = pkg.unlisted ? 'nimony~' + repo.split('/')[0] + '~' + pkg.name : pkg.name;
    (pkg.nimony || pkg.manifest.name.endsWith('.nimk') ? nimony : library).push({ id, name: pkg.name, repo, stars: pkg.stars || 0 });
  }
  const score = project => (used.get(project.name.toLowerCase()) || 0) + Math.sqrt(project.stars);
  const rank = (a, b) => score(b) - score(a) || a.id.localeCompare(b.id);
  return library.sort(rank).slice(0, 45).concat(nimony.sort((a, b) => b.stars - a.stars || a.id.localeCompare(b.id)).slice(0, 5));
}

function query(repo, fields) {
  const [owner, name] = repo.split('/');
  const result = api('graphql', '-f', 'query=query { repository(owner:' + JSON.stringify(owner) +
    ',name:' + JSON.stringify(name) + '){visibility nameWithOwner ' + fields + '} }').data?.repository;
  if (result?.visibility !== 'PUBLIC' || result.nameWithOwner.toLowerCase() !== repo.toLowerCase()) throw Error('Unavailable public repository');
  return result;
}

function versions(repo) {
  const data = query(repo, 'defaultBranchRef{target{oid}} refs(refPrefix:"refs/tags/",first:30,orderBy:{field:TAG_COMMIT_DATE,direction:DESC}){nodes{name target{oid ... on Tag {target{oid}}}}}');
  const tags = data.refs.nodes.filter(tag => /^v?\d+(?:\.\d+){1,3}$/i.test(tag.name));
  return [{ version: 'devel', commit: data.defaultBranchRef?.target.oid },
    ...tags.map(tag => ({ version: tag.name.replace(/^v/i, ''), commit: tag.target.target?.oid || tag.target.oid }))]
    .filter((rev, i, all) => validSha(rev.commit) && all.findIndex(r => r.version === rev.version) === i).slice(0, 3);
}

export function sourceBlobs(tree) {
  // Both modes are regular Git files. We write their text without preserving permissions.
  let blobs = tree.filter(file => (file.mode === '100644' || file.mode === '100755') && validSha(file.sha) && file.size <= 512 * 1024 &&
    (modulePath.test(file.path) || /^\w[\w.-]*\.(nimble|nimk)$/.test(file.path)) &&
    (!/^(?:test[s]?|example[s]?|benchmark[s]?|demo[s]?|vendor)\//i.test(file.path) || /^tests\/t\w+\.nim$/.test(file.path)));
  const tooLarge = files => files.length > 500 || files.reduce((sum, file) => sum + file.size, 0) > size;
  if (tooLarge(blobs)) blobs = blobs.filter(file => !file.path.startsWith('tests/'));
  if (tooLarge(blobs)) throw Error('Source limit exceeded');
  return blobs;
}

export function sources({ repo, name }, commit) {
  const response = api('repos/' + repo + '/git/trees/' + commit + '?recursive=1');
  if (response.truncated) throw Error('Truncated source tree');
  const blobs = sourceBlobs(response.tree);
  const files = new Map();
  for (let offset = 0; offset < blobs.length; offset += 40) {
    const batch = blobs.slice(offset, offset + 40);
    const entries = query(repo, batch.map((file, i) => 'f' + i + ':object(oid:"' + file.sha + '"){... on Blob{text}}').join('\n'));
    for (const [i, file] of batch.entries()) {
      if (typeof entries['f' + i]?.text === 'string') files.set(file.path, entries['f' + i].text);
    }
  }
  const manifests = [...files.keys()].filter(file => /\.(nimble|nimk)$/.test(file));
  const manifest = manifests.find(file => file.split('.')[0].toLowerCase() === name.toLowerCase()) || manifests[0];
  const content = files.get(manifest) || '';
  const src = /^srcDir\s*=\s*"([\w/-]+)"/im.exec(content)?.[1];
  const candidates = [src || 'src', ''].map(prefix => (prefix ? prefix + '/' : '') + name + '.nim');
  const entry = candidates.find(file => files.has(file));
  const test = ['test', 'testall', 't' + name, 'test_' + name].map(test => 'tests/' + test + '.nim').find(file => files.has(file));
  const fields = manifestFields(content);
  const root = entry ? dirname(entry) : src || ([...files.keys()].some(path => path.startsWith('src/')) ? 'src' : '.');
  return { files, entry, test, root, requires: fields.requires, nimony: manifest?.endsWith('.nimk') || fields.compiler?.toLowerCase() === 'nimony' };
}

const dockerEnv = Object.fromEntries(['HOME', 'PATH', 'XDG_RUNTIME_DIR'].map(key => [key, process.env[key]]));
export function containerOptions(root) {
  return ['--network=none', '--read-only', '--cap-drop=ALL', '--user=65534:65534', '--security-opt=no-new-privileges',
    '--pids-limit=64', '--memory=512m', '--memory-swap=512m', '--cpus=1', '--log-driver=none',
    '--tmpfs=/tmp:rw,exec,nosuid,nodev,size=96m,mode=1777', ...(root ? ['--volume=' + root + ':/src:ro', '--workdir=/src'] : []), '--env=HOME=/tmp', ...['http', 'https', 'ftp', 'all', 'no'].flatMap(s => ['--env=' + s + '_proxy=', '--env=' + s.toUpperCase() + '_PROXY='])];
}

// Each command gets a fresh read-only source tree. No writable host paths,
// network, daemon sockets or credentials, even when compiling test modules.
function isolated(root, compiler, kind, entry) {
  const name = 'nimdir-' + randomUUID();
  const common = '--skipParentCfg --skipProjCfg --skipUserCfg --hints:off --nimcache:/tmp/cache --path:/src --path:/src/src';
  const command = kind === 'docs'
    ? 'nim jsondoc --project --docCmd:skip --outdir:/tmp/docs ' + common + ' "$1" >/dev/null && find /tmp/docs -type f -name "*.json" ! -name theindex.json -exec cat {} \\; -exec echo \\;'
    : 'nim c ' + (kind === 'tests' ? '-r ' : '') + '--out:/tmp/program ' + common + ' "$1" >/dev/null';
  const result = spawnSync('docker', ['run', '--name', name, '--rm', '--pull=never', ...containerOptions(root),
    image(compiler), 'timeout', '-k', '2', '45', 'sh', '-ec', command, 'nimdir', '/src/' + entry],
  { timeout: 60000, maxBuffer: size, encoding: 'utf8', env: dockerEnv, stdio: ['ignore', 'pipe', 'pipe'] });
  if (result.error || result.signal) {
    spawnSync('docker', ['rm', '-f', name], { env: dockerEnv, timeout: 10000, stdio: 'ignore' });
    return { ok: false, error: 'Worker output or time limit exceeded' };
  }
  if ([125, 126, 127].includes(result.status)) throw Error('Could not launch the isolated compiler');
  const error = result.stderr.split('\n').find(line => line.includes('Error:'))?.slice(0, 200);
  return { ok: result.status === 0, output: result.stdout, error: error || 'Worker returned ' + result.status };
}

export function sourceModules(files, directory = '.') {
  return [...files].filter(([path]) => modulePath.test(path) && !path.startsWith('tests/') &&
    (directory === '.' || path.startsWith(directory + '/')))
    .map(([path, content]) => fromSource(path, content)).filter(mod => mod.entries.length);
}

export function limitRevision(result) {
  const count = result.modules.reduce((n, m) => n + m.entries.length, 0);
  if (count > 5000 || Buffer.byteLength(JSON.stringify(result.modules)) > 4 * 1024 * 1024) {
    return { ...result, modules: [], status: 'failed', diagnostic: 'Documentation exceeds the per-version publishing limit.' };
  }
  return result;
}

export function buildVersion(revision, { files, entry, test, root: directory, requires, nimony }) {
  const root = mkdtempSync(join(tmpdir(), 'nimdir-docs-'));
  chmodSync(root, 0o755);
  let modules = [], compiler = '', diagnostic = '';
  const builds = [];
  try {
    for (const [path, content] of files) {
      if (!modulePath.test(path)) continue;
      const file = join(root, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    if (entry && !nimony) {
      for (const version of Object.keys(images)) {
        const output = isolated(root, version, 'docs', entry);
        let full = [];
        if (output.ok) {
          try {
            full = output.output.trim().split('\n').filter(Boolean).map(line => fromJsondoc(JSON.parse(line), files))
              .filter(mod => mod?.entries.length).sort((a, b) => a.path.localeCompare(b.path));
          } catch { diagnostic = 'Invalid compiler output'; }
        } else diagnostic = output.error;
        const compiled = isolated(root, version, 'compile', entry).ok;
        const tests = test && compiled ? isolated(root, version, 'tests', test).ok : null;
        builds.push({ compiler: version, platform, docs: full.length ? 'full' : 'failed', compiled, tests, test });
        if (full.length && !modules.length) { modules = full; compiler = version; }
      }
    } else diagnostic = nimony ? 'Nimony source index. No Nimony compiler was run.' : 'No conventional root module found.';
    const full = !!modules.length;
    if (!full) modules = sourceModules(files, directory);
    if (nimony) builds.push({ compiler: 'Nimony', platform: '', docs: modules.length ? 'source' : 'failed', compiled: null, tests: null });
    return limitRevision({ ...revision, requires, modules, compiler, builds, status: full ? 'full' : modules.length ? 'source' : 'failed',
      diagnostic: full ? '' : diagnostic || 'No exported symbols found' });
  } finally { rmSync(root, { force: true, recursive: true }); }
}

// Keep the previous standard library browsable alongside the local compiler.
export function previousLibrary() {
  const version = '2.2.4';
  const command = `nim --version; cd /opt/nim/lib; find . -name '*.nim' -type f | while read -r file; do
    printf '%s ' "$file"; base64 -w0 "$file"; echo
  done`;
  const result = execFileSync('docker', ['run', '--rm', '--pull=never', ...containerOptions(),
    image(version), 'timeout', '30', 'sh', '-ec', command],
  { timeout: 45000, maxBuffer: size, encoding: 'utf8', env: dockerEnv, stdio: ['ignore', 'pipe', 'pipe'] });
  const commit = /git hash: ([0-9a-f]{40})/.exec(result)?.[1];
  if (!commit || !result.startsWith('Nim Compiler Version ' + version + ' ')) throw Error('Unexpected std package');
  const modules = [];
  for (const line of result.split('\n')) {
    if (!line.startsWith('./')) continue;
    const [path, bytes] = line.slice(2).split(' ');
    if (!publicStd(path)) continue;
    const mod = fromSource('lib/' + path, Buffer.from(bytes, 'base64').toString('utf8'));
    if (mod.entries.length) modules.push(mod);
  }
  if (!modules.length) throw Error('Missing standard library');
  return { version, commit, compiler: version, status: 'source', modules, requires: [], builds: [] };
}

// Older snapshots flattened code blocks and dropped indentation from doc comments.
const extractionVersion = 3;
const usable = revision => (revision.status === 'full' || revision.status === 'source') &&
  revision.modules.some(mod => mod.entries.some(entry => entry.name && entry.signature));

export function updateDocumentation(cache, scheduled, lookup = versions,
    build = (project, rev) => buildVersion(rev, sources(project, rev.commit))) {
  let checked = 0, attempted = 0, successful = 0;
  for (const project of scheduled) {
    try {
      const planned = lookup(project.repo);
      let record = cache.projects.find(p => p.id === project.id && p.repo.toLowerCase() === project.repo.toLowerCase());
      if (!record) { record = { ...project, versions: [] }; cache.projects.push(record); }
      for (const rev of planned) {
        const old = record.versions.find(version => version.version === rev.version);
        if (old?.commit === rev.commit && old.extractionVersion === extractionVersion) continue;
        attempted++;
        const ready = record.versions.find(version => version.commit === rev.commit && version.extractionVersion === extractionVersion);
        const result = ready ? { ...ready, version: rev.version } : { ...build(project, rev), extractionVersion };
        console.log(project.id, rev.version, rev.commit.slice(0, 10), result.status, result.modules.length, 'modules');
        if (usable(result)) successful++;
        else if (old && usable(old)) {
          old.failure = { commit: rev.commit, diagnostic: result.diagnostic };
          continue;
        }
        record.versions = [result, ...record.versions.filter(v => v.version !== rev.version)];
      }
      checked++;
    } catch (error) {
      console.warn('Skipped ' + project.id + ' (' + error.message.split('\n')[0].slice(0, 120) + ')');
    }
  }
  if (!checked && !successful) throw Error('Could not check any documentation projects');
  if (!cache.projects.some(p => p.id !== 'std' && p.versions.some(usable))) throw Error('No usable package documentation');
  return { successful, attempted };
}

if (import.meta.main) {
  const file = '.cache/docs.json';
  const cache = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { schema: 1, projects: [] };
  const input = JSON.parse(readFileSync(process.env.NIMDIR_SOURCE || '.cache/sources.json', 'utf8'));
  const scheduled = projects(input);
  if (!scheduled.length || cache.schema !== 1) throw Error('Invalid inputs to docs build');
  for (const compiler of Object.keys(images)) execFileSync('docker', ['pull', image(compiler)], { stdio: 'inherit', env: dockerEnv });
  if (cache.std?.extractionVersion !== extractionVersion) cache.std = { ...previousLibrary(), extractionVersion };
  const { successful, attempted } = updateDocumentation(cache, scheduled);
  console.log('Documentation updates', successful, '/', attempted);
  writeFileSync(file + '.tmp', JSON.stringify(cache));
  renameSync(file + '.tmp', file);
}
