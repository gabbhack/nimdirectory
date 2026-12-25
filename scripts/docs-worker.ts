import { execFile, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, renameSync, chmodSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { Context, Data, Effect, Layer, Result, Schema } from 'effect';
import { manifestFields, prepare } from './prepare.ts';
import { parsePackages } from './packages.ts';
import { validName } from '../src/browser/package-id.ts';
import { decodeSources, includeSource, repository, type SourcePackage } from './sources.ts';
import {
  fromSource,
  fromJsondoc,
  modulePath,
  publicStd,
  readSnapshot,
  snapshotPath,
  type BuildResult,
  type DocModule,
  type DocSnapshot,
  type Revision,
} from './docs-data.ts';

// linux/amd64, nimlang/nim images. No package can choose an executable or image.
const images: Record<string, string> = {
  '2.4.4': 'ae1e8e304495338d8041d75ccfb15231e81b5e640708852f8248b576458421c7',
  '2.2.4': 'bdc5e9ad1ad7b1b2a75835af1a650dc6872e7ebb1a1d667cc0c7b2497ab62d09',
};
const image = (version: string) => 'docker.io/nimlang/nim@sha256:' + images[version];
const validSha = (sha: string) => /^[0-9a-f]{40}$/.test(sha);
const size = 8 * 1024 * 1024;
const platform = 'Linux amd64';

class WorkerError extends Data.TaggedError('WorkerError')<{ message: string }> {}
const failure = (cause: unknown) => new WorkerError({ message: String(cause).split('\n')[0].slice(0, 120) });

function command(program: 'docker' | 'gh', args: string[], timeout: number, signal: AbortSignal) {
  return new Promise<{ status: number; output: string; stderr: string }>((resolve, reject) => {
    const child = execFile(
      program,
      args,
      {
        signal,
        timeout,
        killSignal: 'SIGKILL',
        maxBuffer: size,
        encoding: 'utf8',
        env: program === 'docker' ? dockerEnv : process.env,
      },
      (error, output, stderr) => {
        if (error && (program !== 'docker' || typeof error.code !== 'number' || error.killed)) return reject(error);
        resolve({ status: typeof error?.code === 'number' ? error.code : 0, output, stderr });
      },
    );
    child.stdin?.end();
  });
}

async function api(signal: AbortSignal, ...args: string[]): Promise<unknown> {
  const { output } = await command('gh', ['api', ...args], 45000, signal);
  return JSON.parse(output);
}

const decodeProject = Schema.decodeUnknownSync(
  Schema.Struct({
    data: Schema.Struct({ repository: Schema.Record(Schema.String, Schema.Unknown) }),
  }),
);
const decodeTree = Schema.decodeUnknownSync(
  Schema.Struct({
    truncated: Schema.Boolean,
    tree: Schema.Array(
      Schema.Struct({
        mode: Schema.String,
        size: Schema.optional(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0))),
        path: Schema.String,
        sha: Schema.String,
      }),
    ),
  }),
);
const object = Schema.Struct({ oid: Schema.String });
const decodeRefs = Schema.decodeUnknownSync(
  Schema.Struct({
    defaultBranchRef: Schema.NullOr(Schema.Struct({ target: object })),
    refs: Schema.Struct({
      nodes: Schema.Array(
        Schema.Struct({
          name: Schema.String,
          target: Schema.Struct({ oid: Schema.String, target: Schema.optional(object) }),
        }),
      ),
    }),
  }),
);
const decodeBlob = Schema.decodeUnknownSync(Schema.Struct({ text: Schema.NullOr(Schema.String) }));
const decodeModule = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Struct({
      orig: Schema.optional(Schema.String),
      moduleDescription: Schema.optional(Schema.Unknown),
      entries: Schema.optional(Schema.Array(Schema.Unknown)),
    }),
  ),
);

interface Project {
  id: string;
  name: string;
  repo: string;
  stars: number;
}
type Target = Pick<Revision, 'version' | 'commit'>;
type GitBlob = ReturnType<typeof decodeTree>['tree'][number];

