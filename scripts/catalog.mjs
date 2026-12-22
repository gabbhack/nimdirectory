import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// A revision of the ID-to-Pagefind-position mapping, not of the ranking.
// IDs are restricted to ASCII and cannot contain the separator.
export function catalogId(ids) {
  return createHash('sha256').update(ids.join('\n')).digest('hex');
}

if (import.meta.main) {
  const packages = JSON.parse(readFileSync('public/js/packages.json'));
  const id = catalogId(packages.map(p => p.id).sort());
  const popular = packages.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  const limit = 25; // One extra row tells the UI whether to offer another page.
  writeFileSync('public/js/initial.json', JSON.stringify({
    catalogId: id,
    all: popular.slice(0, limit),
    nimony: popular.filter(p => p.nimony).slice(0, limit),
  }));
}
