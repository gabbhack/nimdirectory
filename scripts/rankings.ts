import type { Activity, Package } from './packages.ts';
import { days, inside, shift } from './insights-data.ts';

export const number = (n: number | null | undefined) => n?.toLocaleString('en') ?? '—';

// Nim's formatFloat rounds exact ties to the even digit.
const decimal = new Intl.NumberFormat('en', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  roundingMode: 'halfEven',
  useGrouping: false,
});

export function percent(part: number | null | undefined, total: number | null) {
  if (!total || total < 0 || part == null || part < 0) return '—';
  if (!part || part === total) return part ? '100%' : '0%';
  const value = (100 * part) / total;
  return value < 0.1 ? '<0.1%' : value >= 99.95 ? '>99.9%' : decimal.format(value) + '%';
}

export function releaseSplit({ downloads, releases }: Pick<Activity, 'downloads' | 'releases'>) {
  if (!downloads) return [];
  const rows = releases
    .flatMap((r) => (r.downloads && r.downloads > 0 ? [{ tag: r.tag, count: r.downloads }] : []))
    .sort((a, b) => b.count - a.count);
  let offset = 0;
  return rows.slice(0, 3).map((row, i) => {
    const group = i === 2 && rows.length > 3;
    const count = group ? downloads - offset : row.count;
    const slice = {
      label: group ? 'Other versions' : row.tag,
      share: percent(count, downloads),
      length: (100 * count) / downloads,
      offset: (-100 * offset) / downloads,
    };
    offset += count;
    return slice;
  });
}

interface Entry {
  name: string;
  url: string;
  score: number;
  value: string;
}
export interface Board {
  id: string;
  title: string;
  tab: string;
  caption: string;
  entries: Entry[];
}
const board = (id: string, title: string, tab: string, caption: string): Board => ({
  id,
  title,
  tab,
  caption,
  entries: [],
});

function add(board: Board, p: Package, score: number | null | undefined, anchor: string, value = number(score)) {
  if (score != null && score > 0)
    board.entries.push({ name: p.name, url: '/pkg/' + p.id + '.html#' + anchor, score, value });
}

function rank(entries: Entry[], limit: number) {
  const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  return entries
    .sort((a, b) => b.score - a.score || compare(a.name.toLowerCase(), b.name.toLowerCase()) || compare(a.url, b.url))
    .slice(0, limit);
}

export function rankings(packages: Package[], day: string) {
  const cutoff = shift(day, -89);
  const recent = board('recent', 'Top new releases', 'Downloads', 'Downloads · releases from the last 90 days');
  const week = board('week', 'Most downloaded', 'Downloads', 'Release files · last 7 days');
  const month = board('month', 'Most downloaded', 'Downloads', 'Release files · last 30 days');
  const all = board('downloads', 'Most downloaded', 'Downloads', 'Release files · all time');
  const rising = board('rising', 'Rising projects', 'Rising', 'Stars/week since creation · 7–180 days old');
  const gains = board('gains', 'Rising projects', 'Rising', 'Net stars in 7 days · repos aged 7–180 days');
  const popular = board('dependencies', 'Most depended on', 'Used by', 'Direct dependents · packages');
  const busy = board('frequent', 'Frequent releases', 'Releases', 'Stable releases · last 90 days');
  const quiet = board('quiet', 'Quiet essentials', 'Quiet', 'Direct dependents · fewer than 50 stars');
  const years = Array.from({ length: 10 }, (_, i) => ({ label: String(Number(day.slice(0, 4)) - 9 + i), count: 0 }));
  const seen = new Set<number>(),
    tags = new Map<string, number>();
  let nimony = 0,
    consumers = 0,
    dependencies = 0,
    links = 0,
    downloads = 0,
    withAssets = 0;
  for (const p of packages) {
    if (p.nimony) nimony++;
    for (const tag of new Set(p.tags.map((t) => t.trim().toLowerCase()).filter(Boolean)))
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    if (p.resolvedDirect) consumers++;
    if (p.dependents.length && p.id.toLowerCase() !== 'nim') {
      dependencies++;
      links += p.dependents.length;
      add(popular, p, p.dependents.length, 'used-by');
      if (p.stars != null && p.stars < 50) add(quiet, p, p.dependents.length, 'used-by');
    }
    const stats = p.activity;
    if (!stats.repoId || seen.has(stats.repoId)) continue;
    seen.add(stats.repoId);
    const year = years.find((y) => y.label === stats.created?.slice(0, 4));
    if (year) year.count++;
    const age = days(stats.created, day);
    if (age >= 7 && age <= 180 && p.stars && !p.archived) {
      add(gains, p, stats.starChange7, 'activity');
      const rate = (p.stars * 7) / age;
      add(rising, p, rate, 'activity', rate < 0.1 ? '<0.1' : decimal.format(rate));
    }
    const releases = stats.releases.filter((r) => inside(r.date, cutoff, day));
    add(busy, p, releases.filter((r) => !r.prerelease).length, 'releases');
    if (stats.downloads == null) continue;
    downloads += stats.downloads;
    withAssets++;
    add(all, p, stats.downloads, 'releases');
    add(week, p, stats.downloads7, 'activity');
    add(month, p, stats.downloads30, 'activity');
    add(
      recent,
      p,
      releases.reduce((n, r) => n + (r.downloads ?? 0), 0),
      'releases',
    );
  }
  const first = [month, week, recent, all].find((b) => b.entries.length);
  const boards = [
    ...new Set([first, gains.entries.length ? gains : rising, popular, busy, quiet, all, week, recent]),
  ].flatMap((b) => (b?.entries.length ? [{ ...b, entries: rank(b.entries, 8) }] : []));
  const peak = Math.max(1, ...years.map((y) => y.count));
  return {
    boards,
    repositories: seen.size,
    nimony,
    consumers,
    dependencies,
    links,
    downloads,
    withAssets,
    years: years.map((y) => ({ ...y, height: y.count ? Math.max(1, Math.round((100 * y.count) / peak)) : 0 })),
    tags: rank(
      Array.from(tags, ([name, score]) => ({
        name,
        url: '/?tag=' + encodeURIComponent(name),
        score,
        value: number(score),
      })),
      12,
    ),
  };
}
export type Rankings = ReturnType<typeof rankings>;