export function projects(sources: SourcePackage[]) {
  const packages = parsePackages(
    sources.filter((pkg) => includeSource(pkg) && validName(pkg.name)).map((p) => prepare({ ...p, readme: undefined })),
  );
  const library: Project[] = [],
    nimony: Project[] = [];
  const score = new Map<string, number>();
  for (const pkg of packages) {
    const { id, name, manifestName } = pkg;
    const repo = repository(pkg).repo;
    if (!repo || pkg.subdir || !manifestName || name.length > 101 || pkg.archived || name === 'nim') continue;
    const stars = Math.max(0, pkg.stars ?? 0);
    score.set(id, pkg.dependents.length + Math.sqrt(stars));
    (pkg.nimony || manifestName.endsWith('.nimk') ? nimony : library).push({ id, name, repo, stars });
  }
  library.sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0) || a.id.localeCompare(b.id));
  nimony.sort((a, b) => b.stars - a.stars || a.id.localeCompare(b.id));
  return library.slice(0, 45).concat(nimony.slice(0, 5));
}

async function query(repo: string, fields: string, signal: AbortSignal) {
  const [owner, name] = repo.split('/');
  const result = decodeProject(
    await api(
      signal,
      'graphql',
      '-f',
      'query=query { repository(owner:' +
        JSON.stringify(owner) +
        ',name:' +
        JSON.stringify(name) +
        '){visibility nameWithOwner ' +
        fields +
        '} }',
    ),
  ).data.repository;
  if (
    result.visibility !== 'PUBLIC' ||
    typeof result.nameWithOwner !== 'string' ||
    result.nameWithOwner.toLowerCase() !== repo.toLowerCase()
  )
    throw Error('Unavailable public repository');
  return result;
}

async function versions(repo: string, signal: AbortSignal): Promise<Target[]> {
  const data = decodeRefs(
    await query(
      repo,
      'defaultBranchRef{target{oid}} refs(refPrefix:"refs/tags/",first:30,orderBy:{field:TAG_COMMIT_DATE,direction:DESC}){nodes{name target{oid ... on Tag {target{oid}}}}}',
      signal,
    ),
  );
  const tags = data.refs.nodes.filter((tag) => /^v?\d+(?:\.\d+){1,3}$/i.test(tag.name));
  return [
    { version: 'devel', commit: data.defaultBranchRef?.target.oid ?? '' },
    ...tags.map((tag) => ({ version: tag.name.replace(/^v/i, ''), commit: tag.target.target?.oid || tag.target.oid })),
  ]
    .filter((rev, i, all) => validSha(rev.commit) && all.findIndex((r) => r.version === rev.version) === i)
    .slice(0, 3);
}

export function sourceBlobs(tree: readonly GitBlob[]) {
  // Both modes are regular Git files. We write their text without preserving permissions.
  let blobs = tree.filter(
    (file) =>
      (file.mode === '100644' || file.mode === '100755') &&
      validSha(file.sha) &&
      file.size != null &&
      file.size >= 0 &&
      file.size <= 512 * 1024 &&
      (modulePath.test(file.path) || /^\w[\w.-]*\.(nimble|nimk)$/.test(file.path)) &&
      (!/^(?:test[s]?|example[s]?|benchmark[s]?|demo[s]?|vendor)\//i.test(file.path) ||
        /^tests\/t\w+\.nim$/.test(file.path)),
  );
  const tooLarge = (files: GitBlob[]) =>
    files.length > 500 || files.reduce((sum, file) => sum + (file.size ?? 0), 0) > size;
  if (tooLarge(blobs)) blobs = blobs.filter((file) => !file.path.startsWith('tests/'));
  if (tooLarge(blobs)) throw Error('Source limit exceeded');
  return blobs;
}

