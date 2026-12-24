import { createHash } from 'node:crypto';

// A revision of the ID-to-Pagefind-position mapping, not of the ranking.
// IDs are restricted to ASCII and cannot contain the separator.
export function catalogId(ids: string[]) {
  return createHash('sha256').update(ids.join('\n')).digest('hex');
}
