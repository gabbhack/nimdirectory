import assert from 'node:assert/strict';
import { isLegacy, isSnapshot } from './history-schema.ts';
import { readFileSync } from 'node:fs';
import { type Package, type Release, uncertainManifest } from './packages.ts';
import type { summarize } from './maintenance.ts';
import type { StarArchive } from './star-events.ts';

export type Point = [date: string, stars: number, downloads: number | null, forks?: number | null];
type RepositoryRow = [date: string, issues: number | null, pulls: number | null];
type PackageRow = [date: string, dependents: number, active: number, owners: number | null, method: number];
type GraphRow = [date: string, dependencies: string[], method: number];
type Counts = Record<string, number>;
type DatedRow = [string, ...unknown[]];

export interface RepositoryHistory {
  day: string;
  points: Point[];
  monthly?: Point[];
  files?: Counts | null;
  baseline?: Counts | null;
  weekly?: RepositoryRow[];
  releases?: Release[];
  details?: {
    asOf: string;
    maintenance: ReturnType<typeof summarize>['maintenance'];
    development?: ReturnType<typeof summarize>['development'];
  };
  development?: [date: string, commits: number, contributors: number | null][];
}

export interface Stats {
  schema?: number;
  method?: number;
  history: Record<string, RepositoryHistory>;
  observed: number;
  archive?: StarArchive;
  packages?: Record<string, { nimonySince?: string; weekly?: PackageRow[]; graph?: GraphRow[] }>;
  hiddenDependencies?: Record<string, string[]>;
  registry?: [date: string, registered: number, nimony: number][];
  compilers?: [date: string, versions: Counts][];
  categories?: [date: string, tags: Counts][];
  coverage?: {
    day: string;
    packages: number;
    repositories: number;
    manifests: number;
    readmes: number;
    nimRequirements: number;
    dependencies: number;
    resolved: number;
    maintenance: number;
  };
}

// Keep the first published snapshot of each UTC period. Rebuilding the same
// day replaces that sample, including when a partial run is repaired.
const week = (day: string) => Math.floor((Date.parse(day) / 86400000 + 3) / 7);
const month = (day: string) => day.slice(0, 7);
const method = 4; // Literal requirements can span block comments.

function record<T extends DatedRow>(rows: T[] = [], row: T, period?: (day: string) => string | number) {
  const previous = rows.at(-1)?.[0];
  if (previous === row[0]) return [...rows.slice(0, -1), row];
  if (previous && period && period(previous) === period(row[0])) return rows;
  return [...rows, row];
}

export function weekly<T extends DatedRow>(rows: T[] | undefined, row: T) {
  return record(rows, row, week);
}

// Monthly gauges are closing observed values. Downloads are a sum only when
// every daily increment exists, never the sum of a partial month.
export function retain(snapshot: Partial<RepositoryHistory>, day: string) {
  const cutoff = Number(day.slice(0, 4)) - 2 + day.slice(4, 7);
  const monthly = [...(snapshot.monthly || [])];
  const points = (snapshot.points || []).filter(([date]) => date <= day);
  let split = 0;
  while (split < points.length && month(points[split][0]) < cutoff) split++;
  for (const [key, rows] of Map.groupBy(points.slice(0, split), ([date]) => month(date))) {
    const [date, stars, , forks] = rows[rows.length - 1];
    const length = new Date(Date.UTC(+key.slice(0, 4), +key.slice(5), 0)).getUTCDate();
    const downloads =
      rows.length === length && rows.every((row) => row[2] != null)
        ? rows.reduce((n, row) => n + (row[2] ?? 0), 0)
        : null;
    monthly.push([date, stars, downloads, forks ?? null]);
  }
  return { points: points.slice(split), monthly };
}

export function consumers(pkg: Package, byId: ReadonlyMap<string, Package>, cutoff: string, day: string) {
  const repos = new Set(),
    external = new Set(),
    owners = new Set();
  let unknown = 0;
  for (const link of pkg.dependents) {
    const consumer = byId.get(link.id);
    const id = consumer?.activity?.repoId;
    if (!id) {
      unknown++;
      continue;
    }
    if (
      id === pkg.activity.repoId ||
      consumer.archived ||
      !consumer.updated ||
      consumer.updated < cutoff ||
      consumer.updated > day
    )
      continue;
    repos.add(id);
    const owner = consumer.owner?.trim().toLowerCase();
    if (owner && pkg.owner && owner !== pkg.owner.toLowerCase()) {
      external.add(id);
      owners.add(owner);
    }
  }
  const known = pkg.owner && pkg.activity.repoId;
  return { active: repos.size, unknown, external: known ? external.size : null, owners: known ? owners.size : null };
}

interface HistoryContext {
  packages: Package[];
  unlistedFailures?: string[];
  byId: Map<string, Package>;
  stats: Stats;
  day: string;
}

