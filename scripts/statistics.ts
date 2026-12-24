import type { Activity, Release } from './packages.ts';
import type { GitHubRepository, SourcePackage } from './sources.ts';
import type { Point, RepositoryHistory, Stats } from './history.ts';
import { mergeReleases, type SourceRelease } from './releases.ts';
import { starEvents } from './star-events.ts';
import { retain, weekly } from './history.ts';
import { collectDetails } from './maintenance.ts';

type ObservedPackage = SourcePackage & { github: GitHubRepository; stars: number };
const sum = (files: Record<string, number>) => Object.values(files).reduce((a, b) => a + b, 0);
const dayMs = 86_400_000;

function measured(files: SourceRelease['files']): files is Record<string, number> {
  return files != null && Object.values(files).every((n) => Number.isSafeInteger(n) && n >= 0);
}

function completeReleases({ cursor, releases, count }: GitHubRepository, known = releases) {
  const tags = new Set(releases.map((r) => r.tag));
  // An extra measured tag from another scan makes this scan's denominator incomplete.
  return (
    !cursor &&
    releases.length === count &&
    tags.size === count &&
    releases.every((r) => measured(r.files)) &&
    known.every((r) => tags.has(r.tag) || !r.files || !Object.keys(r.files).length)
  );
}

// Keep one observation per UTC day. Store the last two sets of counters so
// another deployment today can still compare to yesterday, not this morning.
export function observe(
  pkg: ObservedPackage,
  day: string,
  previous: Partial<RepositoryHistory> = {},
  known = pkg.github.releases,
): RepositoryHistory {
  const { releases } = pkg.github;
  const files: Record<string, number> | null = completeReleases(pkg.github, known)
    ? Object.assign({}, ...releases.map((r) => r.files))
    : previous.day === day
      ? (previous.files ?? null)
      : null;
  const baseline = previous.day === day ? previous.baseline : previous.files;
  const { points, monthly } = retain(previous, day);
  if (points.at(-1)?.[0] === day) points.pop();
  const yesterday = points.at(-1)?.[0];
  let downloads: number | null = null;
  if (
    files &&
    Object.keys(files).length &&
    baseline &&
    yesterday &&
    Date.parse(day) - Date.parse(yesterday) === dayMs
  ) {
    // Compare IDs, not totals: removing or replacing an asset is not a
    // negative download. A new asset starts at zero between observations.
    downloads = Object.entries(files).reduce((n, [id, value]) => n + Math.max(0, value - (baseline[id] ?? 0)), 0);
  }
  points.push([day, pkg.stars, downloads, pkg.forks ?? null]);
  const events = mergeReleases(
    known.map(({ tag, date, url, prerelease, publishedAt }) => ({ tag, date, url, prerelease, publishedAt })),
    previous.releases,
  );
  const counts = weekly(previous.weekly, [day, pkg.github.issues ?? null, pkg.github.pulls ?? null]);
  return {
    day,
    points,
    monthly,
    files,
    baseline,
    weekly: counts,
    releases: events,
    details: previous.details,
    development: previous.development,
  };
}

// Leave gaps for days when no snapshot was published. Archives are sparse
// too: an absent observation is not a measured zero.
function chart(title: string, note: string, values: [string, number][]) {
  const yearly = values[0][0].length === 4;
  const slot = (date: string) => (yearly ? Number(date) : Date.parse(date) / dayMs);
  const first = slot(values[0][0]);
  const peak = Math.max(...values.map(([, value]) => value));
  return {
    title,
    note,
    peak,
    width: (slot(values[values.length - 1][0]) - first + 1) * 10,
    samples: values.map(([date, value]) => ({
      date,
      value,
      x: (slot(date) - first) * 10 + 1,
      height: value ? Math.max(1, Math.round((100 * value) / peak)) : 0,
    })),
  };
}

// Do not compare unequal time spans or count missed observations as zero.
function windowTotal(points: Point[], days: number) {
  const recent = points.slice(-days);
  if (
    recent.length < days ||
    recent.some(([, , n]) => n == null) ||
    Date.parse(recent[recent.length - 1][0]) - Date.parse(recent[0][0]) !== (days - 1) * dayMs
  )
    return null;
  return recent.reduce((total, [, , n]) => total + (n ?? 0), 0);
}

