import type { FeaturedPackage } from './compare.ts';
import { consumers, type Stats } from './history.ts';
import {
  active,
  compilerMajor,
  compilers,
  dependencyChanges,
  growth,
  impact,
  inside,
  normal,
  ownerKey,
  releaseEvents,
  releaseStats,
  repositories,
  revivalDates,
  shift,
  slug,
  sum,
  topics,
  unique,
  type AnalyticsPackage,
  type Registry,
  type ReleaseEvent,
} from './insights-data.ts';

export interface InsightsInput {
  packages: FeaturedPackage[];
  byId: ReadonlyMap<string, FeaturedPackage>;
  stats: Stats;
  day: string;
  feeds?: boolean;
}

export function monthlyReleases(events: ReleaseEvent[], day: string) {
  const groups = Map.groupBy(
    events.filter((r) => !r.prerelease),
    (r) => r.date.slice(0, 7),
  );
  const months = [];
  let date = day.slice(0, 7) + '-01';
  for (let i = 0; i < 12; i++) {
    const month = shift(date, -1).slice(0, 7);
    months.unshift({ month, ...releaseStats(groups.get(month) || []) });
    date = month + '-01';
  }
  return months;
}

export function buildSummary(packages: Pick<FeaturedPackage, 'id' | 'builds'>[]) {
  // A tag and devel can point at the same isolated job. Keep aliases in the version API.
  const jobs = new Map<string, FeaturedPackage['builds'][number]>();
  for (const p of packages) {
    for (const b of p.builds) jobs.set(JSON.stringify([p.id, b.commit, b.compiler, b.platform]), b);
  }
  return Array.from(
    Map.groupBy(jobs.values(), (b) => b.compiler),
    ([compiler, rows]) => {
      const outcomes = (key: 'compiled' | 'tests') => ({
        passed: rows.filter((b) => b[key] === true).length,
        attempted: rows.filter((b) => typeof b[key] === 'boolean').length,
      });
      return {
        compiler,
        jobs: rows.length,
        full: rows.filter((b) => b.docs === 'full').length,
        compiled: outcomes('compiled'),
        tests: outcomes('tests'),
      };
    },
  );
}

function compilerStatistics(packages: FeaturedPackage[], stats: Stats, day: string) {
  const scanned = packages.some((p) => p.tooling?.length || p.commit);
  const tools = ['Nimble', 'Atlas', 'pnak'].map(
    (name) => [name, scanned ? packages.filter((p) => p.tooling?.includes(name)).length : null] as const,
  );
  const manifests = ['.nimble', '.nimk'].map(
    (ext) => [ext, packages.filter((p) => p.manifestName.endsWith(ext)).length] as const,
  );
  const monthly = (stats.compilers || []).map(([date, counts]) => {
    const distribution = [0, 0, 0, 0];
    for (const [minimum, n] of Object.entries(counts)) distribution[compilerMajor(minimum)] += n;
    return { date, distribution };
  });
  return {
    cohorts: compilers(packages, day),
    builds: buildSummary(packages),
    monthly,
    tools: [...tools, ...manifests, ['Nimony', packages.filter((p) => p.nimony).length] as const],
  };
}

export function calculateInsights(context: InsightsInput, registry: Registry) {
  const { stats, day } = context;
  const impacts = new Map(context.packages.map((p) => [p.id, impact(p, context.byId)]));
  const packages = context.packages.map((p): AnalyticsPackage => ({
    ...p,
    registered: p.unlisted ? null : registry.names.get(p.name)?.date || null,
    adoption: {
      active: p.activeDependents ?? 0,
      external: p.externalDependents ?? null,
      owners: p.externalOwners ?? null,
      transitive: impacts.get(p.id)?.size ?? 0,
    },
  }));
  const byId = new Map(packages.map((p) => [p.id, p]));
  const repos = repositories(packages);
  const events = releaseEvents(repos, day);
  return {
    ...context,
    packages,
    byId,
    repos,
    events,
    registry,
    impacts,
    changes: dependencyChanges(stats),
    months: monthlyReleases(events, day),
    compiler: compilerStatistics(packages, stats, day),
    releaseByRepo: Map.groupBy(events, (r) => r.pkg.activity.repoId),
    repoById: new Map(repos.map((p) => [p.activity.repoId, p])),
    revivals: repos.flatMap((p) => revivalDates(p).map((date): [AnalyticsPackage, string] => [p, date])),
    firstObservation:
      [stats.registry?.[0]?.[0], ...Object.values(stats.history).map((h) => h.points?.[0]?.[0])]
        .filter((date): date is string => !!date)
        .sort()[0] || day,
  };
}

export type InsightsContext = ReturnType<typeof calculateInsights>;

function totals({ repos, packages, events, registry }: InsightsContext, start: string, end: string) {
  const eligible = repos.filter((p) => active(p, start, end));
  const reg = growth(registry, start, end);
  return {
    packages: packages.length,
    repositories: repos.length,
    nimony: packages.filter((p) => p.nimony).length,
    archived: repos.filter((p) => p.archived).length,
    active: eligible.length,
    created: repos.filter((p) => inside(p.activity.created, start, end)).length,
    owners: unique(eligible.map((p) => normal(p.owner)).filter(Boolean)).length,
    dependencies: sum(packages.map((p) => p.dependents.length)),
    added: reg.added?.length ?? null,
    removed: reg.removed?.length ?? null,
    ...releaseStats(events.filter((r) => inside(r.date, start, end))),
  };
}

