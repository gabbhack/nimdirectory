import test from 'node:test';
import assert from 'node:assert/strict';
import type { Package } from '../src/browser/search/catalog.ts';
import { parsePackages } from '../scripts/packages.ts';
import { catalogId, initialCatalog } from '../scripts/catalog.ts';
import { extractExamples, searchFields } from '../scripts/discover.ts';
import { compatibility, parseQuery, rankPackages, searchSymbols } from '../src/browser/discover-search.ts';
import {
  importsIn,
  installCommands,
  moduleIndex,
  resolveImport,
  type ImportPackage,
} from '../src/browser/discover-imports.ts';
import { searchExamples, similarExamples } from '../src/browser/discover-examples.ts';
import { resolvePackageId } from '../src/browser/package-id.ts';

const pkg = (name: string, data: Partial<Package> = {}) => ({ id: name, name, tags: [], ...data });
const modulePkg = (
  name: string,
  data: Partial<ImportPackage> & { aliases?: string[]; examples?: { imports: string[] }[] } = {},
) => ({ id: name, name, examples: [], ...data });

test('the first search page ranks each catalogue separately and keeps Pagefind IDs in input order', () => {
  const rows = [
    pkg('unknown', { nimony: true }),
    pkg('zero', { stars: 0, nimony: true }),
    ...Array.from({ length: 26 }, (_, i) => pkg('pkg' + i, { stars: 1 })),
  ];
  const ids = rows.map((p) => p.id);
  const initial = initialCatalog(rows);
  assert.deepEqual(
    initial.all.map((p) => p.id),
    ids.slice(2, 27),
  );
  assert.deepEqual(
    initial.nimony.map((p) => p.id),
    ['zero', 'unknown'],
  );
  assert.equal(initial.catalogId, catalogId(ids));
  assert.deepEqual(
    rows.map((p) => p.id),
    ids,
  );
});

test('an exact name, alias and tags beat substrings, API, README and typo matches', () => {
  const gui = pkg('gui'),
    alias = pkg('ui', { aliases: ['GUI'] });
  const tag = pkg('nimx', { tags: ['gui'] }),
    old = pkg('old', { tags: ['gui'], archived: true, stars: 500 });
  const description = pkg('editor', { description: 'A GUI library' });
  const prefix = pkg('guildenstern', { description: 'HTTP server' });
  const api = pkg('api'),
    readme = pkg('readme'),
    typo = pkg('gvi');
  const results = rankPackages('gui', [old, prefix, description, alias, gui, tag], [typo, gui], [api], [readme, tag]);
  assert.deepEqual(results.slice(0, 4), [gui, alias, tag, description]);
  const retired = { ...gui, archived: true };
  assert.deepEqual(rankPackages('gui', [tag, alias, retired]), [retired, alias, tag]);
  assert.deepEqual(results.slice(-3), [api, readme, typo]);
  assert(results.includes(old) && results.includes(prefix));
  const web = pkg('web', { tags: ['web', 'framework'] });
  const game = pkg('engine', { tags: ['framework'] });
  assert.deepEqual(rankPackages('web framework', [game, web], [], [], []), [web]);
});

