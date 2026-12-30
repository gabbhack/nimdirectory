import { Schema } from 'effect';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

interface Entry {
  name: string;
  url?: string;
  alias?: string;
  tags?: string[];
}
export interface Registration {
  name: string;
  repo: string;
  owner?: string;
  tags: string[];
}
type Snapshot = [day: string, entries: Entry[], commit?: string];

const count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
const list = <S extends Schema.Top>(row: S) => Schema.mutable(Schema.Array(row));
const registration = Schema.Struct({
  name: Schema.NonEmptyString,
  repo: Schema.String,
  owner: Schema.optional(Schema.String),
  tags: list(Schema.String),
});
const registrySnapshot = Schema.Struct({
  commit: Schema.NonEmptyString,
  skipped: count,
  events: list(
    Schema.Struct({
      commit: Schema.optional(Schema.NonEmptyString),
      day: Schema.String.check(
        Schema.makeFilter(
          (day) =>
            /^\d{4}-\d\d-\d\d$/.test(day) &&
            Number.isFinite(Date.parse(day)) &&
            new Date(day).toISOString().slice(0, 10) === day,
        ),
      ),
      size: count,
      added: list(registration),
      removed: list(registration),
      changed: list(Schema.Struct({ from: registration, to: registration })),
    }),
  ),
});

export function decodeRegistry(value: unknown): ReturnType<typeof registryHistory> {
  const snapshot = Schema.decodeUnknownSync(registrySnapshot)(value);
  let size = 0;
  for (const event of snapshot.events) {
    size += event.added.length - event.removed.length;
    if (event.size !== size) throw Error('Inconsistent registry size at ' + event.day);
  }
  return snapshot;
}

function registry(entries: Entry[]) {
  const packages = new Map<string, Registration>(),
    aliases = new Map<string, string>();
  for (const { name, url, alias, tags } of entries) {
    if (!name || typeof name !== 'string') continue;
    if (alias) {
      aliases.set(name, alias);
      continue;
    }
    const repo = String(url || '')
      .toLowerCase()
      .replace(/^\w+:\/\//, '')
      .replace(/\/$/, '')
      .replace(/\.git$/, '');
    const owner = /^github\.com\/([a-z0-9-]+)\//.exec(repo)?.[1];
    const topics = Array.isArray(tags)
      ? tags.filter((t) => typeof t === 'string').map((t) => t.trim().toLowerCase())
      : [];
    packages.set(name, { name, repo, owner, tags: [...new Set(topics.filter(Boolean))].sort() });
  }
  return { packages, aliases };
}

export function registryEvents(snapshots: Iterable<Snapshot>) {
  let previous = new Map<string, Registration>();
  const events: typeof registrySnapshot.Type.events = [];
  for (const [day, entries, commit] of snapshots) {
    const { packages, aliases } = registry(entries);
    const added = new Map<string, Registration>(),
      removed = [],
      changed = [];
    for (const [name, to] of packages) {
      const from = previous.get(name);
      if (!from) added.set(name, to);
      else if (from.repo !== to.repo || from.tags.join('\0') !== to.tags.join('\0')) changed.push({ from, to });
    }
    const unmatched = [];
    for (const [name, from] of previous) {
      if (packages.has(name)) continue;
      // Resolve explicit aliases before a repository match can claim their targets.
      const alias = aliases.get(name);
      if (!alias) {
        unmatched.push(from);
        continue;
      }
      const to = added.get(alias);
      if (to) {
        changed.push({ from, to });
        added.delete(alias);
      } else removed.push(from);
    }
    for (const from of unmatched) {
      const matches = [...added.values()].filter((p) => from.repo && p.repo === from.repo);
      if (matches.length === 1 && [...previous.values()].filter((p) => p.repo === from.repo).length === 1) {
        const [to] = matches;
        changed.push({ from, to });
        added.delete(to.name);
      } else removed.push(from);
    }
    previous = packages;
    if (added.size || removed.length || changed.length) {
      events.push({ commit, day, size: packages.size, added: [...added.values()], removed, changed });
    }
  }
  return events;
}

export function registryHistory(cwd: string) {
  const git = (args: string[], input?: string) => execFileSync('git', args, { cwd, input, maxBuffer: 128 << 20 });
  const commits = git(['log', '--first-parent', '--reverse', '--format=%H %ct', 'HEAD', '--', 'packages.json'])
    .toString()
    .trim()
    .split('\n')
    .map((line) => line.split(' '));
  let skipped = 0;
  // Read a bounded number of snapshots at a time, without checking out or running repository files.
  function* snapshots(): Generator<Snapshot> {
    for (let i = 0; i < commits.length; i += 24) {
      const batch = commits.slice(i, i + 24);
      const data = git(['cat-file', '--batch'], batch.map(([hash]) => hash + ':packages.json\n').join(''));
      let offset = 0;
      for (const [hash, timestamp] of batch) {
        const start = data.indexOf(10, offset) + 1;
        const size = Number(data.toString('ascii', offset, start).split(' ')[2]);
        if (!Number.isInteger(size)) throw Error('Could not read registry blob at ' + hash);
        offset = start + size + 1;
        let entries;
        try {
          entries = JSON.parse(data.toString('utf8', start, start + size));
          if (!Array.isArray(entries)) throw Error('Expected array');
        } catch (error) {
          if (hash === commits[commits.length - 1][0]) throw error;
          skipped++; // Some early registry commits contained invalid JSON.
          continue;
        }
        yield [new Date(1000 * Number(timestamp)).toISOString().slice(0, 10), entries, hash];
      }
    }
  }
  const events = registryEvents(snapshots());
  return { commit: commits[commits.length - 1][0], skipped, events };
}

if (import.meta.main) {
  const history = decodeRegistry(registryHistory(process.argv[2]));
  mkdirSync('.cache', { recursive: true });
  writeFileSync('.cache/registry-history.json', JSON.stringify(history));
  console.log(`Read ${history.events.length} registry changes (${history.skipped} unreadable snapshots)`);
}