async function sources({ repo, name }: Project, commit: string, signal: AbortSignal) {
  const response = decodeTree(await api(signal, 'repos/' + repo + '/git/trees/' + commit + '?recursive=1'));
  if (response.truncated) throw Error('Truncated source tree');
  const blobs = sourceBlobs(response.tree);
  const files = new Map<string, string>();
  let bytes = 0;
  for (let offset = 0; offset < blobs.length; offset += 40) {
    const batch = blobs.slice(offset, offset + 40);
    const entries = await query(
      repo,
      batch.map((file, i) => 'f' + i + ':object(oid:"' + file.sha + '"){... on Blob{text}}').join('\n'),
      signal,
    );
    for (const [i, file] of batch.entries()) {
      const { text } = decodeBlob(entries['f' + i]);
      if (text == null) continue;
      const length = Buffer.byteLength(text);
      bytes += length;
      if (length > 512 * 1024 || bytes > size) throw Error('Source limit exceeded');
      files.set(file.path, text);
    }
  }
  const manifests = [...files.keys()].filter((file) => /\.(nimble|nimk)$/.test(file));
  const manifest = manifests.find((file) => file.split('.')[0].toLowerCase() === name.toLowerCase()) || manifests[0];
  const content = files.get(manifest) || '';
  const src = /^srcDir\s*=\s*"([\w/-]+)"/im.exec(content)?.[1];
  const candidates = [src || 'src', ''].map((prefix) => (prefix ? prefix + '/' : '') + name + '.nim');
  const entry = candidates.find((file) => files.has(file));
  const test = ['test', 'testall', 't' + name, 'test_' + name]
    .map((test) => 'tests/' + test + '.nim')
    .find((file) => files.has(file));
  const fields = manifestFields(content);
  const root = entry
    ? dirname(entry)
    : src || ([...files.keys()].some((path) => path.startsWith('src/')) ? 'src' : '.');
  return {
    files,
    entry,
    test,
    root,
    requires: fields.requires,
    nimony: manifest?.endsWith('.nimk') || fields.compiler?.toLowerCase() === 'nimony',
  };
}

const dockerEnv = Object.fromEntries(['HOME', 'PATH', 'XDG_RUNTIME_DIR'].map((key) => [key, process.env[key]]));
export function containerOptions(root?: string) {
  return [
    '--network=none',
    '--read-only',
    '--cap-drop=ALL',
    '--user=65534:65534',
    '--security-opt=no-new-privileges',
    '--pids-limit=64',
    '--memory=512m',
    '--memory-swap=512m',
    '--cpus=1',
    '--log-driver=none',
    '--tmpfs=/tmp:rw,exec,nosuid,nodev,size=96m,mode=1777',
    ...(root ? ['--volume=' + root + ':/src:ro', '--workdir=/src'] : []),
    '--env=HOME=/tmp',
    ...['http', 'https', 'ftp', 'all', 'no'].flatMap((s) => [
      '--env=' + s + '_proxy=',
      '--env=' + s.toUpperCase() + '_PROXY=',
    ]),
  ];
}

// Each command gets a fresh read-only source tree. No writable host paths,
// network, daemon sockets or credentials, even when compiling test modules.
async function isolated(
  root: string,
  compiler: string,
  kind: 'docs' | 'tests' | 'compile',
  entry: string,
  signal: AbortSignal,
) {
  const name = 'nimdir-' + randomUUID();
  const common =
    '--skipParentCfg --skipProjCfg --skipUserCfg --hints:off --nimcache:/tmp/cache --path:/src --path:/src/src';
  const script =
    kind === 'docs'
      ? 'nim jsondoc --project --docCmd:skip --outdir:/tmp/docs ' +
        common +
        ' "$1" >/dev/null && find /tmp/docs -type f -name "*.json" ! -name theindex.json -exec cat {} \\; -exec echo \\;'
      : 'nim c ' + (kind === 'tests' ? '-r ' : '') + '--out:/tmp/program ' + common + ' "$1" >/dev/null';
  let result;
  try {
    result = await command(
      'docker',
      [
        'run',
        '--name',
        name,
        '--rm',
        '--pull=never',
        ...containerOptions(root),
        image(compiler),
        'timeout',
        '-k',
        '2',
        '45',
        'sh',
        '-ec',
        script,
        'nimdir',
        '/src/' + entry,
      ],
      60000,
      signal,
    );
  } catch (error) {
    spawnSync('docker', ['rm', '-f', name], { env: dockerEnv, timeout: 10000, stdio: 'ignore' });
    signal.throwIfAborted();
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') throw error;
    return { ok: false, error: 'Worker output or time limit exceeded', output: '' };
  }
  if ([125, 126, 127].includes(result.status)) throw Error('Could not launch the isolated compiler');
  const error = result.stderr
    .split('\n')
    .find((line) => line.includes('Error:'))
    ?.slice(0, 200);
  return { ok: result.status === 0, output: result.output, error: error || 'Worker returned ' + result.status };
}

