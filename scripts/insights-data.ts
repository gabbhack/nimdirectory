import { createHash } from 'node:crypto';
import type { FeaturedPackage } from './compare.ts';
import type { Stats } from './history.ts';
import type { Package, Release } from './packages.ts';
import type { Registration, registryHistory } from './insights-registry.ts';

export type AnalyticsPackage = FeaturedPackage & {
  registered: string | null;
  adoption: { active: number; external: number | null; owners: number | null; transitive: number };
};
interface RegistryChange {
  day: string;
  from: string;
  to: string;
  added: string[];
  removed: string[];
}
export type Registry = ReturnType<typeof indexRegistry>;
export type ReleaseEvent = Release & { pkg: AnalyticsPackage; kind?: string };

const ms = 86_400_000;
export const shift = (day: string, offset: number) =>
  new Date(Date.parse(day) + offset * ms).toISOString().slice(0, 10);
export const days = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / ms;
export const inside = (date: string, start: string, end: string) => date >= start && date <= end;
export const active = (p: Package, start: string, end: string) =>
  !p.archived && p.activity.repoId && inside(p.updated, start, end);
export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const unique = (values: string[]) => [...new Set(values)];
export const normal = (value: string) => value.trim().toLowerCase();
export const topics = (p: Package) => unique(p.tags.map(normal).filter(Boolean));
export const repositories = <T extends Package>(packages: T[]) => [
  ...new Map(packages.filter((p) => p.activity.repoId).map((p) => [p.activity.repoId, p])).values(),
];

export function ownerKey(p: Pick<Package, 'owner' | 'url'>) {
  if (!p.owner || !p.url) return '';
  const host = new URL(p.url).hostname.toLowerCase();
  return (host === 'github.com' ? '' : host + '/') + normal(p.owner);
}

export function slug(value: string) {
  const name = normal(value);
  if (name !== 'index' && /^[a-z0-9][a-z0-9._-]{0,80}$/.test(name)) return name;
  return 'x~' + createHash('sha256').update(name).digest('hex').slice(0, 20);
}

export function median(values: number[]) {
  if (!values.length) return null;
  const sorted = values.toSorted((a, b) => a - b);
  return (sorted[Math.floor((values.length - 1) / 2)] + sorted[Math.floor(values.length / 2)]) / 2;
}

export function indexRegistry(
  { events = [], commit, skipped }: Partial<ReturnType<typeof registryHistory>> = {},
  day: string,
) {
  const records = events.filter((e) => e.day <= day);
  const names = new Map<string, { date: string; registration: Registration; history: RegistryChange[] }>();
  const owners = new Map<string, string>(),
    changes: RegistryChange[] = [];
  for (const event of records) {
    for (const p of event.removed) names.delete(p.name);
    for (const p of event.added) {
      names.set(p.name, { date: event.day, registration: p, history: [] });
      if (p.owner && !owners.has(p.owner)) owners.set(p.owner, event.day);
    }
    for (const { from, to } of event.changed) {
      if (to.owner && !owners.has(to.owner)) owners.set(to.owner, event.day);
      const entry = names.get(from.name);
      if (!entry) throw Error('Unknown registration: ' + from.name);
      names.delete(from.name);
      const change = {
        day: event.day,
        from: from.name,
        to: to.name,
        added: to.tags.filter((t) => !from.tags.includes(t)),
        removed: from.tags.filter((t) => !to.tags.includes(t)),
      };
      if (change.from !== change.to || change.added.length || change.removed.length) {
        changes.push(change);
        entry.history.push(change);
      }
      names.set(to.name, entry);
    }
  }
  const monthly = [];
  if (records.length) {
    // Replay renames in commit order above, then count registrations by UTC date.
    records.sort((a, b) => a.day.localeCompare(b.day));
    let i = 0,
      size = 0;
    for (
      let month = records[0].day.slice(0, 7);
      month <= day.slice(0, 7);
      month = shift(month + '-01', 32).slice(0, 7)
    ) {
      let added = 0,
        removed = 0;
      while (records[i]?.day.slice(0, 7) === month) {
        const event = records[i];
        added += event.added.length;
        removed += event.removed.length;
        size += event.added.length - event.removed.length;
        if (event.size !== size) records[i] = { ...event, size };
        i++;
      }
      monthly.push({ month, size: size < 0 ? null : size, added, removed, net: added - removed });
    }
  }
  return {
    records,
    names,
    owners,
    changes,
    summary: { commit, skipped, since: records[0]?.day, through: records.at(-1)?.day, monthly },
  };
}

export function growth(registry: Registry, start: string, end: string) {
  if (!registry.records.length || registry.summary.since > end) return {};
  const records = registry.records.filter((e) => inside(e.day, start, end));
  const size = registry.records.findLast((e) => e.day <= end)?.size;
  const added = records.flatMap((e) => e.added),
    removed = records.flatMap((e) => e.removed);
  const owners = [...registry.owners].filter(([, date]) => inside(date, start, end)).map(([owner]) => owner);
  const changes = registry.changes.filter((e) => inside(e.day, start, end));
  const tags = new Map<string, number>();
  function count(topics: string[], n: number) {
    for (const tag of topics) tags.set(tag, (tags.get(tag) || 0) + n);
  }
  for (const p of added) count(p.tags, 1);
  for (const p of removed) count(p.tags, -1);
  for (const change of changes) {
    count(change.added, 1);
    count(change.removed, -1);
  }
  return {
    size: size != null && size < 0 ? null : size,
    added,
    removed,
    owners,
    changes,
    tags,
    net: added.length - removed.length,
  };
}

