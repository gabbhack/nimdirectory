import { validId } from './package-id.ts';

type Snapshot = Record<string, string>;
export type Index = Record<string, Snapshot>;
export interface Library {
  version: 1;
  following: Index;
  collections: Record<string, string[]>;
  recent: string[];
}

const labels = { stable: 'Release', prerelease: 'Pre-release', latestTag: 'Tag', version: 'Dev' };
export const updateFields = [...Object.keys(labels), 'commit', 'updated'];
const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

// Both package IDs and user-defined names can be Object prototype keys.
export function readIndex(index: unknown): Index {
  if (!record(index)) throw Error('Invalid package index');
  for (const [id, seen] of Object.entries(index)) {
    if (
      !validId(id) ||
      !record(seen) ||
      Object.entries(seen).some(([field, value]) => !updateFields.includes(field) || typeof value !== 'string')
    )
      throw Error('Invalid package');
  }
  return Object.assign(Object.create(null), index);
}

export function readLibrary(data: unknown): Library {
  if (!record(data) || data.version !== 1 || !record(data.collections)) throw Error('Invalid library');
  const following = readIndex(data.following);
  const collections: Record<string, string[]> = Object.create(null);
  const { recent = [] } = data;
  if (!Array.isArray(recent) || recent.length > 20 || !recent.every(validId)) throw Error('Invalid history');
  if (Object.keys(following).length > 10000 || Object.keys(data.collections).length > 256)
    throw Error('Library too large');
  for (const [name, ids] of Object.entries(data.collections)) {
    if (
      !name ||
      name !== name.trim() ||
      name.length > 64 ||
      !Array.isArray(ids) ||
      !ids.every((id) => validId(id) && following[id]) ||
      new Set(ids).size !== ids.length
    ) {
      throw Error('Invalid collection');
    }
    collections[name] = ids;
  }
  return { version: 1, following, collections, recent };
}

export function mergeLibrary(local: Library, incoming: Library) {
  // An older backup must not overwrite local read positions or browsing history.
  for (const [id, seen] of Object.entries(incoming.following)) local.following[id] ??= seen;
  for (const [name, ids] of Object.entries(incoming.collections)) {
    local.collections[name] = [...new Set([...(local.collections[name] || []), ...ids])];
  }
}

export function changes(seen: Snapshot, current?: Snapshot) {
  if (!current) return [];
  const result = [];
  for (const [field, label] of Object.entries(labels)) {
    const next = current[field];
    if (!next || next === seen[field]) continue;
    if (field === 'latestTag' && (next === current.stable || next === current.prerelease)) continue;
    result.push(label + ' ' + (seen[field] ? seen[field] + ' → ' : '') + next);
  }
  if (current.commit && seen.commit ? current.commit !== seen.commit : seen.updated && current.updated > seen.updated) {
    result.push('New commits');
  } else if ((current.commit || current.updated) && !seen.commit && !seen.updated) {
    result.push('Commit data available');
  }
  return result;
}

export function forget({ following, collections }: Library, id: string) {
  delete following[id];
  for (const name of Object.keys(collections)) collections[name] = collections[name].filter((item) => item !== id);
}

export function visit(recent: string[], id: string) {
  return [id, ...recent.filter((item) => item !== id)].slice(0, 20);
}
