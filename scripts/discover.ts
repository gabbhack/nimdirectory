import { createHash } from 'node:crypto';
import type { Example } from '../src/browser/discover-examples.ts';
import type { DocumentedPackage } from './docs.ts';
import type { Package } from './packages.ts';
import type { ApiSymbol } from './docs-data.ts';
import { catalogId } from './catalog.ts';
import { searchRecord } from './packages.ts';
import { marked } from 'marked';
import { importsIn, moduleIndex, resolveImport } from '../src/browser/discover-imports.ts';
import { page, write } from './site.ts';

type ReadmeExample = Example & { url: string };
export type DiscoveryPackage = DocumentedPackage & { examples: ReadmeExample[]; examplesUrl: string };

export function extractExamples(p: Pick<Package, 'id' | 'markdown'>) {
  const examples: ReadmeExample[] = [],
    copies = new Map<string, number>();
  try {
    void marked.walkTokens(marked.lexer(p.markdown || ''), (token): undefined => {
      if (token.type !== 'code' || !/^nim(?:\s|$)/i.test(token.lang || '') || !token.text.trim()) return;
      const code = token.text;
      // Preserve links across README edits that move a code block.
      const hash = createHash('sha256').update(code).digest('hex').slice(0, 16);
      const n = (copies.get(hash) || 0) + 1;
      copies.set(hash, n);
      const id = p.id + '-' + hash + (n === 1 ? '' : '-' + n);
      examples.push({ id, package: p.id, code, imports: importsIn(code), url: '/examples/?example=' + id });
    });
  } catch (error) {
    console.warn('Cannot index examples for', p.id, error instanceof Error ? error.message : error);
  }
  return { examples, examplesUrl: examples.length ? '/examples/?package=' + p.id : '' };
}

const hosts: Record<string, string> = { 'github.com': 'github', 'gitlab.com': 'gitlab', 'codeberg.org': 'codeberg' };

export function searchFields(p: DiscoveryPackage, byId: ReadonlyMap<string, Package>) {
  const depends = new Set<string>();
  for (const dep of p.dependencies) {
    if (dep.kind === 'compiler') continue;
    const target = byId.get(dep.id);
    for (const key of [dep.name, target?.name, ...(target?.aliases || [])]) if (key) depends.add(key);
  }
  const host = p.url && new URL(p.url).hostname.replace(/^www\./, '');
  return {
    host: hosts[host],
    kind: p.kind || undefined,
    platforms: p.platforms.length ? p.platforms : undefined,
    nimRequirement: p.nimRequirement || undefined,
    docs: !!(p.docs || (p.docUrl && p.docStatus !== 'failed')) || undefined,
    readme: !!p.markdown || undefined,
    examples: p.examples.length || undefined,
    releases: !!(p.release || p.activity?.count > 0 || p.activity?.releases?.length) || undefined,
    depends: depends.size ? [...depends] : undefined,
    dependencies: p.hasManifest ? p.declaredDirect : undefined,
    declaredDirect: p.hasManifest ? p.declaredDirect : undefined,
    resolvedDirect: p.hasManifest ? p.resolvedDirect : undefined,
    unresolvedDirect: p.hasManifest ? p.unresolvedDirect : undefined,
    dependents: p.dependents.length,
    symbols: p.symbols.length || undefined,
  };
}

export function buildDiscovery({ packages: source, symbols }: { packages: DocumentedPackage[]; symbols: ApiSymbol[] }) {
  const packages = source.map((p) => ({ ...p, ...extractExamples(p) }));
  const byId = new Map(packages.map((p) => [p.id, p]));
  const index = moduleIndex(packages, symbols);
  const examples = [];
  for (const p of packages) {
    for (const { id, code, imports } of p.examples) {
      const dependencies = new Set([p.id]);
      for (const path of imports) {
        const rows = resolveImport(path, index);
        if (rows.length === 1 && !rows[0].hint && byId.has(rows[0].id)) dependencies.add(rows[0].id);
      }
      examples.push({
        id,
        package: p.id,
        code,
        imports,
        dependencies: [...dependencies],
        source: p.readmeUrl || undefined,
      });
    }
  }
  write('/js/examples.json', examples);
  write('/js/imports.json', {
    modules: [...index],
    packages: packages.map((p) => ({
      id: p.id,
      name: p.name,
      owner: p.owner,
      unlisted: p.unlisted || undefined,
      docs: p.docUrl || p.docs || undefined,
      missingRepo: p.missingRepo || undefined,
      pnakRequirements: p.pnakRequirements.length ? p.pnakRequirements : undefined,
    })),
  });
  const catalog = packages.map((p) => ({ ...searchRecord(p), ...searchFields(p, byId) }));
  const id = catalogId(catalog.map((p) => p.id));
  const popular = catalog.toSorted((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  const limit = 25; // One extra row tells the UI whether to offer another page.
  write('/js/packages.json', catalog);
  write('/js/initial.json', {
    catalogId: id,
    all: popular.slice(0, limit),
    nimony: popular.filter((p) => p.nimony).slice(0, limit),
  });
  page(
    '/examples/index.html',
    'Nim examples',
    'Search Nim code examples by package, function or import.',
    `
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
    { script: '/js/discover.js', style: '/css/discover.css' },
  );
  page(
    '/imports/index.html',
    'Find packages by import',
    'Map Nim imports to packages, documentation and installation commands.',
    `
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
    { script: '/js/discover.js', style: '/css/discover.css' },
  );
  return { packages, catalogId: id };
}
