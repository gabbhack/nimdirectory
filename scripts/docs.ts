import {
  documentation,
  revisionDiff,
  versionPath,
  type DocumentationInput,
  type ApiSymbol,
  type DocPackage,
  type DocSnapshot,
  type DocStatus,
  type Reference,
  type ReferenceModule,
  type RevisionDiff,
} from './docs-data.ts';
import type { Package } from './packages.ts';
import { esc, packageLink, page, write } from './site.ts';
import { repository, webUrl } from './sources.ts';
import { writeDocsIndex, writeReference } from './docs-markdown.ts';
import { buildHighlighter, description, nim } from './highlight.ts';

interface Documentation {
  docUrl: string;
  docStatus: DocStatus | 'external' | 'unavailable';
  documented: number;
  coverage: number | null;
  builds: ReturnType<typeof documentation>['builds'];
  docVersions: ReturnType<typeof documentation>['docVersions'];
  symbols: ApiSymbol[];
  reference?: string;
}
export type DocumentedPackage = Package & Documentation;

const status: Record<DocStatus, string> = {
  full: 'Compiler documentation',
  source: 'Source index',
  failed: 'Build failed',
};
const kinds: Record<string, string> = {
  proc: 'Procedures',
  func: 'Functions',
  method: 'Methods',
  type: 'Types',
  template: 'Templates',
  macro: 'Macros',
  iterator: 'Iterators',
  const: 'Constants',
  var: 'Variables',
  let: 'Bindings',
  converter: 'Converters',
};
const options = { markdown: true, style: '/css/docs.css', script: '/js/docs.js' };
const search =
  '<form class="docs-search" action="/docs/"><input type="search" name="q" id="docs-query" aria-label="Search all APIs" placeholder="Symbol or module" required><button>Search APIs</button></form>';