test('exact package IDs and aliases survive normalized collisions in either catalogue order', () => {
  const upper = pkg('Lib', { aliases: ['Old'], stars: 100 });
  const lower = pkg('lib', { aliases: ['old'], stars: 1 });
  const extra = pkg('lib', { id: 'nimony~team~lib' });
  assert.deepEqual(rankPackages(extra.id, [upper, lower, extra]), [extra]);
  const pair = [upper, lower];
  for (const packages of [pair, pair.toReversed()]) {
    const examples = packages.map(({ id }) => ({ id: id + '-1', package: id, code: 'draw()', imports: [] }));
    const symbols = packages.map(({ id }) => ({ id, kind: 'proc', name: 'draw', url: '#' }));
    assert.equal(rankPackages('lib', packages)[0], lower);
    assert.equal(rankPackages('old', packages)[0], lower);
    assert.equal(resolvePackageId('Old', packages), 'Lib');
    assert.equal(resolvePackageId('old', packages), 'lib');
    assert.equal(resolvePackageId('OLD', packages), undefined);
    assert.deepEqual(
      searchExamples(examples, { package: 'lib' }),
      examples.filter((e) => e.package === 'lib'),
    );
    assert.deepEqual(
      searchSymbols(symbols, 'Lib::draw'),
      symbols.filter((s) => s.id === 'Lib'),
    );
    assert.deepEqual(searchExamples(examples, { package: 'LIB' }), []);
    assert.deepEqual(searchSymbols(symbols, 'LIB::draw'), []);
    assert.deepEqual(
      searchExamples(
        examples.filter((e) => e.package === 'lib'),
        { package: 'Lib' },
        packages,
      ),
      [],
    );
    assert.deepEqual(
      searchSymbols(
        symbols.filter((s) => s.id === 'lib'),
        'Lib::draw',
        packages,
      ),
      [],
    );
  }
  assert.equal(resolvePackageId('OLD', [lower]), 'lib');
  assert.equal(resolvePackageId('team/lib', [{ ...extra, label: 'team/lib' }]), extra.id);
  const std = { id: 'std', kind: 'proc', name: 'draw', url: '#' };
  const upperStd = { ...std, id: 'Std' };
  assert.deepEqual(searchSymbols([std, upperStd], 'Std::draw', [upperStd]), [upperStd]);
  assert.deepEqual(searchSymbols([std], 'STD::draw', []), [std]);
  assert.deepEqual(searchSymbols([std], 'Std::draw', [upperStd]), []);
});

test('inline operators compose with each other and URL controls without changing API syntax', () => {
  const p = pkg('web', {
    tags: ['http', 'server', 'web'],
    license: 'MIT',
    stars: 101,
    owner: 'Treeform',
    author: 'John Doe',
    archived: true,
    nimony: true,
    updated: '2026-03-01',
    depends: ['chronos'],
    dependencies: 2,
    dependents: 0,
    docs: true,
    examples: 1,
    releases: true,
    kind: 'library',
    host: 'codeberg',
    platforms: ['linux'],
  });
  const params = new URLSearchParams(
    'tags=web,http&minStars=101&minDependencies=1&since=2026-03-01&platform=Linux&kind=library&host=codeberg',
  );
  const filters =
    'tag:http tag:server owner:treeform author:"John Doe" license:MIT stars:>100 updated:2026 depends:Chronos ' +
    'is:archived is:nimony has:docs has:examples has:releases dependencies:<=2 dependents:0';
  const query = parseQuery('pixie::newImage ' + filters, params);
  assert.equal(query.text, 'pixie::newImage');
  assert(query.include(p));
  assert(!query.include({ ...p, stars: 100 }));
  assert(!query.include({ ...p, updated: '2026-02-28' }));
  assert(!query.include({ ...p, tags: ['http', 'web'] }));
  assert(!parseQuery('stars:<10').include(pkg('unknown')));
  assert(!parseQuery('stars:>abc').include(p));
  assert(!parseQuery('', new URLSearchParams('archived=0')).include(p));
  assert.equal(parseQuery('type:Image module:pixie').text, 'type:Image module:pixie');
});

test('Nim requirements preserve strict bounds, ranges, exact versions and unknowns', () => {
  const state = (nimRequirement: string, version = '2.4.4') => compatibility({ nimRequirement }, version);
  assert.equal(state('>= 2.4'), 'meets');
  assert.equal(state('> 2.4.4'), 'newer');
  assert.equal(state('>= 2.10'), 'newer');
  assert.equal(state('>= 1.6 & < 2.4.4'), 'outside');
  assert.equal(state('== 2.4.3'), 'outside');
  assert.equal(state('>= 2.4 & <= 2.4.4'), 'meets');
  assert.equal(state('^= 2.2.0'), 'meets');
  assert.equal(state('^= 0.3.2', '0.4.0'), 'outside');
  assert.equal(state('>= 2.4 | #devel'), 'unknown');
  assert.equal(state(''), 'unknown');
  assert.equal(state('>= 1.6', 'not a version'), 'unknown');
  assert.equal(compatibility({ nimony: true }, '2.4.4'), 'nimony');
  assert(parseQuery('nim:2.4.4').include(pkg('demo', { nimRequirement: '>= 2.0' })));
  assert(!parseQuery('nim:2.4.4').include(pkg('unknown')));
});

