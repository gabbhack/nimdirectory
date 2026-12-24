import test from 'node:test';
import assert from 'node:assert/strict';
import { Effect } from 'effect';
import hljs from 'highlight.js';
import { httpLive } from '../scripts/files.ts';
import { prepare, manifestFields } from '../scripts/prepare.ts';
import {
  type GitHubRepository,
  type SourcePackage,
  addNimony,
  enrichBatch,
  enrichRaw,
  loadRegistry as registry,
  repository,
  sourceCache,
  sourceFiles,
  webUrl,
} from '../scripts/sources.ts';
import { renderReadme } from '../scripts/readme.ts';
import { updateHistory } from '../scripts/statistics.ts';

const github: GitHubRepository = {
  id: 1,
  name: 'example/demo',
  created: '2025-01-01',
  issues: 0,
  pulls: 0,
  count: 0,
  releases: [],
};
const loadRegistry = (...args: Parameters<typeof registry>) =>
  Effect.runPromise(Effect.provide(registry(...args), httpLive));
const source = repository({ url: 'https://github.com/example/library.git?subdir=bindings/nim' });
const render = (text: string) => renderReadme({ name: 'README.md', text }, source);

test('one failed README preview leaves the other packages available', (t) => {
  const warning = t.mock.method(console, 'warn', () => {});
  t.mock.method(hljs, 'highlight', () => {
    throw Error('failed to highlight');
  });
  assert.equal(render('```nim\necho 1\n```'), '');
  assert.equal(warning.mock.callCount(), 1);
  assert.match(render('# Next'), /<h1/);
});

test('rewrite relative URLs including subdirectories, preserve absolute links and anchors', () => {
  assert.equal(source.path, 'bindings/nim/');
  assert.equal(source.repo, 'example/library');
  const html = render(
    '# Hello, world!\n\n[link](#hello-world) [docs](guide.md) ![logo](../logo.png)\n\n<a href="https://example.org/">External</a>',
  );
  assert.match(html, /id="readme-hello-world"/);
  assert.match(html, /href="#readme-hello-world"/);
  assert.ok(html.includes('https://github.com/example/library/blob/HEAD/bindings/nim/guide.md'));
  assert.ok(html.includes('https://raw.githubusercontent.com/example/library/HEAD/bindings/logo.png'));
  assert.ok(html.includes('href="https://example.org/"'));
});

test('README slugs use decoded heading text, including apostrophes, entities and inline formatting', () => {
  const html = render(`[Changes](#whats-new-in-659) [Next](#whats-new-in-659-1) [Docs](#café-api)

## What's new in 6.59
## What&#39;s **new** in 6.59
## Caf&eacute; <em title="x > y">&#x41;PI</em>`);
  for (const id of ['whats-new-in-659', 'whats-new-in-659-1', 'café-api']) {
    assert.ok(html.includes(`href="#readme-${encodeURIComponent(id)}"`));
    assert.ok(html.includes(`id="readme-${id}"`));
  }
  assert.ok(html.includes('<strong>new</strong>'));
});

test('sanitize embedded HTML, preserve GFM tables, code and checklists', () => {
  const html = render(
    '<script>bad()</script>\n\n<img src="./file" onerror="bad()"><a id="copy" href="javascript:bad()">hi</a>\n\n```nim\nlet value = "<x>"\n```\n\n| key |\n|---|\n|value|\n\n- [x] Done',
  );
  assert.doesNotMatch(html, /script>|onerror|javascript:|id="copy"/);
  assert.match(html, /id="readme-copy"/);
  assert.match(html, /<table>/);
  assert.match(html, /<input .*disabled/);
  assert.match(html, /hljs-keyword/);
  assert.match(html, /&lt;x&gt;/);
  assert.equal(webUrl('javascript:alert(1)'), '');
  assert.equal(webUrl('https://user@example.com/'), '');
  assert.equal(repository({ url: 'https://example.com/github.com/other' }).raw, undefined);
});