export function sourceModules(files: Map<string, string>, directory = '.') {
  return [...files]
    .filter(
      ([path]) =>
        modulePath.test(path) && !path.startsWith('tests/') && (directory === '.' || path.startsWith(directory + '/')),
    )
    .map(([path, content]) => fromSource(path, content))
    .filter((mod) => mod.entries.length);
}

export function limitRevision(result: Revision): Revision {
  const count = result.modules.reduce((n, m) => n + m.entries.length, 0);
  if (count > 5000 || Buffer.byteLength(JSON.stringify(result.modules)) > 4 * 1024 * 1024) {
    return {
      ...result,
      modules: [],
      status: 'failed',
      diagnostic: 'Documentation exceeds the per-version publishing limit.',
    };
  }
  return result;
}

async function buildVersion(revision: Target, input: Awaited<ReturnType<typeof sources>>, signal: AbortSignal) {
  const { files, entry, test, root: directory, requires, nimony } = input;
  const root = mkdtempSync(join(tmpdir(), 'nimdir-docs-'));
  let modules: DocModule[] = [],
    compiler = '',
    diagnostic = '';
  const builds: BuildResult[] = [];
  try {
    chmodSync(root, 0o755);
    for (const [path, content] of files) {
      if (!modulePath.test(path)) continue;
      const file = join(root, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    if (entry && !nimony) {
      for (const version of Object.keys(images)) {
        const output = await isolated(root, version, 'docs', entry, signal);
        let full: DocModule[] = [];
        if (output.ok) {
          try {
            full = output.output
              .trim()
              .split('\n')
              .filter(Boolean)
              .map((line) => fromJsondoc(decodeModule(line), files))
              .filter((mod): mod is DocModule => !!mod?.entries.length)
              .sort((a, b) => a.path.localeCompare(b.path));
          } catch {
            diagnostic = 'Invalid compiler output';
          }
        } else diagnostic = output.error;
        const compiled = (await isolated(root, version, 'compile', entry, signal)).ok;
        const tests = test && compiled ? (await isolated(root, version, 'tests', test, signal)).ok : null;
        builds.push({ compiler: version, platform, docs: full.length ? 'full' : 'failed', compiled, tests, test });
        if (full.length && !modules.length) {
          modules = full;
          compiler = version;
        }
      }
    } else
      diagnostic = nimony ? 'Nimony source index. No Nimony compiler was run.' : 'No conventional root module found.';
    const full = !!modules.length;
    if (!full) modules = sourceModules(files, directory);
    if (nimony)
      builds.push({
        compiler: 'Nimony',
        platform: '',
        docs: modules.length ? 'source' : 'failed',
        compiled: null,
        tests: null,
      });
    return limitRevision({
      ...revision,
      requires,
      modules,
      compiler,
      builds,
      status: full ? 'full' : modules.length ? 'source' : 'failed',
      diagnostic: full ? '' : diagnostic || 'No exported symbols found',
    });
  } finally {
    rmSync(root, { force: true, recursive: true });
  }
}

// Keep the previous standard library browsable alongside the local compiler.
async function previousLibrary(signal: AbortSignal): Promise<Revision> {
  const version = '2.2.4';
  const script = `nim --version; cd /opt/nim/lib; find . -name '*.nim' -type f | while read -r file; do
    printf '%s ' "$file"; base64 -w0 "$file"; echo
  done`;
  const { output: result, status } = await command(
    'docker',
    ['run', '--rm', '--pull=never', ...containerOptions(), image(version), 'timeout', '30', 'sh', '-ec', script],
    45000,
    signal,
  );
  if (status !== 0) throw Error('Could not inspect previous standard library');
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
const usable = (revision: Revision) =>
  (revision.status === 'full' || revision.status === 'source') &&
  revision.modules.some((mod) => mod.entries.some((entry) => entry.name && entry.signature));

export class Worker extends Context.Service<
  Worker,
  {
    revisions: (repo: string) => Effect.Effect<Target[], WorkerError>;
    build: (project: Project, revision: Target) => Effect.Effect<Revision, WorkerError>;
  }
>()('nimdirectory/DocWorker') {}

const workerLive = Layer.succeed(Worker, {
  revisions: (repo) => Effect.tryPromise({ try: (signal) => versions(repo, signal), catch: failure }),
  build: (project, revision) =>
    Effect.tryPromise({
      try: async (signal) => buildVersion(revision, await sources(project, revision.commit, signal), signal),
      catch: failure,
    }),
});

export const updateDocumentation = Effect.fnUntraced(function* (cache: DocSnapshot, scheduled: Project[]) {
  const worker = yield* Worker;
  let checked = 0,
    attempted = 0,
    successful = 0;
  for (const project of scheduled) {
    const update = yield* Effect.result(
      Effect.gen(function* () {
        const planned = yield* worker.revisions(project.repo);
        let record = cache.projects.find(
          (p) => p.id === project.id && p.repo.toLowerCase() === project.repo.toLowerCase(),
        );
        if (!record) {
          record = { ...project, versions: [] };
          cache.projects.push(record);
        }
        // Keep results even when a failed update leaves its previous URL intact.
        const byCommit = new Map(
          record.versions.filter((v) => v.extractionVersion === extractionVersion).map((v) => [v.commit, v]),
        );
        for (const rev of planned) {
          const old = record.versions.find((version) => version.version === rev.version);
          if (old?.commit === rev.commit && old.extractionVersion === extractionVersion) {
            delete record.failures?.[rev.version];
            continue;
          }
          let ready = byCommit.get(rev.commit);
          if (!ready) {
            attempted++;
            ready = { ...(yield* worker.build(project, rev)), extractionVersion };
            byCommit.set(rev.commit, ready);
            if (usable(ready)) successful++;
          }
          const result = { ...ready, version: rev.version };
          console.log(
            project.id,
            rev.version,
            rev.commit.slice(0, 10),
            result.status,
            result.modules.length,
            'modules',
          );
          if (!usable(result) && old && usable(old)) {
            (record.failures ??= {})[rev.version] = {
              commit: rev.commit,
              diagnostic: result.diagnostic || 'No usable documentation',
            };
            continue;
          }
          delete record.failures?.[rev.version];
          // The schedule limits work per run. Keep published numeric URLs, including older tags.
          record.versions = [result, ...record.versions.filter((v) => v.version !== rev.version)];
        }
      }),
    );
    if (Result.isSuccess(update)) checked++;
    else console.warn('Skipped ' + project.id + ' (' + update.failure.message + ')');
  }
  if (!checked && !successful) return yield* new WorkerError({ message: 'Could not check any documentation projects' });
  if (!cache.projects.some((p) => p.id !== 'std' && p.versions.some(usable))) {
    return yield* new WorkerError({ message: 'No usable package documentation' });
  }
  return { successful, attempted };
});

const run = Effect.gen(function* () {
  const cache = readSnapshot();
  const input = decodeSources(JSON.parse(readFileSync(process.env.NIMDIR_SOURCE || '.cache/sources.json', 'utf8')));
  const scheduled = projects(input);
  if (!scheduled.length) return yield* new WorkerError({ message: 'Invalid inputs to docs build' });
  for (const compiler of Object.keys(images)) {
    const { status } = yield* Effect.tryPromise({
      try: (signal) => command('docker', ['pull', image(compiler)], 180000, signal),
      catch: failure,
    });
    if (status !== 0) return yield* new WorkerError({ message: 'Could not pull compiler ' + compiler });
  }
  if (cache.std?.extractionVersion !== extractionVersion) {
    const previous = yield* Effect.tryPromise({ try: previousLibrary, catch: failure });
    cache.std = { ...previous, extractionVersion };
  }
  const { successful, attempted } = yield* updateDocumentation(cache, scheduled);
  console.log('Documentation updates', successful, '/', attempted);
  saveDocumentation(cache);
});

export function saveDocumentation(cache: DocSnapshot, path = snapshotPath) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path + '.tmp', JSON.stringify(cache));
  readSnapshot(path + '.tmp');
  renameSync(path + '.tmp', path);
}

if (import.meta.main) {
  const stop = new AbortController();
  process.once('SIGINT', () => stop.abort());
  process.once('SIGTERM', () => stop.abort());
  await Effect.runPromise(Effect.provide(run, workerLive), { signal: stop.signal });
}