test('catalogue fields resolve aliases and exclude the compiler and duplicate constraints', () => {
  const [colors, , demo] = parsePackages([
    { name: 'colors' },
    { name: 'colour', alias: 'colors' },
    { name: 'nim' },
    {
      name: 'demo',
      hasManifest: true,
      url: 'https://gitlab.com/example/app',
      activity: { count: 1 },
      platforms: ['windows'],
      markdown: 'Hello',
      requires: ['nim >= 2.0', 'compiler#head', 'colour >= 1', 'colors < 2', 'absent'],
    },
    { name: 'compiler', alias: 'nim' },
    { name: 'tool', requires: ['demo'] },
  ]);
  const fields = searchFields(
    {
      ...demo,
      docUrl: '/docs/demo/latest/',
      docStatus: 'source',
      coverage: null,
      documented: 0,
      builds: [],
      symbols: [],
      docVersions: [],
      examples: [],
      examplesUrl: '',
    },
    new Map([['colors', colors]]),
  );
  assert.equal(fields.host, 'gitlab');
  assert.equal(fields.dependencies, 2);
  assert(parseQuery('', new URLSearchParams('minDependencies=2')).include(pkg(demo.id, fields)));
  assert(!parseQuery('', new URLSearchParams('minResolvedDirect=2')).include(pkg(demo.id, fields)));
  assert.equal(fields.dependents, 1);
  assert(
    parseQuery('depends:colors depends:colour depends:absent has:releases has:docs').include(pkg(demo.id, fields)),
  );
  assert(!parseQuery('depends:nim').include(pkg(demo.id, fields)));
});

test('fenced Nim examples have stable links, preserve source and support package, call and import filters', () => {
  const markdown = [
    '~~~Nim',
    'import std/[json, strutils]',
    'echo text.from_json(User)',
    '~~~',
    '',
    '~~~js',
    'import notNim',
    '~~~',
    '',
    '> ```nim',
    '> echo "<script>"',
    '> ```',
  ].join('\n');
  const p = Object.freeze({ id: 'jsony', markdown });
  const { examples: rows, examplesUrl } = extractExamples(p);
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0].imports, ['std/json', 'std/strutils']);
  assert.equal(rows[1].code, 'echo "<script>"');
  assert.equal(examplesUrl, '/examples/?package=jsony');
  assert.equal(rows[1].url, '/examples/?example=' + rows[1].id);
  const { examples: copies } = extractExamples({ id: p.id, markdown: '# Moved\n\n' + markdown + '\n\n' + markdown });
  assert.equal(copies[1].id, rows[1].id);
  assert.equal(new Set(copies.map((row) => row.id)).size, 4);
  assert.deepEqual(searchExamples(rows, { package: 'jsony', q: 'User', function: 'fromJson', import: 'strutils' }), [
    rows[0],
  ]);
  assert.deepEqual(searchExamples(rows, { function: 'script' }), []);
  assert.deepEqual(searchExamples(rows, { example: rows[1].id }), [rows[1]]);
  assert.deepEqual(similarExamples(rows, rows[0].id), [rows[1]]);
  assert.deepEqual(similarExamples(rows, 'missing'), []);
});

test('imports handle prefixed groups, aliases, continuation lines, comments, from and except', () => {
  const code = [
    'import chronos/apps/http/httpclient, jsony as j',
    'import std/[strutils,',
    '  json,',
    '  sequtils]',
    'from os import paramStr',
    'import',
    '  pixie, # optional',
    '  math except sum, max',
    'import jsony; import ./local',
    '# import fake',
    'echo "import imaginary"',
    'let text = """',
    'import fictitious',
    '"""',
    '#[ #[ nested ]#',
    'import ignored',
    ']#',
  ].join('\n');
  assert.deepEqual(importsIn(code), [
    'chronos/apps/http/httpclient',
    'jsony',
    'std/strutils',
    'std/json',
    'std/sequtils',
    'os',
    'pixie',
    'math',
    './local',
  ]);
});