test('read only literal manifest fields and top-level dependencies', () => {
  const text = `version  = "2.0" # default branch
license = "MIT"
author = someProc()
requires "nim >= 2.2", "httpclient"
requires("jsony >= 1")
when defined(windows):
  requires "winim"`;
  assert.deepEqual(manifestFields(text), {
    version: '2.0',
    license: 'MIT',
    requires: ['nim >= 2.2', 'httpclient', 'jsony >= 1'],
  });
  const entries = ['lib.nimble', 'tool.nimble', 'ReadMe.MD'].map((name) => ({ name, type: 'blob' }));
  assert.equal(sourceFiles(entries, 'lib').manifest?.name, 'lib.nimble');
  assert.equal(sourceFiles(entries, 'other').manifest, null);
  assert.equal(sourceFiles(entries, 'lib').readme?.name, 'ReadMe.MD');
  const unnamed = { type: 'blob', name: '.nimble' };
  assert.equal(sourceFiles([unnamed], 'lv2').manifest, unnamed);
  assert.equal(sourceFiles([unnamed, ...entries], 'lib').manifest?.name, 'lib.nimble');
  assert.equal(sourceFiles([unnamed, ...entries], 'other').manifest, null);
  assert.equal(prepare({ name: 'lib', doc: 'https://docs.example.org/' }).docs, 'https://docs.example.org/');
});

test('merge GitHub topics by repository, not package name', () => {
  const packages: SourcePackage[] = [{ name: 'library', source }];
  const make = (owner: string) => ({
    name: 'library',
    description: '',
    stargazers_count: 0,
    pushed_at: '',
    forks_count: 0,
    private: false,
    archived: false,
    fork: false,
    full_name: `${owner}/library`,
    html_url: `https://github.com/${owner}/library`,
  });
  addNimony(packages, [make('example'), make('other'), make('other'), { ...make('fork'), fork: true }]);
  assert.equal(packages.length, 2);
  assert(packages[0].nimony && !packages[0].unlisted);
  assert(packages[1].nimony && packages[1].unlisted);
  assert.equal(prepare({ name: 'test', manifest: { name: 'test.nimble', text: 'compiler = "nimony"' } }).nimony, true);
  assert.equal(prepare({ name: 'test', description: 'No Nimony support' }).nimony, false);
});

test('a topic search outage restores discovery only, not cached GitHub observations or files', async (t) => {
  const cached = (name: string): SourcePackage => ({
    name,
    url: `https://github.com/example/${name}`,
    unlisted: true,
    nimony: true,
    description: 'Nimony tools',
    tags: ['nimony'],
    license: 'MIT',
    stars: 20,
    forks: 3,
    github: { ...github, id: 42, count: 1, releases: [{ tag: 'v1', date: '2026-12-01', files: { a: 10 } }] },
    release: { tagName: 'v1', url: '' },
    manifest: { name: `${name}.nimk`, text: 'compiler = "nimony"' },
    pnakTag: 'v1.0',
    readme: { name: 'README.md', text: '# old' },
    updated: '2026-12-21',
  });
  const registered = { name: 'listed', url: 'https://github.com/example/listed.git' };
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) =>
    url.endsWith('/packages.json') ? Response.json([registered]) : new Response(null, { status: 503 }),
  );
  const previous = [cached('tool'), cached('listed')];
  const packages = await loadRegistry(previous);
  assert.equal(packages.length, 2);
  assert(packages[0].nimony && !packages[0].unlisted); // Newly registered, not duplicated.
  const project = packages[1];
  assert(project.unlisted && project.nimony);
  assert.equal(project.source?.repo, 'example/tool');
  assert.equal(project.description, 'Nimony tools');
  const cache = sourceCache(previous);
  await enrichBatch(packages, cache, async () => ({ p0: null, p1: null }));
  for (const field of ['github', 'stars', 'forks', 'updated', 'release', 'manifest', 'readme', 'pnakTag'] as const) {
    assert.equal(project[field], undefined, field);
  }
  const yesterday = updateHistory(previous, '2026-12-21');
  const today = updateHistory(packages, '2026-12-22', yesterday.history);
  assert.equal(today.observed, 0);
  assert.deepEqual(today.history[42].points, [['2026-12-21', 20, null, 3]]);
});

