import { createHash } from 'node:crypto';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { marked } from 'marked';
import { importsIn, moduleIndex, resolveImport } from '../public/js/discover-imports.js';
import { page, write } from './site.mjs';

export function extractExamples(p) {
  const examples = [], copies = new Map();
  try {
    marked.walkTokens(marked.lexer(p.markdown || ''), token => {
      if (token.type !== 'code' || !/^nim(?:\s|$)/i.test(token.lang) || !token.text.trim()) return;
      const code = token.text;
      // Preserve links across README edits that move a code block.
      const hash = createHash('sha256').update(code).digest('hex').slice(0, 16);
      const n = (copies.get(hash) || 0) + 1;
      copies.set(hash, n);
      const id = p.id + '-' + hash + (n === 1 ? '' : '-' + n);
      examples.push({ id, package: p.id, code, imports: importsIn(code), url: '/examples/?example=' + id });
    });
  } catch (error) {
    console.warn('Cannot index examples for', p.id, error.message);
  }
  p.examplesUrl = examples.length ? '/examples/?package=' + p.id : '';
  p.examples = examples;
  return examples;
}

export function searchFields(p, byId) {
  const dependencies = new Set(), depends = new Set();
  for (const dep of p.dependencies) {
    const name = dep.text.split(/[\s<>=#@~^]/, 1)[0];
    if (dep.id === 'nim' || /^nim$/i.test(name)) continue;
    const target = byId.get(dep.id);
    dependencies.add(target?.id || name);
    for (const key of [name, target?.name, ...(target?.aliases || [])]) if (key) depends.add(key);
  }
  const host = p.url && new URL(p.url).hostname.replace(/^www\./, '');
  return {
    host: ({ 'github.com': 'github', 'gitlab.com': 'gitlab', 'codeberg.org': 'codeberg' })[host],
    kind: p.kind || undefined, platforms: p.platforms.length ? p.platforms : undefined,
    nimRequirement: p.nimRequirement || undefined, docs: !!(p.docs || p.docUrl && p.docStatus !== 'failed') || undefined,
    readme: !!p.readme || undefined, examples: p.examples.length || undefined,
    releases: !!(p.release || p.activity?.count > 0 || p.activity?.releases?.length) || undefined,
    depends: depends.size ? [...depends] : undefined,
    dependencies: p.hasManifest === false ? undefined : dependencies.size, dependents: p.dependents.length,
  };
}

export function buildDiscovery({ packages, byId }) {
  for (const p of packages) if (!p.examples) extractExamples(p);
  const read = file => JSON.parse(readFileSync('public/js/' + file + '.json'));
  if (!existsSync('public/js/symbols.json')) write('/js/symbols.json', []);
  const symbols = read('symbols');
  const index = moduleIndex(packages, symbols);
  const examples = [];
  for (const p of packages) {
    for (const { id, code, imports } of p.examples) {
      const dependencies = new Set([p.id]);
      for (const path of imports) {
        const rows = resolveImport(path, index);
        if (rows.length === 1 && !rows[0].hint && byId.has(rows[0].id)) dependencies.add(rows[0].id);
      }
      examples.push({ id, package: p.id, code, imports, dependencies: [...dependencies], source: p.readmeUrl || undefined });
    }
  }
  write('/js/examples.json', examples);
  write('/js/imports.json', {
    modules: [...index],
    packages: packages.map(p => ({
      id: p.id, name: p.name, owner: p.owner, unlisted: p.unlisted || undefined,
      docs: p.docUrl || p.docs || undefined, missingRepo: p.missingRepo || undefined,
      pnakRequirements: p.pnakRequirements.length ? p.pnakRequirements : undefined,
    })),
  });
  const catalog = read('packages');
  const records = new Map(catalog.map(row => [row.id, Object.assign(row, searchFields(byId.get(row.id), byId))]));
  for (const { id } of symbols) {
    const row = records.get(id);
    if (!row) continue;
    row.symbols = (row.symbols || 0) + 1;
    row.docs = true;
  }
  write('/js/packages.json', catalog);
  const initial = read('initial');
  for (const group of ['all', 'nimony']) initial[group] = initial[group].map(row => records.get(row.id));
  write('/js/initial.json', initial);
  rmSync('public/examples', { recursive: true, force: true });
  page('/examples/index.html', 'Nim examples', 'Search Nim code examples by package, function or import.', `
    <div class="discover-heading">
      <h1>Nim examples</h1>
      <a href="/imports/">Find packages by import →</a>
    </div>
    <p>Explore ${examples.length.toLocaleString('en')} Nim code blocks from package READMEs. Examples may need setup or additional files.</p>
    <form class="discover-fields" id="example-filters" role="search">
      <label>Search code<input type="search" name="q" id="example-search" placeholder="openDatabase" spellcheck="false"></label>
      <label>Package<input type="search" name="package" id="example-package" list="example-packages" placeholder="All packages"></label>
      <datalist id="example-packages"></datalist>
      <label>Function<input type="search" name="function" id="example-function" placeholder="fromJson" spellcheck="false"></label>
      <label>Import<input type="search" name="import" id="example-import" placeholder="std/strutils" spellcheck="false"></label>
      <button type="submit" class="visually-hidden">Search examples</button>
    </form>
    <div class="result-info"><span id="status" role="status">Loading examples…</span><a id="example-clear" href="/examples/" hidden>All examples</a></div>
    <section id="results" aria-label="Examples"></section>
    <button class="more" type="button" id="more" hidden>Show more examples</button>
    <noscript>Enable JavaScript to search examples.</noscript>`,
    { script: '/js/discover.js', style: '/css/discover.css' });
  page('/imports/index.html', 'Find packages by import', 'Map Nim imports to packages, documentation and installation commands.', `
    <div class="discover-heading">
      <h1>Find packages by import</h1>
      <a href="/examples/">Browse examples →</a>
    </div>
    <p>Paste a Nim snippet to find packages and installation commands. Your code stays in this browser.</p>
    <form id="import-form">
      <label for="import-code">Nim code</label>
      <textarea id="import-code" rows="6" spellcheck="false" autocomplete="off" placeholder="import chronos/apps/http/httpclient&#10;import jsony&#10;import std/strutils"></textarea>
      <div class="discover-actions"><button type="submit" disabled>Find packages</button><button type="button" id="import-demo" disabled>Use an example</button></div>
    </form>
    <p id="status" role="status">Loading imports…</p>
    <div id="import-results"></div>
    <section id="install-results" aria-label="Installation commands"></section>
    <noscript>Enable JavaScript to resolve imports.</noscript>`,
    { script: '/js/discover.js', style: '/css/discover.css' });
}