function dependencyIds(pkg: Package) {
  return new Set(pkg.dependencies.filter((d) => d.kind !== 'compiler' && d.id).map((d) => d.id));
}

export function updatePackageHistory<T extends HistoryContext>(context: T) {
  const { byId, day } = context;
  const cutoff = new Date(Date.parse(day) - 364 * 86400000).toISOString().slice(0, 10);
  const packageHistory: NonNullable<Stats['packages']> = Object.assign(Object.create(null), context.stats.packages);
  const stats: Stats = {
    ...context.stats,
    schema: 2,
    method,
    history: { ...context.stats.history },
    packages: packageHistory,
  };
  const compilers: Counts = Object.create(null),
    categories: Counts = Object.create(null);
  const coverage = {
    day,
    packages: context.packages.length,
    repositories: stats.observed,
    manifests: 0,
    readmes: 0,
    nimRequirements: 0,
    dependencies: 0,
    resolved: 0,
    maintenance: 0,
  };
  const previous: Record<string, string[]> = Object.assign(Object.create(null), context.stats.hiddenDependencies);
  const hidden: Record<string, string[]> = Object.create(null);
  const uncertain = new Set<string>();
  function absentIds(ids: string[]) {
    return Map.groupBy(
      ids.filter((id) => !byId.has(id)),
      (id) => id.toLowerCase(),
    );
  }
  // Either end of an edge can change ID. Match GitHub names without case and aliases exactly.
  function formerIds(id: string, absent: Map<string, string[]>) {
    const candidates = (name: string) => absent.get(name.toLowerCase()) ?? [];
    const pkg = byId.get(id);
    const former = pkg?.aliases.filter((alias) => candidates(alias).includes(alias)) ?? [];
    const repo = /^https:\/\/github\.com\/([^/]+)\/([^/]+)$/.exec(pkg?.url ?? '');
    if (id.startsWith('nimony~')) former.push(...candidates(id), ...candidates(id.split('~')[2]));
    else if (repo && !pkg?.subdir) former.push(...candidates(`nimony~${repo[1]}~${repo[2]}`));
    return former;
  }
  let absentConsumers: Map<string, string[]> | undefined;
  // A cached requirement may resolve for the first time after its library is registered.
  function deferChanges(consumer: string, pending = new Set<string>()) {
    for (const id of previous[consumer] ?? []) pending.add(id);
    absentConsumers ??= absentIds([...Object.keys(packageHistory), ...Object.keys(previous)]);
    for (const id of formerIds(consumer, absentConsumers)) {
      for (const target of previous[id] ?? []) pending.add(target);
      for (const target of packageHistory[id]?.graph?.at(-1)?.[1] ?? []) pending.add(target);
    }
    for (const id of packageHistory[consumer]?.graph?.at(-1)?.[1] ?? []) {
      uncertain.add(id);
      pending.delete(id);
    }
    for (const id of pending) uncertain.add(id);
    if (pending.size) hidden[consumer] = [...pending].sort();
  }
  for (const id of context.unlistedFailures ?? []) deferChanges(id);
  for (const pkg of context.packages) {
    if (uncertainManifest(pkg)) {
      // Even a matching cache can predate a confirmed deletion, which has no graph row.
      const cached = dependencyIds(pkg);
      for (const id of pkg.uncertainDependencies ?? []) cached.add(id);
      deferChanges(pkg.id, cached);
    } else {
      for (const id of pkg.uncertainDependencies ?? []) uncertain.add(id);
    }
  }
  const absentTargets = absentIds([...uncertain]);
  let nimony = 0,
    registered = 0;
  const packages = context.packages.map((pkg) => {
    if (pkg.nimony) nimony++;
    if (!pkg.unlisted) registered++;
    if (pkg.markdown) coverage.readmes++;
    if (pkg.nimRequirement) coverage.nimRequirements++;
    const version = pkg.nimMin || 'unknown';
    compilers[version] = (compilers[version] || 0) + 1;
    for (const tag of pkg.tags) categories[tag] = (categories[tag] || 0) + 1;
    const repo = stats.history[pkg.activity.repoId];
    if (repo?.details) {
      const { development, asOf } = repo.details;
      coverage.maintenance++;
      if (development && asOf <= day && asOf >= (repo.development?.at(-1)?.[0] || '')) {
        stats.history[pkg.activity.repoId] = {
          ...repo,
          development: weekly(repo.development, [asOf, development.commits365, development.contributors]),
        };
      }
    }
    const saved = { ...packageHistory[pkg.id] };
    packageHistory[pkg.id] = saved;
    if (pkg.nimony) saved.nimonySince ??= day;
    const adoption = consumers(pkg, byId, cutoff, day);
    const deferred = uncertain.has(pkg.id) || (absentTargets.size > 0 && formerIds(pkg.id, absentTargets).length > 0);
    if (!saved.weekly?.length || !deferred) {
      const sameMethod = saved.weekly?.at(-1)?.[4] === method;
      saved.weekly = record(
        saved.weekly,
        [day, pkg.dependents.length, adoption.active, adoption.owners, method],
        sameMethod ? week : undefined,
      );
    }
    if (pkg.hasManifest && pkg.cachedManifestAt === undefined) {
      coverage.manifests++;
      coverage.dependencies += pkg.declaredDirect;
      coverage.resolved += pkg.resolvedDirect;
      const resolved = dependencyIds(pkg);
      if (pkg.uncertainDependencies) {
        // A new consumer can name a library before its first successful resolution.
        const missing = [...new Set(pkg.uncertainDependencies)].filter((id) => !resolved.has(id));
        if (missing.length) hidden[pkg.id] = missing.sort();
      }
      const ids = [...resolved].sort();
      const last = saved.graph?.at(-1);
      if (
        !last ||
        last[0] === day ||
        month(last[0]) !== month(day) ||
        last[2] !== method ||
        ids.join() !== last[1].join()
      ) {
        saved.graph = record(saved.graph, [day, ids, method]);
      }
    }
    return {
      ...pkg,
      activity: { ...pkg.activity, ...repo?.details },
      activeDependents: adoption.active,
      externalDependents: adoption.external,
      externalOwners: adoption.owners,
    };
  });
  if (Object.keys(hidden).length) stats.hiddenDependencies = hidden;
  else delete stats.hiddenDependencies;
  stats.registry = record(stats.registry, [day, registered, nimony]);
  stats.compilers = record(stats.compilers, [day, compilers], month);
  stats.categories = record(stats.categories, [day, categories], week);
  stats.coverage = coverage;
  return { ...context, packages, byId: new Map(packages.map((p) => [p.id, p])), stats };
}