test('repeated topic outages keep registered projects by repository, not by name or old metadata', async (t) => {
  const url = 'https://github.com/team/tool';
  const registered = { name: 'tool', url: `${url}.git`, tags: ['io'], description: 'Current registry' };
  let outage = true;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) =>
    url.endsWith('/packages.json')
      ? Response.json([registered])
      : outage
        ? new Response(null, { status: 503 })
        : Response.json({ items: [] }),
  );
  const first = await loadRegistry([{ name: 'tool', url, unlisted: true, nimony: true }]);
  assert(first[0].nimony && !first[0].unlisted);
  const cached = { ...first[0], description: 'Old', stars: 4, github, manifest: { name: 'tool.nimble', text: '' } };
  const second = await loadRegistry([cached]);
  assert.equal(second.length, 1);
  assert.deepEqual(second, first);
  const moved = await loadRegistry([{ ...cached, url: 'https://github.com/other/tool' }]);
  assert.equal(moved.length, 1);
  assert(!moved[0].nimony);
  outage = false; // A successful topic search is authoritative again.
  assert(!(await loadRegistry(second))[0].nimony);
});

test('resolve case and section numbering in older README links without guessing ambiguous anchors', () => {
  const html = render(
    '[A](#Usage) [B](#setup) [C](#More) [D](#Raw)\n\n## Usage\n## 1.2. Setup\n## 1.3. More\n## 2.4. More\n<a name="Raw"></a>',
  );
  for (const id of ['usage', '12-setup', 'Raw']) assert.ok(html.includes(`href="#readme-${id}"`));
  assert.doesNotMatch(html, /href="#readme-.*?More"/);
  assert.ok(html.includes('id="readme-Raw"'));
});

test('keep README text when a section is gone and resolve unique decorated headings', () => {
  const html = render('[API](#quickStart) [Top](#top) [Lost](#missing) [Broken](#%zz)\n\n## 🚀 Quick start');
  assert.match(html, /href="#readme--quick-start"/);
  assert.match(html, /href="#readme"/);
  assert.match(html, />Lost<\/a>/);
  assert.doesNotMatch(html, /href="(?:#readme-missing|#readme-%|")/);
});

test('resolve SourceHut file and image links without mistaking other hosts for SourceHut', () => {
  const srht = repository({ url: 'https://git.sr.ht/~example/demo' });
  const html = renderReadme({ name: 'README.md', text: '[Manual](doc.md) ![logo](logo.png)' }, srht);
  assert.ok(html.includes('href="https://git.sr.ht/~example/demo/tree/HEAD/item/doc.md"'));
  assert.ok(html.includes('src="https://git.sr.ht/~example/demo/blob/HEAD/logo.png"'));
  assert.equal(repository({ url: 'https://github.com/~example/demo' }).repo, undefined);
});

test('keep the last good README on temporary source failure, never cache HTML error pages', async (t) => {
  const url = 'https://codeberg.org/owner/demo';
  const pkg: SourcePackage = { name: 'demo', url, source: repository({ url }), method: 'git' };
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (url: string) =>
    url.endsWith('.nimble')
      ? new Response('version = "1.1"')
      : new Response('<html>Not a README</html>', { headers: { 'Content-Type': 'text/html' } }),
  );
  const previous = {
    readme: { name: 'README.md', text: '# Good README' },
    manifest: { name: 'demo.nimble', text: 'version = "1.0"' },
  };
  await Effect.runPromise(Effect.provide(enrichRaw([pkg], sourceCache([{ ...pkg, ...previous }])), httpLive));
  assert.equal(pkg.readme?.text, '# Good README');
  assert.equal(pkg.manifest?.text, 'version = "1.1"');
});

