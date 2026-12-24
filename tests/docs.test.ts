import { beginPages } from '../scripts/site.ts';
import { readPage } from '../src/templates/page.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import {
  apiDiff,
  fromSource,
  fromJsondoc,
  coverage,
  readSnapshot,
  snapshotPath,
  decodeDocumentation,
  documentation,
  loadDocumentation,
  type ApiSymbol,
  type Revision,
} from '../scripts/docs-data.ts';
import { buildDocs } from '../scripts/docs.ts';
import { description } from '../scripts/highlight.ts';
import { containerOptions, limitRevision, projects } from '../scripts/docs-worker.ts';
import { parsePackages } from '../scripts/packages.ts';
import { searchSymbols } from '../src/browser/docs-search.ts';

const path = 'src/util.nim';
const code = `## A small example.
type
  Foo* = object ## Public type
    field*: int
proc hidden() = discard
proc readValue*[T](s: string,
                   fallback: T): JsonNode =
  ## The public overload.
  runnableExamples:
    echo readValue("ok", 1)
  discard
proc readValue*(i: int): int = i
let literal = """
proc injected*() = discard
"""
#[
proc commented*() = discard
]#
##[
proc inDocs*() = discard
]##
`;

test('source fallback preserves generic overloads, doc comments and examples', () => {
  const mod = fromSource(path, code);
  assert.deepEqual(
    mod.entries.map((e) => e.name),
    ['Foo', 'readValue', 'readValue'],
  );
  assert.match(mod.entries[1].signature, /fallback: T\): JsonNode$/);
  assert.equal(mod.example, 'echo readValue("ok", 1)');
  assert.deepEqual(coverage(mod.entries), { documented: 2, coverage: 67 });
  assert.equal(coverage([]).coverage, null);
});

test('documentation highlights Nim in comments, preserving indentation and escaping prose and output', () => {
  const source = [
    'proc demo*() =',
    '  ## <img> `true`',
    '  ## ```Nim',
    '  ## if true:',
    '  ##   echo "<test> &"',
    '  ## ```',
    '  ## ```text',
    '  ## let <output>',
    '  ## ```',
    '  ## .. code-block:: nim',
    '  ##',
    '  ##   let n = 2',
    '  ##',
    '  ##   echo n',
    '  ## Normal prose.',
  ].join('\n');
  const html = description(fromSource(path, source).entries[0].description);
  assert.match(html, /&lt;img&gt; <code><span class="hljs-literal">true/);
  assert.match(html, /<pre><code><span class="hljs-keyword">if/);
  assert.match(html, /\n  echo <span class="hljs-string">&quot;&lt;test&gt; &amp;/);
  assert.match(html, /<pre><code>let &lt;output&gt;<\/code><\/pre>/);
  assert.match(description('```\nvar x = 1\n```'), /<pre><code><span class="hljs-keyword">var/);
  assert.match(
    description('``one`` by `two` with ``three``'),
    /<code>one<\/code> by <code>two<\/code> with <code>three<\/code>/,
  );
  assert.match(html, /<span class="hljs-keyword">let<\/span> n = <span class="hljs-number">2/);
  assert.match(html, /\n\n  echo n<\/code><\/pre>\nNormal prose\./);
});

test('JSON docs require a real source path and keep plain descriptions', () => {
  const files = new Map([[path, code]]);
  const record = {
    orig: '/src/' + path,
    moduleDescription:
      'Use <tt class="docutils literal">true</tt>.<pre class="listing"><span class="Keyword">let</span> n = 1</pre>',
    entries: [
      {
        type: 'skProc',
        name: 'readValue',
        line: 6,
        code: 'proc readValue()',
        description: '<em>Read</em> &amp; parse',
      },
      { type: 'data', name: 'bad' },
      null,
      { type: 'skProc', name: 'bad', code: 'proc bad()', line: 'invalid' },
    ],
  };
  assert.equal(fromJsondoc(null, files), undefined);
  const doc = fromJsondoc(record, files);
  assert.ok(doc);
  assert.equal(doc.description, 'Use `true`.\n```nim\nlet n = 1\n```');
  assert.equal(doc.entries.length, 1);
  assert.equal(doc.entries[0].description, 'Read & parse');
  assert.equal(fromJsondoc({ ...record, orig: '/src/../../etc/private.nim' }, files), undefined);
  assert.equal(fromJsondoc({ ...record, orig: '/src/another.nim' }, files), undefined);
});

