import type Fuse from '../fuse.js';
import { examples, symbolLinks, symbols, type Package } from './catalog.ts';
import { type ApiSymbol, type SymbolLink, apiQuery, searchSymbols } from '../docs-search.ts';
import type { Example } from '../discover-examples.ts';
import { rankPackages, type parseQuery } from '../discover-search.ts';

export interface Fragment {
  meta: { pid: string };
  excerpt: string;
  sub_results?: { url: string }[];
}
export interface Hit {
  id: string;
  data(): Promise<Fragment>;
}
interface Pagefind {
  destroy(): Promise<void>;
  search(
    text: string | null,
    options?: { sort: { catalog: string }; filters: { catalogId: string } },
  ): Promise<{ results: Hit[]; filters: { catalogId?: Record<string, number> } }>;
}

let hitMapRequest: Promise<Map<string, Package>> | undefined;
let fuse: Fuse<Package>;

async function metadata(q: string, packages: Package[]) {
  if (!fuse) {
    const { default: Fuse } = await import('../fuse.js');
    fuse ??= new Fuse(packages, {
      keys: [
        { name: 'name', weight: 5 },
        { name: 'aliases', weight: 4 },
        { name: 'tags', weight: 3 },
        { name: 'owner', weight: 2 },
        { name: 'author', weight: 2 },
        { name: 'description', weight: 1 },
      ],
      threshold: 0.3,
      ignoreLocation: true,
    });
  }
  return fuse.search(q).map((hit) => hit.item);
}

// The catalogue and Pagefind may come from different deployments. Derive the
// same key as the generator from the actual IDs, independent of JSON order.
async function indexPackages(pagefind: Pagefind, packages: Package[]) {
  const byId = new Map(packages.map((p) => [p.id, p]));
  const ids = [...byId.keys()].sort();
  const bytes = new TextEncoder().encode(ids.join('\n'));
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const catalogId = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  // Fetch only Pagefind IDs in canonical order, not thousands of excerpts.
  const all = await pagefind.search(null, { sort: { catalog: 'asc' }, filters: { catalogId } }).catch(async (error) => {
    // Pagefind keeps a failed initialization in its worker until the instance is destroyed.
    await pagefind.destroy();
    throw error;
  });
  if (
    ids.length !== packages.length ||
    all.results.length !== ids.length ||
    all.filters.catalogId?.[catalogId] !== ids.length
  )
    throw new Error('Search index out of sync');
  return new Map(all.results.map((hit, i) => [hit.id, byId.get(ids[i])!]));
}

async function textSearch(q: string, packages: Package[]) {
  const url = '/pagefind/pagefind.js';
  const pagefind: Pagefind = await import(url);
  hitMapRequest ??= indexPackages(pagefind, packages).catch((error) => {
    hitMapRequest = undefined;
    throw error;
  });
  const byHit = await hitMapRequest;
  const { results } = await pagefind.search(q);
  const hits = new Map<Package, Hit>();
  for (const hit of results) {
    const pkg = byHit.get(hit.id);
    if (!pkg) throw new Error('Unknown package in search index');
    hits.set(pkg, hit);
  }
  return hits;
}

export type View = 'packages' | 'api' | 'examples' | 'readme';
export interface SearchResults {
  packages: Package[];
  readme: Package[];
  textHits: Map<Package, Hit>;
  api?: ApiSymbol[];
  links?: SymbolLink[];
  examples?: Example[];
  warnings: string[];
}

// Notify the current query after each independent provider, including a failure.
export async function search(
  packages: Package[],
  query: ReturnType<typeof parseQuery>,
  view: View,
  current: () => boolean,
  loadCards: () => Promise<void>,
  paint: (result: SearchResults, pending: boolean) => void,
) {
  const { text: q, include, filtered } = query;
  const available = packages.filter(include);
  const allowed = new Map(available.map((p) => [p.id, p]));
  const result: SearchResults = {
    packages: q ? rankPackages(q, available) : available,
    readme: q ? [] : available.filter((p) => p.readme),
    textHits: new Map(),
    warnings: [],
  };
  paint(result, !!q || view === 'api' || view === 'examples');
  let fuzzy: Package[] = [];
  const tasks: Promise<void>[] = [];
  let pending = 0;
  async function request(label: string, run: () => Promise<void>): Promise<void> {
    pending++;
    try {
      await run();
    } catch (error) {
      console.warn(label, error);
      result.warnings.push(label);
    }
    if (!current()) return;
    pending--;
    if (q && view === 'packages') {
      result.packages = rankPackages(
        q,
        available,
        fuzzy,
        (result.api ?? result.links)?.map((s) => allowed.get(s.id)),
        result.readme,
      );
    }
    paint(result, pending > 0);
  }
  function requestApi() {
    return request('API search unavailable', async () => {
      if (view === 'packages' && !apiQuery(q)) {
        const index = await symbolLinks();
        if (current()) result.links = searchSymbols(index, q);
        return;
      }
      const [index] = await Promise.all([symbols(), view === 'api' && loadCards()]);
      if (current())
        result.api = searchSymbols(index, q, packages).filter(
          (s) => allowed.has(s.id) || (!filtered && s.id === 'std'),
        );
    });
  }
  if (view === 'examples') {
    tasks.push(
      request('Example search unavailable', async () => {
        const [index, { searchExamples }] = await Promise.all([
          examples(),
          import('../discover-examples.ts'),
          loadCards(),
        ]);
        if (current()) result.examples = searchExamples(index, { q }).filter((row) => allowed.has(row.package));
      }),
    );
  } else if (view === 'api') tasks.push(requestApi());
  else if (q) {
    if (view === 'packages') {
      tasks.push(
        request('Fuzzy search unavailable', async () => {
          fuzzy = (await metadata(q, packages)).filter(include);
        }),
      );
      tasks.push(requestApi());
    }
    tasks.push(
      request('README search unavailable', async () => {
        const hits = await textSearch(q, packages);
        result.textHits = new Map([...hits].filter(([p]) => p.readme && allowed.has(p.id)));
        result.readme = [...result.textHits.keys()];
      }),
    );
  }
  await Promise.all(tasks);
}
