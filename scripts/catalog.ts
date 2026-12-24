import { createHash } from 'node:crypto';
import type { Package } from '../src/browser/search/catalog.ts';

// A revision of the ID-to-Pagefind-position mapping, not of the ranking.
// IDs are restricted to ASCII and cannot contain the separator.
export function catalogId(ids: string[]) {
  return createHash('sha256').update(ids.join('\n')).digest('hex');
}

export function initialCatalog(packages: Package[]) {
  const popular = packages.toSorted((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  const limit = 25; // One extra row tells the UI whether to offer another page.
  return {
    catalogId: catalogId(packages.map((p) => p.id)),
    all: popular.slice(0, limit),
    nimony: popular.filter((p) => p.nimony).slice(0, limit),
  };
}
