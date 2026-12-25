import { Schema } from 'effect';
import { validId } from '../src/browser/package-id.ts';
import { compilerMajor, inside, shift, type AnalyticsPackage } from './insights-data.ts';
import type { InsightsContext, reportData } from './insights-model.ts';

const count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
const id = Schema.String.check(Schema.makeFilter(validId));
const date = Schema.String.check(
  Schema.makeFilter((s) => /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && shift(s, 0) === s),
);
const ids = Schema.Array(id);
const pair = Schema.Tuple([count, count]);
const ranking = Schema.Struct({ id, direct: count, reach: count });
const schema = Schema.Struct({
  day: date,
  closed: Schema.Boolean,
  releases: Schema.Array(pair),
  publishers: count,
  leaders: Schema.Array(Schema.Struct({ id, releases: count })),
  streak: Schema.NullOr(Schema.Struct({ start: date, end: date, days: count, peak: date, most: count })),
  registry: Schema.NullOr(
    Schema.Struct({ months: Schema.Array(pair), size: count, removed: count, milestone: Schema.optional(date) }),
  ),
  older: ids,
  recent: ids,
  unknown: ids,
  outside: ids,
  cohorts: Schema.Array(Schema.Struct({ year: count, total: count, two: count })),
  two: count,
  reach: Schema.Array(ranking),
  direct: Schema.optional(ranking),
  commits: Schema.Array(Schema.Struct({ id, day: date, recent: count, previous: count })),
  edges: Schema.Array(Schema.Tuple([id, id])),
  unresolved: count,
});
export type Review = typeof schema.Type;
const decode = Schema.decodeUnknownSync(schema);

export function decodeReview(value: unknown): Review {
  const r = decode(value);
  const months = r.closed ? 12 : Number(r.day.slice(5, 7));
  const packages = [...r.older, ...r.recent, ...r.unknown, ...r.outside];
  const known = new Set(packages);
  if (
    !r.day.startsWith('2026-') ||
    !packages.length ||
    known.size !== packages.length ||
    r.outside.some((p) => !p.startsWith('nimony~')) ||
    (r.registry?.milestone && !inside(r.registry.milestone, '2026-01-01', r.closed ? '2026-12-31' : r.day)) ||
    r.cohorts.some((c) => !c.total || c.two > c.total || c.year > 2026) ||
    r.two > packages.length ||
    r.releases.length !== months ||
    (r.registry && r.registry.months.length !== months) ||
    r.commits.some((c) => c.day > r.day || !['nim', 'nimony'].includes(c.id)) ||
    r.reach.some((p) => !known.has(p.id) || !p.reach || p.direct > p.reach) ||
    r.edges.some(([from, to]) => !known.has(from) || !known.has(to))
  )
    throw Error('Invalid 2026 review snapshot');
  return r;
}

// The input is the annual report's UTC window, in publication order.
export function releaseStreak(events: readonly { date: string }[]) {
  let last = '',
    start = '',
    days = 0,
    peak = '',
    most = 0;
  let best;
  for (const [date, group] of Map.groupBy(events, (e) => e.date)) {
    if (!last || shift(last, 1) !== date) {
      days = 0;
      start = date;
    }
    last = date;
    days++;
    if (!best || days > best.days) best = { start, end: date, days };
    if (group.length > most) {
      peak = date;
      most = group.length;
    }
  }
  return best ? { ...best, peak, most } : null;
}

type Report = ReturnType<typeof reportData>;
function calendar(ctx: InsightsContext, report: Report) {
  const { window, summary, reg, priorEnd } = report;
  const monthly = () => Array.from({ length: Number(priorEnd.slice(5, 7)) }, (): [number, number] => [0, 0]);
  const releases = monthly(),
    months = monthly();
  for (const { date } of ctx.events) {
    if (inside(date, '2025-01-01', priorEnd)) releases[Number(date.slice(5, 7)) - 1][0]++;
  }
  for (const { date } of window) releases[Number(date.slice(5, 7)) - 1][1]++;
  const end = '2026' + priorEnd.slice(4);
  for (const { day, added } of ctx.registry.records) {
    if (inside(day, '2025-01-01', priorEnd)) months[Number(day.slice(5, 7)) - 1][0] += added.length;
    if (inside(day, '2026-01-01', end)) months[Number(day.slice(5, 7)) - 1][1] += added.length;
  }
  const leaders = Array.from(Map.groupBy(window, (e) => e.pkg.activity.repoId).values(), (events) => ({
    id: events[0].pkg.id,
    releases: events.length,
  }))
    .sort((a, b) => b.releases - a.releases)
    .slice(0, 3);
  const milestone = ctx.registry.records.find((e) => e.size >= 3000)?.day;
  const registry =
    reg.size == null || !reg.removed
      ? null
      : {
          months,
          size: reg.size,
          removed: reg.removed.length,
          milestone: milestone && inside(milestone, '2026-01-01', end) ? milestone : undefined,
        };
  return {
    closed: ctx.day > '2026-12-31',
    releases,
    publishers: summary.publishers,
    leaders,
    streak: releaseStreak(window),
    registry,
  };
}

export function reviewData(ctx: InsightsContext, report: Report, saved?: Review): Review | undefined {
  // Close the calendar once. A January catalogue cannot reconstruct December's dependency graph.
  if (ctx.day > '2026-12-31') {
    if (!saved || saved.closed) return saved;
    return decodeReview({ ...saved, ...calendar(ctx, report) });
  }
  const { day, packages, byId } = ctx;
  const registered = packages.filter((p) => p.registered);
  const outside = packages.filter((p) => p.unlisted);
  const keys = (rows: AnalyticsPackage[]) => rows.map((p) => p.id).sort();
  const cohorts = Array.from(
    Map.groupBy(registered, (p) => Number(p.registered?.slice(0, 4))),
    ([year, group]) => ({ year, total: group.length, two: group.filter((p) => compilerMajor(p.nimMin) === 2).length }),
  )
    .sort((a, b) => a.year - b.year)
    .slice(-5);
  const ranking = packages
    .filter((p) => p.adoption.transitive)
    .map((p) => ({ id: p.id, direct: p.dependents.length, reach: p.adoption.transitive }));
  const reach = ranking.sort((a, b) => b.reach - a.reach || a.id.localeCompare(b.id)).slice(0, 5);
  const commits = ['nim', 'nimony'].flatMap((id) => {
    const pkg = byId.get(id);
    const { development: d, asOf } = pkg?.activity ?? {};
    if (
      !d ||
      !asOf ||
      d.commits90 < d.commits30 ||
      pkg?.url.toLowerCase().replace(/(\.git)?\/?$/, '') !== 'https://github.com/nim-lang/' + id
    )
      return [];
    return [{ id, day: asOf, recent: d.commits30, previous: d.commits90 - d.commits30 }];
  });
  const edges = packages.flatMap((p) =>
    p.dependents.filter((d) => byId.get(d.id)?.unlisted).map((d) => [d.id, p.id] as const),
  );
  return decodeReview({
    day,
    ...calendar(ctx, report),
    older: keys(registered.filter((p) => p.registered && p.registered < '2026')),
    recent: keys(registered.filter((p) => p.registered?.startsWith('2026'))),
    unknown: keys(packages.filter((p) => !p.registered && !p.unlisted)),
    outside: keys(outside),
    cohorts,
    two: ctx.compiler.cohorts[0].counts[2],
    reach,
    direct: ranking.sort((a, b) => b.direct - a.direct)[0],
    commits,
    edges,
    unresolved: outside.reduce((n, p) => n + p.unresolvedDirect, 0),
  } satisfies Review);
}
