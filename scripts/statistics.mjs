import { readFileSync, writeFileSync } from 'node:fs';
import { starEvents } from './star-events.mjs';
import { retain, weekly } from './history.mjs';
import { collectDetails } from './maintenance.mjs';

const sum = files => Object.values(files).reduce((a, b) => a + b, 0);
const dayMs = 86_400_000;

function completeReleases({ cursor, releases, count }) {
  return !cursor && releases.length === count && releases.every(r => r.files != null);
}

// Keep one observation per UTC day. Store the last two sets of counters so
// another deployment today can still compare to yesterday, not this morning.
export function observe(pkg, day, previous = {}) {
  const { releases } = pkg.github;
  const files = completeReleases(pkg.github) ? Object.assign({}, ...releases.map(r => r.files))
    : previous.day === day ? previous.files ?? null : null;
  const baseline = previous.day === day ? previous.baseline : previous.files;
  const { points, monthly } = retain(previous, day);
  if (points.at(-1)?.[0] === day) points.pop();
  const yesterday = points.at(-1)?.[0];
  let downloads = null;
  if (files && Object.keys(files).length && baseline && Date.parse(day) - Date.parse(yesterday) === dayMs) {
    // Compare IDs, not totals: removing or replacing an asset is not a
    // negative download. A new asset starts at zero between observations.
    downloads = Object.entries(files).reduce((n, [id, value]) => n + Math.max(0, value - (baseline[id] ?? 0)), 0);
  }
  points.push([day, pkg.stars, downloads, pkg.forks ?? null]);
  const events = new Map((previous.releases || []).map(r => [r.tag, r]));
  for (const { tag, url, date, prerelease } of releases) {
    if (tag) events.set(tag, { tag, url, date, prerelease });
  }
  const counts = weekly(previous.weekly, [day, pkg.github.issues ?? null, pkg.github.pulls ?? null]);
  return { day, points, monthly, files, baseline, weekly: counts, releases: [...events.values()],
    details: previous.details, development: previous.development };
}

// Leave gaps for days when no snapshot was published. Archives are sparse
// too: an absent observation is not a measured zero.
function chart(title, note, values) {
  const yearly = values[0][0].length === 4;
  const slot = date => yearly ? Number(date) : Date.parse(date) / dayMs;
  const first = slot(values[0][0]);
  const peak = Math.max(...values.map(([, value]) => value));
  return {
    title, note, peak, width: (slot(values.at(-1)[0]) - first + 1) * 10,
    samples: values.map(([date, value]) => ({
      date, value, x: (slot(date) - first) * 10 + 1,
      height: value ? Math.max(1, Math.round(100 * value / peak)) : 0,
    })),
  };
}

// Do not compare unequal time spans or count missed observations as zero.
function windowTotal(points, days) {
  const recent = points.slice(-days);
  if (recent.length < days || recent.some(([, , n]) => n == null) ||
      Date.parse(recent.at(-1)[0]) - Date.parse(recent[0][0]) !== (days - 1) * dayMs) return -1;
  return recent.reduce((total, [, , n]) => total + n, 0);
}

export function activity(repo, snapshot, years) {
  // Bound inline SVG and table size independently of archive retention.
  const points = snapshot.points.slice(-90);
  const files = completeReleases(repo) ? snapshot.files : null;
  const releases = repo.releases.toSorted((a, b) => (b.publishedAt || b.date).localeCompare(a.publishedAt || a.date)).map(r => ({
    tag: r.tag, date: r.date, url: r.url, prerelease: r.prerelease,
    downloads: r.files && Object.keys(r.files).length ? sum(r.files) : -1,
  }));
  const starEvents = Object.entries(years || {});
  const stars = points.map(([d, n]) => [d, n]);
  // Stars are a gauge: only the two endpoints exactly one week apart matter.
  const latest = points.at(-1);
  const weekAgo = points.find(([day]) => Date.parse(latest[0]) - Date.parse(day) === 7 * dayMs);
  const downloads = points.filter(p => p[2] !== null).map(([d, , n]) => [d, n]);
  const forks = points.filter(p => p[3] != null).map(([d, , , n]) => [d, n]);
  const charts = [];
  if (stars.length > 1) charts.push(chart('Stars over time', 'Observed GitHub star count by day (UTC).', stars));
  if (forks.length > 1) charts.push(chart('Forks over time', 'Observed GitHub fork count by day (UTC).', forks));
  if (downloads.length) charts.push(chart('Daily asset downloads', 'Increases between consecutive daily snapshots. Not installs.', downloads));
  if (starEvents.length) charts.push(chart('Stars added by year', 'Archived star events, not net growth. Excludes the current year.', starEvents));
  return {
    repoId: repo.id, created: repo.created, issues: repo.issues, pulls: repo.pulls, count: repo.count,
    downloads: files && Object.keys(files).length ? sum(files) : -1,
    ...(weekAgo && { starChange7: latest[1] - weekAgo[1] }),
    downloads7: windowTotal(points, 7), downloads30: windowTotal(points, 30),
    releases, charts,
  };
}

export function updateHistory(packages, day, previous = {}) {
  const repos = packages.filter(p => p.github?.id && p.stars != null);
  const history = {};
  for (const pkg of repos) {
    const { id } = pkg.github;
    history[id] ??= observe(pkg, day, previous[id]);
  }
  // Count this run before carrying over missing repositories. Even a snapshot
  // published earlier today is not evidence that this collection succeeded.
  const observed = Object.keys(history).length;
  for (const [id, snapshot] of Object.entries(previous)) {
    if (Object.hasOwn(history, id)) continue;
    history[id] = { ...snapshot, ...retain(snapshot, day) };
  }
  return { repos, history, observed };
}

export async function statistics(packages) {
  const file = process.env.NIMDIR_HISTORY;
  const saved = file ? JSON.parse(readFileSync(file, 'utf8')) : {};
  const day = new Date().toISOString().slice(0, 10);
  const { repos, history, observed } = updateHistory(packages, day, saved.history);
  const year = Number(day.slice(0, 4)) - 1;
  const online = process.env.NIMDIR_GITHUB === '1' && !process.env.NIMDIR_SOURCE;
  if (online) await collectDetails(repos, history, day);
  const archive = online
    ? await starEvents(repos.map(p => p.github), year, saved.archive) : saved.archive;
  for (const pkg of repos) {
    const { id } = pkg.github;
    pkg.activity = activity(pkg.github, history[id], archive?.years[id] || pkg.github.years);
  }
  // Published together with the site. PRs and failed builds cannot advance
  // the baseline. This file is for the next build, not a browser download.
  writeFileSync('public/stats.json', JSON.stringify({ ...saved, history, observed, archive }));
}