export function activity(
  repo: GitHubRepository,
  snapshot: RepositoryHistory,
  years?: Record<string, number>,
  known = repo.releases,
): Activity {
  // Bound inline SVG and table size independently of archive retention.
  const points = snapshot.points.slice(-90);
  const files = completeReleases(repo, known) ? snapshot.files : null;
  // Asset totals come exclusively from this scan, including measured zeroes.
  const current = new Map(known.map((r) => [r.tag, r.files]));
  const releases: Release[] = (snapshot.releases || []).map((release) => {
    const event = { ...release };
    const assets = current.get(event.tag);
    if (assets && measured(assets) && Object.keys(assets).length) event.downloads = sum(assets);
    else delete event.downloads;
    return event;
  });
  const starEvents = Object.entries(years || {});
  const stars: [string, number][] = points.map(([d, n]) => [d, n]);
  // Stars are a gauge: only the two endpoints exactly one week apart matter.
  const latest = points.at(-1);
  const weekAgo = latest && points.find(([day]) => Date.parse(latest[0]) - Date.parse(day) === 7 * dayMs);
  const downloads: [string, number][] = points.flatMap(([d, , n]) => (n == null ? [] : [[d, n]]));
  const forks: [string, number][] = points.flatMap(([d, , , n]) => (n == null ? [] : [[d, n]]));
  const charts = [];
  if (stars.length > 1) charts.push(chart('Stars over time', 'Observed GitHub star count by day (UTC).', stars));
  if (forks.length > 1) charts.push(chart('Forks over time', 'Observed GitHub fork count by day (UTC).', forks));
  if (downloads.length)
    charts.push(
      chart('Daily asset downloads', 'Increases between consecutive daily snapshots. Not installs.', downloads),
    );
  if (starEvents.length)
    charts.push(
      chart('Stars added by year', 'Archived star events, not net growth. Excludes the current year.', starEvents),
    );
  return {
    repoId: repo.id,
    created: repo.created,
    issues: repo.issues,
    pulls: repo.pulls,
    count: Math.max(repo.count, releases.length),
    downloads: files && Object.keys(files).length ? sum(files) : null,
    ...(latest && weekAgo && { starChange7: latest[1] - weekAgo[1] }),
    downloads7: windowTotal(points, 7),
    downloads30: windowTotal(points, 30),
    releases,
    charts,
  };
}

export function updateHistory(packages: SourcePackage[], day: string, previous: Stats['history'] = {}) {
  const scans = packages.filter((p): p is ObservedPackage => !!p.github?.id && p.stars != null && p.stars >= 0);
  const repos: ObservedPackage[] = [],
    releases = new Map<number, SourceRelease[]>();
  const history: Stats['history'] = {};
  for (const [id, group] of Map.groupBy(scans, (p) => p.github.id)) {
    // A subdirectory can supply missing tags, but only one complete scan can establish a total.
    const pkg = group.find((p) => completeReleases(p.github)) ?? group[0];
    const tags = new Map<string, SourceRelease>();
    for (const row of group) {
      for (const release of row.github.releases) {
        if (!tags.has(release.tag) || (measured(release.files) && (row === pkg || !tags.get(release.tag)?.files))) {
          tags.set(release.tag, release);
        }
      }
    }
    const known = [...tags.values()];
    repos.push(pkg);
    releases.set(id, known);
    history[id] = observe(pkg, day, previous[id], known);
  }
  // Count this run before carrying over missing repositories. Even a snapshot
  // published earlier today is not evidence that this collection succeeded.
  const observed = Object.keys(history).length;
  for (const [id, snapshot] of Object.entries(previous)) {
    if (Object.hasOwn(history, id)) continue;
    history[id] = { ...snapshot, ...retain(snapshot, day) };
  }
  return { repos, releases, history, observed };
}

export async function statistics(
  packages: SourcePackage[],
  day: string,
  saved?: Stats,
  online = false,
  signal?: AbortSignal,
) {
  const { repos, releases, history, observed } = updateHistory(packages, day, saved?.history);
  const year = Number(day.slice(0, 4)) - 1;
  if (online) await collectDetails(repos, history, day, undefined, signal);
  const archive = online
    ? await starEvents(
        repos.map((p) => p.github),
        year,
        saved?.archive,
        signal,
      )
    : saved?.archive;
  const activities = new Map<number, Activity>();
  for (const { github } of repos) {
    const years = archive?.years[github.id] ?? github.years;
    activities.set(github.id, activity(github, history[github.id], years, releases.get(github.id)));
  }
  const stats: Stats = { ...saved, history, observed, archive };
  return { activities, stats };
}