const table = (titles: string[], rows: (string | number)[][]) =>
  '<div class="docs-table"><table><thead><tr>' +
  titles.map((title) => '<th>' + title + '</th>').join('') +
  '</tr></thead><tbody>' +
  rows.map((row) => '<tr>' + row.map((value) => '<td>' + value + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div>';
const outcome = (value: boolean | null) => (value == null ? 'Not run' : value ? 'Passed' : 'Failed');
const percent = (n: number | null) => (n == null ? '—' : n + '%');
const link = (url: string, label: string) => '<a href="' + esc(url) + '">' + esc(label) + '</a>';

function versionsNav(revisions: Reference[], selected: Reference, path?: string) {
  return (
    '<nav class="docs-versions" aria-label="Documentation versions">' +
    revisions
      .map((v) => {
        const target = v.modules.find((m) => m.path === path)?.url || v.url;
        return v === selected ? '<strong aria-current="page">' + esc(v.version) + '</strong>' : link(target, v.version);
      })
      .join('') +
    '</nav>'
  );
}

function diffView({ previous, current, added, changed, removed, newRequirements, oldRequirements }: RevisionDiff) {
  const row = (op: string, item: RevisionDiff['added'][number]) =>
    '<li><code>' + esc(op + ' ' + item.path) + ' · ' + nim(item.signature) + '</code></li>';
  const entries = [
    ...oldRequirements.map((dep) => '<li><code>− requires ' + esc(dep) + '</code></li>'),
    ...newRequirements.map((dep) => '<li><code>+ requires ' + esc(dep) + '</code></li>'),
    ...changed.map(([a, b]) => row('−', a) + row('+', b)),
    ...removed.map((item) => row('−', item)),
    ...added.map((item) => row('+', item)),
  ];
  return `<section class="docs-diff" id="diff"><h2>API diff</h2>
    <p>${link(previous.url, previous.version)} → ${esc(current.version)} · ${added.length} added · ${removed.length} removed · ${changed.length} changed</p>
    <p>Documentation coverage · ${percent(previous.coverage)} → ${percent(current.coverage)}</p>
    ${removed.length || changed.length || oldRequirements.length || newRequirements.length ? '<p>Review possible incompatibilities in signatures or manifest requirements.</p>' : ''}
    ${previous.status !== current.status ? '<p>Extraction methods differ. Some apparent changes may reflect parser coverage.</p>' : ''}
    ${entries.length ? '<details><summary>Inspect changes</summary><ul>' + entries.join('') + '</ul></details>' : ''}</section>`;
}

function overview(
  pkg: DocPackage,
  revisions: Reference[],
  current: Reference,
  diff: RevisionDiff | undefined,
  path: string,
) {
  const { version, status: mode, symbols, documented, modules, builds } = current;
  const title = pkg.name + ' ' + version;
  const external = webUrl(pkg.docs);
  const commit = current.commit
    ? link(pkg.url + '/tree/' + current.commit, current.commit.slice(0, 10))
    : 'v' + esc(version);
  const matrix = builds.map((b) => [
    esc(b.compiler),
    esc(b.platform || '—'),
    b.docs === 'full' ? 'Passed' : b.docs === 'source' ? 'Not run' : 'Failed',
    outcome(b.compiled),
    outcome(b.tests),
  ]);
  const description =
    title +
    ' API reference. ' +
    modules.length +
    ' modules and ' +
    symbols.length +
    ' exported symbols. ' +
    status[mode] +
    '.';
  page(
    path + 'index.html',
    title + ' API',
    description,
    `<div class="docs">
    <div class="docs-head">${link('/docs/', 'All documentation')} ${pkg.id === 'std' ? '' : packageLink(pkg)} ${search}</div>
    <h1>${esc(pkg.name)}</h1>${versionsNav(revisions, current)}
    <p>${status[mode]} · ${commit}${current.compiler ? ' · Nim ' + esc(current.compiler) : ''}</p>
    ${mode === 'source' ? '<p>Static declarations only. Conditional exports, macros and inferred types may be missing.</p>' : ''}
    ${pkg.nimony ? '<p class="docs-note">Declared Nimony support. No Nimony compiler was run.</p>' : ''}
    ${external ? link(external, 'External documentation ↗') : ''}
    ${current.failure ? '<p class="docs-note">Showing the previous successful snapshot. ' + esc(current.failure.commit.slice(0, 10)) + ' failed. ' + esc(current.failure.diagnostic) + '</p>' : ''}
    ${current.diagnostic ? '<p class="docs-note">' + esc(current.diagnostic) + '</p>' : ''}
    <div class="docs-columns"><section><h2>Modules <small>${modules.length}</small></h2>
      <ul class="docs-list">${modules.map((m) => '<li>' + link(m.url, m.name) + '<small>' + m.entries.length + '</small></li>').join('')}</ul>
    </section><div>
    ${
      symbols.length
        ? `<section><h2>Documentation coverage</h2>
      <p class="docs-stat"><strong>${percent(current.coverage)}</strong> ${documented} of ${symbols.length} symbols</p>
      <progress aria-label="Documentation coverage" value="${documented}" max="${symbols.length}"></progress>
      ${table(
        ['Kind', 'Documented', 'Total'],
        current.kinds.map((row) => [esc(row.kind), row.documented, row.total]),
      )}
    </section>`
        : '<p>No API declarations are available for this revision.</p>'
    }
    ${current.requires.length ? '<section><h2>Declared requirements</h2><p>' + current.requires.map(esc).join(' · ') + '</p></section>' : ''}
    ${
      matrix.length
        ? '<section><h2>Builds</h2>' +
          table(['Compiler', 'Platform', 'JSON docs', 'Compile', 'Tests'], matrix) +
          '<p class="docs-note">Clean containers with the standard library only. Dependencies or native files may be missing. ' +
          (builds[0].test
            ? 'Test entry point · ' + esc(builds[0].test)
            : 'No test entry point selected. Large test suites may be omitted.') +
          '</p></section>'
        : ''
    }
    ${diff ? diffView(diff) : ''}
    </div></div></div>`,
    options,
  );
}

function modulePage(pkg: DocPackage, revisions: Reference[], rev: Reference, mod: ReferenceModule) {
  const groups = [...Map.groupBy(mod.entries, (entry) => entry.kind)];
  const sample = mod.example ? 'import ' + mod.name + '\n\n' + mod.example : '';
  const compiler = pkg.id === 'std' ? (rev.version === '2.2.4' ? '2.2.16' : rev.version) : '';
  const choice = compiler
    ? ' · Nim ' + compiler + (compiler !== rev.version ? ' (nearest available version)' : '')
    : '';
  const label = mod.name + ' · ' + pkg.name + ' ' + rev.version;
  const title =
    mod.name +
    ' in ' +
    pkg.name +
    ' ' +
    rev.version +
    '. ' +
    mod.entries.length +
    ' API symbols, signatures and source links.';
  page(
    mod.url,
    label,
    title,
    `<div class="docs">
    <div class="docs-head">${link('/docs/', 'All documentation')} ${link(rev.url, pkg.name + ' ' + rev.version)} ${search}</div>
    <div class="docs-module"><aside>${versionsNav(revisions, rev, mod.path)}
      <nav aria-label="On this page"><h2>On this page</h2><ul class="docs-list">${groups
        .map(([kind, rows]) => '<li>' + link('#kind-' + kind, kinds[kind]) + '<small>' + rows.length + '</small></li>')
        .join('')}</ul></nav>
      <details id="docs-modules"><summary>All modules · ${rev.modules.length}</summary>${link(rev.url, 'Module index')}</details>
    </aside>
    <article><h1>${esc(mod.name)}</h1><p>${status[rev.status]} · ${link(mod.source, 'View source ↗')}</p>
    ${description(mod.description)}
    ${
      sample
        ? `<details class="docs-example"><summary>Example</summary>
      <pre><code id="docs-code">${nim(sample)}</code></pre>
      <a hidden id="docs-play" data-package="${esc(pkg.id)}" data-commit="${esc(rev.commit)}" data-compiler="${esc(compiler)}">Open in NimPlay${esc(choice)} ↗</a></details>`
        : ''
    }
    ${groups
      .map(
        ([kind, rows]) => `<section id="kind-${esc(kind)}"><h2>${esc(kinds[kind])} <small>${rows.length}</small></h2>
      ${rows
        .map(
          (entry) => `<div class="docs-entry" id="${entry.anchor}">
        <div>${link('#' + entry.anchor, entry.name)} ${link(mod.source + '#L' + entry.line, 'Source ↗')}</div>
        <pre><code>${nim(entry.signature)}</code></pre>
        ${description(entry.description)}
      </div>`,
        )
        .join('')}</section>`,
      )
      .join('')}
    </article></div></div>`,
    options,
  );
}

function render(origin: string, pkg: DocPackage, data: Pick<DocSnapshot['projects'][number], 'versions' | 'failures'>) {
  const { current, versions, docVersions, builds } = documentation(pkg, data.versions, data.failures);
  const latest = versionPath(pkg, 'latest');
  let reference: string | undefined;
  for (const [i, revision] of versions.entries()) {
    const diff = revisionDiff(versions, i);
    const markdown = writeReference(origin, pkg, revision, diff, revision === current ? latest : '');
    if (revision === current) reference = markdown;
    overview(pkg, versions, revision, diff, revision.url);
    if (revision === current) overview(pkg, versions, revision, diff, latest);
    for (const mod of revision.modules) modulePage(pkg, versions, revision, mod);
  }
  return {
    docUrl: latest,
    docStatus: current.status,
    symbols: current.symbols,
    documented: current.documented,
    coverage: current.coverage,
    docVersions,
    builds,
    reference,
  };
}

export function buildDocs(
  { packages: source, origin }: { packages: Package[]; origin: string },
  { snapshot: cache, std }: DocumentationInput,
) {
  buildHighlighter();
  const versions = [std];
  if (cache.std?.version === '2.2.4' && std.version !== cache.std.version) versions.push(cache.std);
  const library = { id: 'std', name: 'Standard library', url: 'https://github.com/nim-lang/Nim' };
  const projects = [{ ...library, ...render(origin, library, { versions }) }];
  const byId = new Map(source.map((p) => [p.id, p]));
  const documented = new Map<string, DocumentedPackage>();
  // Symbol ties follow the documentation snapshot, independently of Pagefind's ID order.
  for (const record of cache.projects) {
    const pkg = byId.get(record.id);
    if (!pkg || pkg.id === 'std' || documented.has(pkg.id) || !record.versions.length) continue;
    if (repository(pkg).repo?.toLowerCase() !== record.repo.toLowerCase()) continue;
    const project = { ...pkg, ...render(origin, pkg, record) };
    projects.push(project);
    documented.set(pkg.id, project);
  }
  const packages = source.map((pkg): DocumentedPackage => {
    const project = documented.get(pkg.id);
    if (project) return project;
    const docUrl = webUrl(pkg.docs);
    return {
      ...pkg,
      docUrl,
      docStatus: docUrl ? 'external' : 'unavailable',
      coverage: null,
      documented: 0,
      builds: [],
      symbols: [],
      docVersions: [],
    };
  });
  writeDocsIndex(origin, projects);
  const symbols = projects.flatMap((p) => p.symbols);
  write('/js/symbols.json', symbols);
  // Package cards show the first declaration of a name. Leave overloads and signatures to API search.
  const links = [...documented.values()].flatMap((p) =>
    Array.from(
      Map.groupBy(p.symbols, (s) => s.name),
      ([name, [{ kind, url }]]) => ({ id: p.id, name, kind, url }),
    ),
  );
  write('/js/symbolLinks.json', links);
  const hosted = projects
    .filter((p) => p.id !== 'std' && p.symbols.length)
    .sort((a, b) => a.name.localeCompare(b.name));
  const failed = projects.filter((p) => p.docStatus === 'failed');
  const full = hosted.filter((p) => p.docStatus === 'full').length;
  const external = packages.filter((p) => p.docStatus === 'external');
  const suggestions = ['parseJson', 'type:JsonNode', 'module:strutils', 'string -> JsonNode'];
  if (symbols.some((s) => s.id === 'jsony' && s.name === 'fromJson')) suggestions.splice(1, 0, 'jsony::fromJson');
  const description =
    'Explore the Nim standard library and package documentation. Find symbols, compare APIs and check compiler builds.';
  page(
    '/docs/index.html',
    'Documentation',
    description,
    `<div class="docs docs-index"><h1>Documentation</h1>
    <p>${esc(description)}</p>${search}
    <div class="docs-suggestions">Try ${suggestions.map((term) => link('/docs/?q=' + encodeURIComponent(term), term)).join(' · ')}</div>
    <p id="docs-status" role="status"></p><ol id="docs-results"></ol><button id="docs-more" hidden>Show more symbols</button>
    <section id="packages"><h2>API reference <small>${symbols.length.toLocaleString('en')} symbols</small></h2>
    ${hosted.length ? '<p>Standard library and ' + hosted.length + ' packages · ' + full + ' documented by the compiler · ' + (hosted.length - full) + ' indexed from source</p>' : ''}
    ${table(
      ['Library', 'Method', 'Symbols', 'Coverage', 'Versions'],
      [projects[0], ...hosted].map((p) => [
        link(p.docUrl, p.name),
        status[p.docStatus],
        p.symbols.length,
        percent(p.coverage),
        p.docVersions.map((v) => link(v.url, v.version)).join(' · '),
      ]),
    )}
    </section>
    ${
      failed.length
        ? '<section><h2>Build diagnostics</h2><p>No API declarations were available for ' +
          failed.map((p) => link(p.docUrl, p.name)).join(', ') +
          '.</p></section>'
        : ''
    }
    ${
      external.length
        ? '<section><h2>External documentation <small>' +
          external.length +
          '</small></h2><ul class="docs-external">' +
          external.map((p) => '<li>' + link(p.docUrl, p.name + ' ↗') + '</li>').join('') +
          '</ul></section>'
        : ''
    }
    </div>`,
    options,
  );
  console.log(
    'Documentation:',
    hosted.length,
    'packages,',
    full,
    'compiler-generated,',
    symbols.length,
    'symbols including the standard library',
  );
  return { packages, symbols };
}