test('API diff preserves unchanged overloads before pairing signature changes', () => {
  const before = { modules: [fromSource(path, code)], requires: ['nim >= 1.6'] };
  const after = {
    modules: [
      fromSource(path, 'proc readValue*(x: float): int = 0\nproc readValue*(i: int): int = i\nconst newField* = 2'),
    ],
    requires: ['nim >= 2.0'],
  };
  const diff = apiDiff(before, after);
  assert.equal(diff.changed.length, 1);
  assert.match(diff.changed[0][0].signature, /fallback/);
  assert.equal(diff.removed.length, 1);
  assert.equal(diff.added.length, 1);
  assert.deepEqual(diff.newRequirements, ['nim >= 2.0']);
  assert.deepEqual(diff.oldRequirements, ['nim >= 1.6']);
});

test('symbol search handles scopes, kinds, modules and signature fragments', () => {
  const rows = fromSource(path, code).entries.map((e) => ({ ...e, id: 'my_pkg', module: 'util' }));
  assert.equal(searchSymbols(rows, 'myPkg::proc:read_value').length, 2);
  assert.equal(searchSymbols(rows, 'other::readValue').length, 0);
  assert.equal(searchSymbols(rows, 'type:Foo')[0].name, 'Foo');
  assert.equal(searchSymbols(rows, 'module:util').length, 3);
  assert.equal(searchSymbols(rows, 'string -> JsonNode').length, 1);
});

test('workers use read-only sources, no network and limited resources', () => {
  const options = containerOptions('/tmp/source');
  for (const flag of [
    '--read-only',
    '--network=none',
    '--cap-drop=ALL',
    '--user=65534:65534',
    '--memory=512m',
    '--cpus=1',
    '--pids-limit=64',
    '--security-opt=no-new-privileges',
  ])
    assert.ok(options.includes(flag));
  assert.deepEqual(
    options.filter((f) => f.startsWith('--volume')),
    ['--volume=/tmp/source:/src:ro'],
  );
  const pkg = { name: 'test', url: 'https://github.com/owner/test', manifest: { name: 'test.nimble' } };
  assert.deepEqual(
    projects([pkg, { ...pkg, name: '../bad' }, { ...pkg, name: 'other', url: 'https://another.host/x/y' }]).map(
      (p) => p.id,
    ),
    ['test'],
  );
});