// Classify only an increase between two consecutive, numeric stable tags.
function increment(previous: string, tag: string) {
  const version = (value: string) => /^v?(\d+)\.(\d+)\.(\d+)$/i.exec(value)?.slice(1).map(Number);
  const a = version(previous),
    b = version(tag);
  if (!a || !b) return;
  const i = a.findIndex((n, i) => n !== b[i]);
  if (a[i] < b[i]) return ['major', 'minor', 'patch'][i];
}

export function releaseEvents(repos: AnalyticsPackage[], day: string) {
  const events: ReleaseEvent[] = [];
  for (const pkg of repos) {
    // The catalogue has merged tags in reverse publication order, including same-day releases.
    let previous: string | undefined;
    for (const r of pkg.activity.releases.toReversed()) {
      if (r.date > day || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !Number.isFinite(Date.parse(r.date))) continue;
      const kind = !r.prerelease && previous ? increment(previous, r.tag) : undefined;
      events.push({ ...r, pkg, kind });
      if (!r.prerelease) previous = r.tag;
    }
  }
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export function releaseStats(events: ReleaseEvent[]) {
  const perRepo = Map.groupBy(events, (r) => r.pkg.activity.repoId);
  const intervals = [];
  let top,
    peak = 0;
  for (const rows of perRepo.values()) {
    if (rows.length > peak) {
      top = rows[0].pkg;
      peak = rows.length;
    }
    for (let i = 1; i < rows.length; i++) intervals.push(days(rows[i - 1].date, rows[i].date));
  }
  const stable = events.filter((r) => !r.prerelease).length;
  const count = (kind: string) => events.filter((r) => r.kind === kind).length;
  return {
    releases: events.length,
    publishers: perRepo.size,
    stable,
    prerelease: events.length - stable,
    median: median([...perRepo.values()].map((rows) => rows.length)),
    top: top?.id,
    peak,
    medianDays: median(intervals),
    meanDays: intervals.length ? sum(intervals) / intervals.length : null,
    major: count('major'),
    minor: count('minor'),
    patch: count('patch'),
  };
}

export function impact(pkg: Package, byId: ReadonlyMap<string, Package>) {
  const ids = new Set([pkg.id]);
  for (const id of ids) {
    for (const edge of byId.get(id)?.dependents ?? []) if (byId.has(edge.id)) ids.add(edge.id);
  }
  ids.delete(pkg.id);
  return ids;
}

export function dependencyChanges(stats: Pick<Stats, 'packages'>) {
  const changes = new Map<string, { date: string; id: string; added: boolean }[]>();
  for (const [id, { graph = [] }] of Object.entries(stats.packages || {})) {
    for (let i = 1; i < graph.length; i++) {
      const [date, deps, method] = graph[i];
      const [, before, oldMethod] = graph[i - 1];
      if (method !== oldMethod) continue;
      for (const dep of new Set([...before, ...deps])) {
        if (before.includes(dep) === deps.includes(dep)) continue;
        const rows = changes.get(dep) ?? [];
        changes.set(dep, rows);
        rows.push({ date, id, added: deps.includes(dep) });
      }
    }
  }
  return changes;
}

export function delta(
  points: [string, ...(number | null | undefined)[]][] | undefined,
  start: string,
  end: string,
  column: number,
  versioned = false,
) {
  const first = points?.findLast((p) => p[0] < start);
  const last = points?.findLast((p) => p[0] <= end);
  if (!first || !last || first[column] == null || last[column] == null) return null;
  const tolerance = versioned ? 7 : 1;
  if (days(first[0], start) > tolerance || days(last[0], end) >= tolerance || last[0] < start) return null;
  if (versioned && first.at(-1) !== last.at(-1)) return null;
  return Number(last[column]) - Number(first[column]);
}

export function revivalDates(pkg: Package) {
  const dates = (pkg.activity.development?.days || []).filter(([, n]) => n > 0);
  return dates.filter(([date], i) => i && days(dates[i - 1][0], date) > 90).map(([date]) => date);
}

export function revivedDuring(revivals: [AnalyticsPackage, string][], start: string, end: string) {
  // Keep the latest return per repository within this report's window.
  return [...new Map(revivals.filter(([, date]) => inside(date, start, end)))];
}

export function compilerMajor(minimum: string) {
  return Number(/^([012])(?:\.|$)/.exec(minimum)?.[1] ?? 3);
}

export function compilers(packages: Package[], day: string) {
  return [null, 365, 90].map((window) => {
    const start = window ? shift(day, 1 - window) : undefined;
    const group = start ? packages.filter((p) => active(p, start, day)) : packages;
    const counts = [0, 0, 0, 0];
    for (const p of group) {
      counts[compilerMajor(p.nimMin)]++;
    }
    return { window, total: group.length, counts };
  });
}