function validateSnapshot(stats: Stats, day: string) {
  const valid = new Set<string>();
  function date(d: string) {
    if (valid.has(d)) return;
    assert(
      /^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d,
      'Invalid observation date: ' + d,
    );
    assert(d <= day, 'Future observation: ' + d);
    valid.add(d);
  }
  function series(rows: DatedRow[] = []) {
    let last = '';
    for (const [d] of rows) {
      date(d);
      assert(d > last, 'Duplicate or unordered observation: ' + d);
      last = d;
    }
  }

  const repositories = Object.values(stats.history);
  assert(repositories.length >= (stats.observed ?? 0), 'Incomplete repository history');
  if (stats.coverage) date(stats.coverage.day);
  if (stats.schema === 2) {
    assert(
      stats.method &&
        stats.method <= method &&
        stats.coverage &&
        stats.observed === stats.coverage.repositories &&
        stats.packages &&
        Object.keys(stats.packages).length >= stats.coverage.packages &&
        stats.registry?.at(-1)?.[0] === stats.coverage.day &&
        stats.compilers?.length &&
        stats.categories?.length,
      'Incomplete schema 2 history',
    );
    assert(
      Object.values(stats.packages).filter((p) => p.graph?.length).length >= stats.coverage.manifests,
      'Missing package graph history',
    );
  }
  for (const repo of repositories) {
    series(repo.points);
    series(repo.monthly);
    series(repo.weekly);
    series(repo.development);
    if (repo.day) date(repo.day);
    if (stats.schema === 2) {
      assert(
        repo.day && (repo.points.at(-1) ?? repo.monthly?.at(-1))?.[0] === repo.day,
        'Missing latest repository observation',
      );
    }
    if (repo.details) {
      date(repo.details.asOf);
      series(repo.details.development?.days);
    }
    const tags = new Set<string>();
    for (const release of repo.releases ?? []) {
      assert(!tags.has(release.tag), 'Duplicate release tag');
      date(release.date);
      tags.add(release.tag);
    }
  }
  for (const pkg of Object.values(stats.packages ?? {})) {
    if (stats.schema === 2) assert(pkg.weekly?.length, 'Missing package observations');
    if (pkg.nimonySince) date(pkg.nimonySince);
    series(pkg.weekly);
    series(pkg.graph);
  }
  series(stats.registry);
  series(stats.compilers);
  series(stats.categories);
  if (stats.archive) {
    const year = Number(day.slice(0, 4));
    assert(stats.archive.through < year, 'Invalid archive year');
    for (const years of Object.values(stats.archive.years)) {
      assert(
        Object.keys(years).every((key) => Number(key) < year),
        'Invalid star archive',
      );
    }
  }
}

export function decodeStats(value: unknown, day: string): Stats {
  assert(isSnapshot(value), 'Invalid statistics snapshot');
  validateSnapshot(value, day);
  assert.equal(value.coverage.day, day, 'Stale package observations');
  return value;
}