test('static docs link versions and symbols, escape untrusted text and reject mismatched projects', async () => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nimdir-doc-test-'));
  try {
    process.chdir(root);
    beginPages();
    mkdirSync('.cache');
    const versions = ['1.0.0', '2.0.0', 'devel'].map((version): Revision => ({
      version,
      commit: 'a'.repeat(40),
      modules: [fromSource(path, code.replace('Public type', '<img onerror=bad>'))],
      status: 'source',
      requires: [],
      builds: [],
    }));
    versions[1].requires.push('nim >= 2');
    versions[1].builds.push({ compiler: '2.4.4', platform: 'Linux', docs: 'source', compiled: true, tests: null });
    versions[2].builds.push(...versions[1].builds);
    const std = { ...versions[0], version: '2.2.4', compiler: '2.2.4' };
    const failed: Revision = { ...versions[0], status: 'failed', modules: [], diagnostic: 'No exports' };
    writeFileSync(
      '.cache/docs.json',
      JSON.stringify({
        schema: 1,
        std,
        projects: [
          { id: 'empty', repo: 'owner/empty', versions: [failed] },
          {
            id: 'pair',
            repo: 'owner/pair',
            versions: [
              versions[0],
              { ...versions[2], modules: [fromSource(path, code + '\nproc added*() = discard')] },
            ],
          },
          { id: 'demo', repo: 'owner/test', versions },
          { id: 'demo', repo: 'Owner/Test', versions },
          { id: 'unrelated', repo: 'owner/test', versions },
        ],
      }),
    );
    const demo = { id: 'demo', name: 'demo', url: 'https://github.com/owner/test' };
    const { current } = documentation(demo, [
      { ...versions[0], modules: [fromSource(path, code), fromSource('src/api.nim', code)] },
    ]);
    assert.deepEqual(
      current.modules.map((m) => m.name),
      ['api', 'util'],
    );
    assert.deepEqual([...new Set(current.symbols.map((s) => s.module))], ['util', 'api']);
    const external = {
      id: 'unrelated',
      name: 'unrelated',
      url: 'https://github.com/other/test',
      docs: 'https://example.org/',
    };
    const pair = { id: 'pair', name: 'pair', url: 'https://github.com/owner/pair' };
    const packages = [demo, pair, external, { id: 'empty', name: 'empty', url: 'https://github.com/owner/empty' }];
    const docs = decodeDocumentation(JSON.parse(JSON.stringify(loadDocumentation(snapshotPath))));
    writeFileSync(snapshotPath, 'broken cache');
    const result = buildDocs(
      { origin: 'https://directory.example', packages: parsePackages(packages).map((p) => Object.freeze(p)) },
      docs,
    );
    const [pkg, documentedPair, documentedExternal] = result.packages;
    assert.equal(result.symbols.filter((s) => s.id === 'demo').length, 3);
    assert.equal(pkg.docVersions.length, 3);
    assert.deepEqual(pkg.builds.map((b) => b.version).sort(), ['2.0.0', 'devel']);
    assert.equal(pkg.builds[0].commit, pkg.builds[1].commit);
    for (const rev of pkg.docVersions) {
      const overview = readPage(rev.url + 'index.html').content;
      assert.ok(overview.includes('href="' + rev.url + 'm-'));
      assert.ok(overview.includes('aria-current="page">' + rev.version));
    }
    assert.equal(pkg.docUrl, '/docs/demo/latest/');
    assert.equal(pkg.coverage, 67);
    assert.equal(documentedExternal.docStatus, 'external');
    const index = readPage('/docs/index.html').content;
    assert.match(index, /href="\/docs\/demo\/latest\/"/);
    assert.match(index, /Build diagnostics[\s\S]*href="\/docs\/empty\/latest\/"/);
    assert.doesNotMatch(index.split('Build diagnostics')[0], /\/docs\/empty\//);
    assert.match(index, /External documentation[\s\S]*href="https:\/\/example.org\//);
    const latest = readPage('/docs/demo/latest/index.html').content;
    assert.match(latest, /id="diff"/);
    assert.match(latest, /\/docs\/demo\/devel\//);
    const [page, anchor] = pkg.symbols[0].url.split('#');
    assert.match(page, /^\/docs\/demo\/2\.0\.0\//);
    const read = (path: string) =>
      path.endsWith('.html') ? readPage(path).content : readFileSync('dist' + path, 'utf8');
    const markdown = read('/docs/demo/latest/index.md');
    assert.equal(markdown, read('/docs/demo/2.0.0/index.md'));
    assert.ok(markdown.includes('https://directory.example' + page.replace('.html', '.md')));
    assert.match(markdown, /compile passed, tests not run/);
    assert.match(markdown, /1\.0\.0 → 2\.0\.0[\s\S]*\+ requires nim >= 2/);
    assert.doesNotMatch(markdown, /devel/);
    // A single numeric revision and devel: latest is numeric but the only diff is forward.
    for (const key of ['1.0.0', 'latest', 'devel']) {
      const base = `/docs/pair/${key}/index.`;
      assert.match(read(base + 'html'), /1\.0\.0<\/a> → devel · 1 added · 0 removed · 0 changed/);
      assert.match(
        read(base + 'md'),
        /1\.0\.0 → devel: 1 added, 0 removed, 0 changed\.[\s\S]*\+ src\/util.nim: proc added/,
      );
    }
    assert.ok(documentedPair.reference);
    assert.match(documentedPair.reference, /1\.0\.0 → devel/);
    assert.doesNotMatch(read('/docs/empty/latest/index.md'), /## API diff/);
    const moduleText = read(page.replace('.html', '.md'));
    assert.ok(moduleText.includes('blob/' + 'a'.repeat(40) + '/src/util.nim#L3'));
    assert.match(moduleText, /```nim\nimport util/);
    assert.match(moduleText, /proc readValue.*[\s\S]*The public overload\./);
    assert.ok(pkg.reference?.includes(moduleText));
    assert.match(read('/docs/empty/latest/index.md'), /No exports/);
    assert.doesNotMatch(read('/docs/llms.txt'), /unrelated/);
    const html = readPage(page).content;
    assert.ok(html.includes('id="' + anchor + '"'));
    assert.match(html, /id="docs-modules">.*href="\/docs\/demo\/2\.0\.0\/">Module index<\/a><\/details>/);
    assert.ok(html.includes('blob/' + 'a'.repeat(40) + '/src/util.nim#L3'));
    assert.match(html, /<code id="docs-code"><span class="hljs-keyword">import<\/span> util/);
    assert.match(html, /<pre><code><span class="hljs-keyword">proc<\/span> readValue/);
    assert.match(html, /&lt;img onerror=bad&gt;/);
    assert.doesNotMatch(html.slice(html.indexOf('<article>')), /<img/);
    const symbols: ApiSymbol[] = JSON.parse(readFileSync('dist/js/symbols.json', 'utf8'));
    assert.deepEqual([...new Set(symbols.map((s) => s.id))], ['std', 'pair', 'demo']);
    const links: Pick<ApiSymbol, 'id' | 'name' | 'kind' | 'url'>[] = JSON.parse(read('/js/symbolLinks.json'));
    assert.deepEqual(
      links.filter((s) => s.name === 'readValue').map((s) => s.id),
      ['pair', 'demo'],
    );
    assert(!links.some((s) => s.id === 'std' || 'signature' in s));
    assert.equal(symbols.filter((s) => s.id === 'demo').length, 3);
    assert.ok(symbols.every((s) => !s.signature.includes('<span class="hljs-')));
    const json = symbols.find((s) => s.id === 'std' && s.name === 'parseJson');
    assert.ok(json);
    if (json.url.startsWith('/docs/std/2.4.4/')) {
      assert.match(readPage(json.url.split('#')[0]).content, /data-compiler="2.4.4"/);
      const old = readPage('/docs/std/2.2.4/index.html').content;
      const moduleUrl = /href="(\/docs\/std\/2\.2\.4\/m-[a-f0-9]+\.html)"/.exec(old)?.[1];
      assert.ok(moduleUrl);
      assert.match(
        readPage(moduleUrl).content,
        /data-compiler="2.2.16">Open in NimPlay · Nim 2.2.16 \(nearest available version\)/,
      );
    }
  } finally {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  }
});

test('source coverage ignores hashes in literals and diffs exclude bodies but include exported fields', () => {
  const revision = (body: string, type: string): Pick<Revision, 'modules' | 'requires'> => ({
    modules: [
      fromSource(
        path,
        `const separator* = "##"
proc compute*(a: int = abs(3)): int = ${body}
type Widget* = object
  label*: ${type}
  internal: string
`,
      ),
    ],
    requires: [],
  });
  const a = revision('abs(a)', 'string');
  const b = revision('abs(a + 1)', 'string');
  const c = revision('abs(a + 1)', 'int');
  const entries = a.modules[0].entries;
  assert.equal(coverage(entries).coverage, 0);
  assert.equal(entries[0].signature, 'const separator = "##"');
  assert.equal(entries[1].signature, 'proc compute(a: int = abs(3)): int');
  assert.doesNotMatch(entries[2].signature, /internal/);
  assert.deepEqual(apiDiff(a, b).changed, []);
  const diff = apiDiff(b, c);
  assert.equal(diff.changed.length, 1);
  assert.match(diff.changed[0][1].signature, /label\*: int/);
});

test('publishing limits do not turn a partial index into a measured coverage', () => {
  const mod = fromSource(path, code);
  const revision = limitRevision({
    version: 'devel',
    commit: 'a'.repeat(40),
    status: 'source',
    requires: [],
    builds: [],
    modules: [{ ...mod, entries: Array(5001).fill(mod.entries[0]) }],
  });
  assert.equal(revision.status, 'failed');
  assert.ok(revision.diagnostic);
  assert.match(revision.diagnostic, /publishing limit/);
  assert.deepEqual(revision.modules, []);
});

test('documentation snapshots validate untrusted paths and separate previous failures by version', (t) => {
  const cwd = process.cwd();
  const root = mkdtempSync(join(tmpdir(), 'nimdir-snapshot-'));
  t.after(() => {
    process.chdir(cwd);
    rmSync(root, { force: true, recursive: true });
  });
  process.chdir(root);
  mkdirSync('.cache');
  const failure = { commit: 'b'.repeat(40), diagnostic: 'No exports' };
  const old: Revision & { failure: typeof failure } = {
    version: 'devel',
    commit: 'a'.repeat(40),
    failure,
    status: 'source',
    requires: [],
    builds: [],
    modules: [fromSource(path, code)],
  };
  const write = () =>
    writeFileSync(
      snapshotPath,
      JSON.stringify({ schema: 1, projects: [{ id: 'demo', repo: 'o/demo', versions: [old] }] }),
    );
  write();
  const project = readSnapshot().projects[0];
  assert.deepEqual(project.failures, { devel: failure });
  assert.equal(Object.hasOwn(project.versions[0], 'failure'), false);
  old.modules[0] = { ...old.modules[0], path: '../other.nim' };
  write();
  assert.throws(readSnapshot, /Invalid documentation revision/);
});

test('documentation replay validates versions, unsafe module paths, build outcomes and duplicate routes', () => {
  const revision: Revision = {
    version: '2.4.4',
    commit: 'a'.repeat(40),
    status: 'source',
    requires: [],
    builds: [],
    modules: [fromSource(path, code)],
  };
  const input = { snapshot: { schema: 1, projects: [] }, std: revision };
  assert.deepEqual(decodeDocumentation(input), input);
  assert.equal(decodeDocumentation({ ...input, std: { ...revision, commit: '' } }).std.commit, '');
  assert.throws(() => decodeDocumentation({ ...input, std: { ...revision, modules: [] } }));
  assert.throws(() => decodeDocumentation({ ...input, snapshot: { schema: 2, projects: [] } }));
  for (const patch of [
    { version: '../bad' },
    { commit: 'invalid' },
    { modules: [{ ...revision.modules[0], path: '../bad.nim' }] },
    { modules: [...revision.modules, ...revision.modules] },
    { builds: [{ compiler: '2.4.4', platform: 'Linux', docs: 'full', compiled: true, tests: 'false' }] },
  ])
    assert.throws(() => decodeDocumentation({ ...input, std: { ...revision, ...patch } }));
  const project = { id: 'demo', repo: 'o/demo', versions: [revision, revision] };
  assert.throws(() => decodeDocumentation({ ...input, snapshot: { schema: 1, projects: [project] } }));
  assert.throws(() => readSnapshot('does-not-exist.json'), /ENOENT/);
});