test('read complete multiline calls with comments and pins, skipping conditional and computed calls', () => {
  const text = `requires "nim >= 1.6.16",  # compiler
   "bearssl >= 0.2.14",

   # pinned to a branch
   "https://github.com/x/a#branch", "stew >= 0.5.0"
requires(
  "results",
  "bearssl >= 0.2.14",
)
requires "one", #[ outer #[ nested ]# ]# "two" #[ trailing ]#
requires "three", #[ multi
  requires "ignored"
]#
  "four"
requires "not-literal" #[ multi
]# & dep
requires "five" #[ multi
]#, "six"
requires #[ multi
]# "seven"
#[ top-level ]#requires "eight"
#[ outer #[ inner ]#
]#requires "nine"
##[ Documentation #[ example ]#
##[ nested ]##
requires "not-a-dependency"
]##
requires "ten" #[ before a leading comma ]#
  , "eleven"
requires "computed-prefix" #[ before an expression ]#
, getDependency()
requires "https://github.com/x/a#[pin]"
requi#[ split token ]#res "discard"
requires "computed",
  getDependency()
when defined(windows):
  requires "winim"
let example = """
requires "example"
"""
#[ nested #[ comment ]#
requires "comment"
]#
requires "unfinished",
requires "final"`;
  assert.deepEqual(manifestFields(text).requires, [
    'nim >= 1.6.16',
    'bearssl >= 0.2.14',
    'https://github.com/x/a#branch',
    'stew >= 0.5.0',
    'results',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'https://github.com/x/a#[pin]',
    'final',
  ]);
});

test('distinguish default branch, GitHub releases and tags, normalize metadata without inferring support', () => {
  const pkg = prepare({
    name: 'lib',
    url: 'https://github.com/old/lib.git',
    tags: [' GUI ', 'gui', 'Windows', ''],
    license: 'Apache License 2.0',
    github: { ...github, name: 'current/renamed', commit: 'abc', latestTag: 'nightly' },
    manifest: { name: 'lib.nimble', text: 'version = "1.5"\nrequires "nim >= 1.6.16", "nim-glfw"\nbin = @["lib"]' },
    release: { tagName: 'v1.3', url: 'https://github.com/current/renamed/releases/tag/v1.3' },
    activity: {
      repoId: 1,
      created: github.created,
      issues: 0,
      pulls: 0,
      count: 1,
      downloads: null,
      downloads7: null,
      downloads30: null,
      charts: [],
      releases: [{ tag: 'v1.4-alpha', date: '2026-12-20', prerelease: true }],
    },
  });
  assert.equal(pkg.owner, 'current');
  assert.equal(pkg.registryUrl, 'https://github.com/old/lib');
  assert.equal(pkg.url, 'https://github.com/current/renamed');
  assert.deepEqual([pkg.version, pkg.stable, pkg.prerelease, pkg.latestTag], ['1.5', 'v1.3', 'v1.4-alpha', 'nightly']);
  assert.deepEqual(pkg.tags, ['gui', 'windows']);
  assert.deepEqual(pkg.platforms, ['windows']);
  assert.equal(pkg.kind, 'application');
  assert.equal(pkg.license, 'Apache-2.0');
  assert.equal(pkg.nimRequirement, '>= 1.6.16');
  assert.equal(pkg.nimMin, '1.6.16');
  assert.equal(
    prepare({ name: 'test', manifest: { name: 'test.nimble', text: 'requires "nim >= 2.0 & < 2.2"' } }).nimMin,
    undefined,
  );
});

test('separate Nimble dependencies inside a single literal, preserving dependency feature lists', () => {
  const item = prepare({
    name: 'test',
    manifest: {
      name: 'test.nimble',
      text: `requires "nim >= 1.6.0, deser >= 0.3.2",
    "gh:elcritch/sigils == 0.43.1 [binny, closures], zippy"`,
    },
  });
  assert.equal(item.nimMin, '1.6.0');
  assert.deepEqual(item.requires, [
    'nim >= 1.6.0',
    'deser >= 0.3.2',
    'gh:elcritch/sigils == 0.43.1 [binny, closures]',
    'zippy',
  ]);
});

test('a failed raw README lookup cannot restore a manifest confirmed missing', async (t) => {
  const url = 'https://codeberg.org/owner/demo';
  const pkg: SourcePackage = { name: 'demo', url, source: repository({ url }), method: 'git' };
  const old = {
    ...pkg,
    manifest: { name: 'demo.nimble', text: 'deleted' },
    readme: { name: 'README.md', text: 'cached' },
  };
  t.mock.method(console, 'warn', () => {});
  t.mock.method(
    globalThis,
    'fetch',
    async (url: string) => new Response(null, { status: url.endsWith('.nimble') ? 404 : 503 }),
  );
  await Effect.runPromise(Effect.provide(enrichRaw([pkg], sourceCache([old])), httpLive));
  assert.equal(pkg.manifest, undefined);
  assert.deepEqual(pkg.readme, old.readme);
});