test('import providers distinguish std, aliases, unlisted projects, module URLs and README hints', () => {
  const packages = [
    modulePkg('colors', { aliases: ['colour'] }),
    modulePkg('canvas', { examples: [{ imports: ['unknown'] }] }),
    modulePkg('canvas', { id: 'nimony~owner~canvas', unlisted: true }),
    modulePkg('chronos'),
  ];
  const index = moduleIndex(packages, [
    { id: 'chronos', module: 'chronos/apps/http/httpclient', url: '/docs/http.html#request' },
    { id: 'std', module: 'std/colors', url: '/docs/std/colors.html#blue' },
  ]);
  assert.equal(resolveImport('chronos/apps/http/httpclient', index)[0].url, '/docs/http.html');
  assert.equal(resolveImport('chronos/unindexed', index)[0].id, 'chronos');
  assert.equal(resolveImport('colour', index)[0].id, 'colors');
  assert.equal(resolveImport('std/colors', index)[0].url, '/docs/std/colors.html');
  assert.equal(resolveImport('strutils', index)[0].id, 'std');
  assert.deepEqual(
    resolveImport('colors', index).map((p) => p.id),
    ['std', 'colors'],
  );
  assert.deepEqual(
    resolveImport('pkg/colors', index).map((p) => p.id),
    ['colors'],
  );
  assert.equal(resolveImport('canvas', index).length, 2);
  assert(resolveImport('unknown', index)[0].hint);
  assert.deepEqual(resolveImport('./canvas', index), []);
  assert.deepEqual(resolveImport('unresolved', index), []);
});

test('installation uses canonical package names once and only provided pnak requirements', () => {
  const requirement = 'requires "https://github.com/owner/tool#v1.0"';
  const commands = installCommands([
    modulePkg('tiny_sqlite'),
    modulePkg('tiny_sqlite'),
    modulePkg('tool', { unlisted: true, pnakRequirements: [requirement] }),
  ]);
  assert.deepEqual(commands.Nimble, ['nimble install tiny_sqlite']);
  assert.deepEqual(commands.Atlas, ['atlas use tiny_sqlite']);
  assert.deepEqual(commands['.nimble'], ['requires "tiny_sqlite"']);
  assert.deepEqual(commands.pnak, [requirement, 'pnak fetch']);
});

test('API results use the documentation search including style-insensitive Nim names', () => {
  const sym = {
    id: 'jsony',
    module: 'jsony',
    kind: 'proc',
    name: 'fromJson',
    signature: 'proc fromJson(text: string): JsonNode',
  };
  assert.deepEqual(searchSymbols([sym], 'jsony::from_json'), [sym]);
  assert.deepEqual(searchSymbols([sym], 'string -> JsonNode'), [sym]);
});

test('documentation comments cannot add imports, quoted paths and pragmas resolve normally', () => {
  const code = [
    '##[',
    '  import canvas',
    '  ##[',
    '  import colors',
    '  ]##',
    '  import ignored',
    ']##',
    'import std/os',
    'import "canvas" {.all.}',
    'import colors {.all.}',
    'from "foo/bar.nim" import baz',
    'import "pkg/quux" as q, std / [strutils, times]',
    'echo "import imaginary"',
    '##[ unclosed',
    'import fake',
  ].join('\n');
  assert.deepEqual(importsIn(code), ['std/os', 'canvas', 'colors', 'foo/bar', 'pkg/quux', 'std/strutils', 'std/times']);
  assert.deepEqual(importsIn('##[\n import canvas\n import colors\n]##\nimport std/os'), ['std/os']);
  assert.deepEqual(importsIn('import "canvas"'), ['canvas']);
});

test('standard modules require an actual name, and only indexed modules have local docs', () => {
  const index = moduleIndex(
    [modulePkg('demo')],
    [
      { id: 'std', module: 'std/custom', url: '/docs/std/custom.html#entry' },
      { id: 'demo', module: 'demo', url: '/docs/demo.html#entry' },
      { id: 'stale', module: 'gone', url: '/docs/gone.html' },
    ],
  );
  assert.deepEqual(resolveImport('std/doesnotexist', index), []);
  assert.deepEqual(resolveImport('std/os', index), [{ id: 'std' }]);
  assert.equal(resolveImport('std/custom', index)[0].url, '/docs/std/custom.html');
  assert.equal(resolveImport('demo/unindexed', index)[0].url, undefined);
  assert.deepEqual(resolveImport('gone', index), []);
});