export function readHistory(file?: string): Stats | undefined {
  const deployment = process.env.NIMDIR_DEPLOY === '1';
  const output = file === 'dist/stats.json';
  file ??= process.env.NIMDIR_HISTORY;
  if (deployment && !output) {
    assert(
      file === '.build/restored-stats.json' && !process.env.NIMDIR_SOURCE,
      'Publication requires restored deployment history',
    );
  }
  if (!file) return;
  const saved: Stats & { initialize?: string; synthetic?: boolean } = JSON.parse(readFileSync(file, 'utf8'));
  if (saved && Object.keys(saved).length === 1 && (saved.initialize === 'bootstrap' || saved.initialize === 'reset')) {
    if (deployment && saved.initialize === 'reset')
      assert.equal(process.env.NIMDIR_RESET_HISTORY, '1', 'Unrequested history reset');
    return;
  }
  if (deployment) {
    assert(
      !saved?.synthetic &&
        isSnapshot(saved) &&
        saved.observed > 0 &&
        Object.values(saved.history).every(
          (repo) => repo.releases && repo.weekly?.length && repo.files !== undefined,
        ) &&
        Object.values(saved.history).filter((repo) => repo.day === saved.coverage?.day).length >= saved.observed,
      'Invalid deployment history',
    );
  } else assert(isSnapshot(saved) || isLegacy(saved), 'Invalid history snapshot');
  validateSnapshot(saved, saved.coverage?.day ?? '9999-12-31');
  assert(Object.keys(saved.history).length > 0, 'Empty repository history');
  return saved;
}

// Only the current UTC day's observations may be replaced. The expected
// historical prefix includes the same closing monthly gauges as the collector.
export function validateHistory(previous: Stats | undefined, next: Stats, day: string) {
  assert(!previous?.coverage?.day || previous.coverage.day <= day, 'History is newer than the build date');
  assert(isSnapshot(next) || isLegacy(next), 'Invalid next history');
  validateSnapshot(next, day);
  if (next.coverage) assert.equal(next.coverage.day, day, 'Stale package observations');
  if (!previous) return;
  assert(isSnapshot(previous) || isLegacy(previous), 'Invalid previous history');
  validateSnapshot(previous, day);
  assert((next.schema ?? 1) >= (previous.schema ?? 1), 'History schema regressed');
  assert((next.method ?? 1) >= (previous.method ?? 1), 'History method regressed');
  function preserved(key: string, before: DatedRow[] = [], after: DatedRow[] = []) {
    assert(Array.isArray(before) && Array.isArray(after), 'Invalid history rows: ' + key);
    const current = before.at(-1)?.[0] === day;
    if (current) assert.equal(after.at(-1)?.[0], day, 'Missing current observation: ' + key);
    const count = before.length - Number(current);
    assert.deepEqual(after.slice(0, count), before.slice(0, count), 'Lost observations: ' + key);
  }
  for (const [id, old] of Object.entries(previous.history)) {
    const repo = next.history[id];
    assert(repo, 'Missing repository history: ' + id);
    if (old.day) assert(repo.day >= old.day, 'Repository date regressed: ' + id);
    if (old.details)
      assert(repo.details && repo.details.asOf >= old.details.asOf, 'Maintenance observations regressed: ' + id);
    const { points, monthly } = retain(old, day);
    preserved(id + '.points', points, repo.points);
    preserved(id + '.monthly', monthly, repo.monthly);
    preserved(id + '.weekly', old.weekly, repo.weekly);
    preserved(id + '.development', old.development, repo.development);
    const tags = new Map(repo.releases?.map((r) => [r.tag, r]));
    for (const release of old.releases || []) {
      const current = tags.get(release.tag);
      assert(current && (!release.date || current.date), 'Lost release: ' + id + '/' + release.tag);
    }
  }
  for (const [id, old] of Object.entries(previous.packages || {})) {
    const pkg: NonNullable<Stats['packages']>[string] | undefined = next.packages?.[id];
    assert(pkg, 'Missing package history: ' + id);
    if (old.nimonySince) assert.equal(pkg.nimonySince, old.nimonySince, 'Lost Nimony date: ' + id);
    preserved(id + '.weekly', old.weekly, pkg.weekly);
    preserved(id + '.graph', old.graph, pkg.graph);
  }
  for (const key of ['registry', 'compilers', 'categories'] as const) preserved(key, previous[key], next[key]);
  if (previous.archive) {
    assert(next.archive && next.archive.through >= previous.archive.through, 'Star archive moved backwards');
    for (const [id, years] of Object.entries(previous.archive.years)) {
      const saved: Counts = next.archive.years[id];
      assert(saved, 'Missing repository star archive: ' + id);
      for (const [year, value] of Object.entries(years))
        assert.equal(saved[year], value, 'Lost stars: ' + id + '/' + year);
    }
  }
}