export const periods: Record<string, number | null> = { '7d': 7, '30d': 30, '90d': 90, '1y': 365, all: null };

export function periodMetrics(ctx: InsightsContext) {
  return Object.entries(periods).map(([period, length]) => {
    const start = length ? shift(ctx.day, 1 - length) : '0001-01-01';
    const total = totals(ctx, start, ctx.day);
    const previous = length ? totals(ctx, shift(start, -length), shift(start, -1)) : null;
    const adoption = ctx.packages
      .filter((p) => p.dependents.length)
      .map((p) => ({ pkg: p, data: consumers(p, ctx.byId, start, ctx.day) }))
      .sort(
        (a, b) =>
          b.data.active - a.data.active ||
          (b.data.owners ?? 0) - (a.data.owners ?? 0) ||
          a.pkg.id.localeCompare(b.pkg.id, 'en'),
      );
    return { period, start, total, previous, adoption };
  });
}

export type PeriodMetrics = ReturnType<typeof periodMetrics>[number];

export function groupStatistics(ctx: InsightsContext, owner: boolean) {
  const { packages, byId, stats, day, registry, releaseByRepo, impacts } = ctx;
  const start90 = shift(day, -89),
    start365 = shift(day, -364);
  const sectionName = owner ? 'author' : 'categories';
  const groups = new Map<string, AnalyticsPackage[]>();
  for (const p of packages) {
    for (const key of owner ? [ownerKey(p)].filter(Boolean) : topics(p)) {
      const members = groups.get(key) ?? [];
      groups.set(key, members);
      members.push(p);
    }
  }
  return [...groups]
    .sort(([a, x], [b, y]) => y.length - x.length || a.localeCompare(b, 'en'))
    .map(([name, members]) => {
      const repos = repositories(members);
      const dependents = unique(members.flatMap((p) => p.dependents.map((d) => d.id)));
      const ids = new Set(members.map((p) => p.id));
      const internal = owner
        ? members.flatMap((p) =>
            p.dependencies
              .filter((d) => d.kind !== 'compiler' && ids.has(d.id))
              .flatMap((d) => {
                const target = byId.get(d.id);
                return target ? [[p, target] as const] : [];
              }),
          )
        : [];
      const key = slug(name);
      const group = {
        name,
        slug: key,
        url: `/${sectionName}/${key}.html`,
        packages: [...ids],
        repositories: repos.length,
        active90: repos.filter((p) => active(p, start90, day)).length,
        active365: repos.filter((p) => active(p, start365, day)).length,
        stars: repos.length ? sum(repos.map((p) => Math.max(0, p.stars ?? 0))) : null,
        dependents: dependents.filter((id) => !ids.has(id)).length,
        influence: unique(members.flatMap((p) => [...(impacts.get(p.id) ?? [])])).filter((id) => !ids.has(id)).length,
        firstSeen: owner ? registry.owners.get(name) : undefined,
      };
      // A repository can supply several packages with different tags. Link to a member of this group.
      const releases = repos
        .flatMap((pkg) => (releaseByRepo.get(pkg.activity.repoId) || []).map((r) => ({ ...r, pkg })))
        .sort((a, b) => a.date.localeCompare(b.date))
        .reverse();
      const history = Map.groupBy(releases, (r) => r.date.slice(0, 4));
      const related = Map.groupBy(
        members.flatMap(topics).filter((t) => owner || t !== name),
        (t) => t,
      );
      const trend = owner
        ? []
        : (stats.categories || []).map(
            ([date, counts]) => [date, Object.hasOwn(counts, name) ? counts[name] : 0] as const,
          );
      return {
        group,
        members,
        repos,
        internal,
        releases: releases.slice(0, 5),
        related,
        trend,
        history: [...history]
          .slice(0, 10)
          .reverse()
          .map(([year, rows]) => [year, rows.length] as const),
      };
    });
}

export type Group = ReturnType<typeof groupStatistics>[number]['group'];

export function reportData(ctx: InsightsContext, start: string, end: string, year: number | null) {
  const { registry, stats, events } = ctx;
  const window = events.filter((r) => inside(r.date, start, end));
  const summary = releaseStats(window),
    reg = growth(registry, start, end);
  const priorEnd = year ? year - 1 + (end.endsWith('-02-29') ? '-02-28' : end.slice(4)) : shift(end, -7);
  const priorStart = year ? year - 1 + '-01-01' : shift(start, -7);
  const previous = growth(registry, priorStart, priorEnd);
  const previousReleases = events.filter((r) => inside(r.date, priorStart, priorEnd)).length;
  const nimony = (stats.registry || []).filter(([date]) => inside(date, start, end));
  const publishingOwners = unique(window.map((r) => normal(r.pkg.owner)).filter(Boolean));
  const perMonth = registry.summary.monthly.filter((m) => inside(m.month, start.slice(0, 7), end.slice(0, 7)));
  const compilers = ctx.compiler.monthly.filter(({ date }) => inside(date, start, end));
  const trend = compilers.map(({ date, distribution }) => [date.slice(5, 7), distribution[2]] as const);
  const nimonyProjects = ctx.packages.filter((p) => {
    const since = stats.packages?.[p.id]?.nimonySince;
    const baseline = stats.registry?.[0]?.[0];
    return since && baseline && since > baseline && inside(since, start, end);
  });
  return {
    window,
    summary,
    reg,
    previous,
    priorEnd,
    previousReleases,
    nimony,
    publishingOwners,
    perMonth,
    trend,
    nimonyProjects,
  };
}
