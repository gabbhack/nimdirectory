// Match the registry IDs and the owner-qualified Nimony IDs in packages.nim.
const packageId = /^(?:nimony~[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,199}~)?[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,199}$/;
const labels = { stable: 'Release', prerelease: 'Pre-release', latestTag: 'Tag', version: 'Dev' };
export const updateFields = [...Object.keys(labels), 'commit', 'updated'];
const record = value => value && typeof value === 'object' && !Array.isArray(value);
const validId = id => typeof id === 'string' && packageId.test(id);

// Both package IDs and user-defined names can be Object prototype keys.
export function readIndex(index) {
  if (!record(index)) throw Error('Invalid package index');
  for (const [id, seen] of Object.entries(index)) {
    if (!validId(id) || !record(seen) || Object.entries(seen).some(([field, value]) =>
      !updateFields.includes(field) || typeof value !== 'string')) throw Error('Invalid package');
  }
  return Object.assign(Object.create(null), index);
}

export function readLibrary(data) {
  if (data?.version !== 1 || !record(data.collections)) throw Error('Invalid library');
  const following = readIndex(data.following);
  const collections = Object.assign(Object.create(null), data.collections);
  const { recent = [] } = data;
  if (!Array.isArray(recent) || recent.length > 20 || !recent.every(validId)) throw Error('Invalid history');
  if (Object.keys(following).length > 10000 || Object.keys(collections).length > 256) throw Error('Library too large');
  for (const [name, ids] of Object.entries(collections)) {
    if (!name || name !== name.trim() || name.length > 64 || !Array.isArray(ids) ||
        !ids.every(id => validId(id) && following[id]) || new Set(ids).size !== ids.length) {
      throw Error('Invalid collection');
    }
  }
  return { version: 1, following, collections, recent };
}

export function mergeLibrary(local, incoming) {
  // An older backup must not overwrite local read positions or browsing history.
  for (const [id, seen] of Object.entries(incoming.following)) local.following[id] ??= seen;
  for (const [name, ids] of Object.entries(incoming.collections)) {
    local.collections[name] = [...new Set([...(local.collections[name] || []), ...ids])];
  }
}

export function changes(seen, current) {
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

export function forget({ following, collections }, id) {
  delete following[id];
  for (const name of Object.keys(collections)) collections[name] = collections[name].filter(item => item !== id);
}

export function visit(recent, id) {
  return [id, ...recent.filter(item => item !== id)].slice(0, 20);
}
