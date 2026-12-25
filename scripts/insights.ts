import type { registryHistory } from './insights-registry.ts';
import { reviewData, type Review } from './review-model.ts';
import { esc, packageLink } from './site.ts';
import { delta, growth, indexRegistry, inside, revivedDuring, shift, type AnalyticsPackage } from './insights-data.ts';
import {
  calculateInsights,
  reportData,
  periodMetrics,
  periods,
  type InsightsContext,
  type InsightsInput,
  type PeriodMetrics,
} from './insights-model.ts';
import {
  board,
  chart,
  compilePage,
  detail,
  groupPages,
  metrics,
  number,
  packageActivity,
  percentage,
  registrationLink,
  reports,
  section,
  table,
} from './insights-pages.ts';
export { slug, ownerKey } from './insights-data.ts';

const path = (period: string) => (period === '90d' ? '/analytics.html' : '/analytics/' + period + '.html');

function overview({ total, previous }: PeriodMetrics) {
  const fields = [
    ['Active repos', 'active'],
    ['Active owners', 'owners'],
    ['New packages', 'added'],
    ['Removed', 'removed'],
    ['Releases', 'releases'],
    ['Publishing repos', 'publishers'],
    ['Stable', 'stable'],
    ['Pre-releases', 'prerelease'],
  ] as const;
  const cards = fields
    .map(([label, key]) => {
      // A latest commit cannot reconstruct historical activity for repositories with newer commits.
      const n = total[key],
        prior = key === 'active' || key === 'owners' ? null : previous?.[key];
      const change = prior == null || n == null ? null : n - prior;
      const sign = change != null && change > 0 ? '+' : '';
      const caption =
        change != null
          ? `<small>${sign}${number(change)} vs ${number(prior)}${prior ? ' (' + sign + percentage(change, prior) + ')' : ''}</small>`
          : `<small>${key === 'active' ? percentage(total.active, total.repositories) + ' of GitHub repos' : key === 'owners' ? 'Unique GitHub accounts' : 'No prior comparison'}</small>`;
      return `<div><dt>${label}</dt><dd>${number(n)}</dd>${caption}</div>`;
    })
    .join('');
  return `<dl class="ix-overview">${cards}</dl>
    <p>Current catalogue · ${number(total.packages)} packages · ${number(total.nimony)} Nimony · ${number(total.dependencies)} dependency links · ${number(total.archived)} archived GitHub repositories · ${number(total.created)} repositories created in this period.</p>`;
}

function monthlyCharts({ months, byId }: InsightsContext) {
  const bars = (key: 'releases' | 'publishers') =>
    months.map(
      (row) =>
        [
          new Date(row.month + '-01').toLocaleString('en', { month: 'short', timeZone: 'UTC' }),
          row[key],
          row.month,
        ] as const,
    );
  const rows = months
    .map((row, i) => {
      const publisher = row.top && byId.get(row.top);
      const top = publisher
        ? `${packageLink(publisher)} · ${number(row.peak)} (${percentage(row.peak, row.releases)})`
        : '—';
      function change(key: 'releases' | 'publishers') {
        const prior = months[i - 1][key];
        const diff = row[key] - prior;
        return (diff > 0 ? '+' : '') + (prior ? percentage(diff, prior) : number(diff));
      }
      const previous = i
        ? `${change('releases')} releases · ${change('publishers')} publishers vs prior month`
        : 'First month shown';
      return `<div id="month-${i}"><strong>${row.month}</strong><span>Largest share · ${top}</span>
      <span>Median · ${number(row.median)} per publisher</span><span>${previous}</span></div>`;
    })
    .join('');
  return `<div class="ix-months"><div class="ix-grid">${chart('Stable releases', bars('releases'), 'releases')}
    ${chart('Publishing repositories', bars('publishers'), 'publishers')}</div>
    <div class="ix-month-info" aria-live="polite">${rows}</div>
    <p>Last 12 complete UTC months · select a month to inspect concentration and change.</p></div>`;
}

function releases(ctx: InsightsContext, total: PeriodMetrics['total'], charts: string) {
  const publisher = total.top && ctx.byId.get(total.top);
  const top = publisher
    ? `<p>${packageLink(publisher)} accounted for ${number(total.peak)} of ${number(total.releases)} releases (${percentage(total.peak, total.releases)}).</p>`
    : '';
  return section(
    'publication',
    'Releases',
    charts +
      '<h3>Selected period · all published GitHub releases</h3>' +
      top +
      metrics([
        ['Median per publisher', total.median],
        ['Mean gap · days', total.meanDays],
        ['Median gap · days', total.medianDays],
        ['Major', total.major],
        ['Minor', total.minor],
        ['Patch', total.patch],
      ]) +
      '<p>Intervals connect consecutive releases in the same repository and period. Version changes compare successive numeric stable tags. Incomplete histories and non-standard tags can leave versions unclassified.</p>',
  );
}

function registryGrowth(ctx: InsightsContext, start: string) {
  const { registry, day } = ctx;
  const { since, through, skipped, monthly } = registry.summary;
  if (!since)
    return section(
      'growth',
      'Registry growth',
      '<p>No Nimble registry history in this build. Repository creation dates are shown separately.</p>',
    );
  const period = growth(registry, start, day);
  const recent = monthly.slice(-12);
  const latest = registry.records
    .filter((e) => inside(e.day, start, day))
    .toReversed()
    .flatMap((e) => e.added.map((p) => [registrationLink(ctx, p), esc(e.day), esc(p.owner || '—')]));
  const renames = (period.changes ?? []).filter((c) => c.from !== c.to);
  return section(
    'growth',
    'Registry growth',
    metrics([
      ['Registered now', period.size],
      ['Net growth', period.net],
      ['Renames', renames.length],
      ['New GitHub owners', period.owners?.length],
    ]) +
      `<p>Nimble registry, ${esc(since)} to ${esc(through)} · first-parent commits, aliases excluded. ${number(skipped)} unreadable snapshots skipped. Dates use the first readable commit, independently of repository creation.</p>` +
      `<div class="ix-grid">${chart(
        'Registry size · month end or latest',
        recent.map((m) => [m.month.slice(5), m.size]),
      )}
      ${chart(
        'Registrations · last 12 months',
        recent.map((m) => [m.month.slice(5), m.added]),
      )}</div>` +
      detail(
        'All months',
        table(
          ['Month', 'Size', 'Added', 'Removed', 'Net'],
          monthly.toReversed().map((m) => [m.month, m.size, m.added, m.removed, m.net]),
          'Find a month',
        ),
      ) +
      (latest.length
        ? detail(
            'Latest registrations in this period',
            table(['Package', 'Registered', 'Owner'], latest.slice(0, 50), 'Find a package'),
          )
        : '') +
      (renames.length
        ? detail(
            'Renames',
            table(
              ['Date', 'From', 'To'],
              renames.map((c) => [esc(c.day), esc(c.from), esc(c.to)]),
            ),
          )
        : ''),
  );
}

function adoption(rows: PeriodMetrics['adoption']) {
  const matrix = table(
    ['Package', 'Used by', 'Unknown', 'Active repos', 'External repos', 'External owners'],
    rows.map(({ pkg: p, data }) => [
      packageLink(p),
      p.dependents.length,
      data.unknown,
      data.active,
      data.external,
      data.owners,
    ]),
    'Find a library',
  );
  return section(
    'adoption',
    'Who uses these libraries?',
    '<p>Direct dependencies in the current catalogue. Active repositories have a default-branch commit in the selected period.</p>' +
      matrix +
      detail(
        'What counts as adoption?',
        '<p>Used by counts packages, including consumers without an identified GitHub repository (Unknown). Active counts exclude archived repositories and the library’s own repository. External repositories belong to other GitHub owners. — means the target repository or owner is unconfirmed.</p>',
      ),
  );
}

function rankings(ctx: InsightsContext, start: string, period: string) {
  const { packages, repos, day, stats, revivals, events } = ctx;
  const since = period === 'all' ? shift(day, -364) : start;
  const changes = (p: AnalyticsPackage) => delta(stats.packages?.[p.id]?.weekly, since, day, 1, true);
  const rows = [
    board('Most adopted · active repos', packages, (p) => p.adoption.active, packageLink),
    board('Most widespread · outside owners', packages, (p) => p.adoption.owners, packageLink),
    board('Core infrastructure · reach', packages, (p) => p.adoption.transitive, packageLink),
    board(
      'Hidden gems · active repos',
      packages.filter((p) => p.stars != null && p.stars < 50),
      (p) => p.adoption.active,
      packageLink,
    ),
    board(
      'Emerging · active repos',
      packages.filter((p) => p.registered && p.registered >= since),
      (p) => p.adoption.active,
      packageLink,
    ),
    board(
      'Most documented · coverage',
      packages,
      (p) => p.coverage,
      packageLink,
      (n) => number(n) + '%',
    ),
    board(
      'No detected dependencies · stars',
      repos.filter((p) => p.hasManifest && p.declaredDirect === 0),
      (p) => p.stars,
      packageLink,
    ),
    board(
      'Most active · commits in a year',
      repos.filter((p) => !p.archived),
      (p) => p.activity.development?.commits365,
      packageLink,
    ),
    board('Fastest growing · net dependents', packages, changes, packageLink),
    board(
      'Rising stars · net gain',
      repos,
      (p) => delta(stats.history[p.activity.repoId]?.points, since, day, 1),
      packageLink,
    ),
    board(
      'Revived after a 90-day break',
      revivedDuring(revivals, since, day),
      (pair) => Date.parse(pair[1]),
      ([p]) => packageLink(p),
      (n) => new Date(n).toISOString().slice(0, 10),
    ),
    board(
      'New releases',
      events.toReversed().filter((r) => r.date >= start),
      (r) => Date.parse(r.date),
      (r) => packageLink(r.pkg) + ' ' + esc(r.tag),
      (n) => new Date(n).toISOString().slice(0, 10),
    ),
  ];
  return section(
    'leaders',
    'Libraries to watch',
    `<div class="ix-grid">${rows.join('')}</div>
    <p>Adoption uses the last 365 days. Hidden gems have fewer than 50 stars. Reach includes indirect dependents, counted once. Growth, emerging and revived rankings start on ${since}. Commit counts use the last collection for each project. Rankings appear only with supporting observations.</p>`,
  );
}

function dashboard(ctx: InsightsContext, metrics: PeriodMetrics, charts: string) {
  const { period, start, total } = metrics;
  const tabs = Object.keys(periods)
    .map(
      (key) =>
        `<a href="${path(key)}"${key === period ? ' aria-current="page"' : ''}>${key === 'all' ? 'All time' : key.toUpperCase()}</a>`,
    )
    .join('');
  const base = period === '90d' ? '' : '/analytics.html';
  const sections = `<nav class="ix-nav" aria-label="Analytics sections">
    <a href="#overview">Overview</a><a href="#growth">Growth</a><a href="#adoption">Adoption</a><a href="#leaders">Rankings</a>
    <a href="${base}#network">Dependencies</a><a href="#publication">Releases</a><a href="/author/">Owners</a>
    <a href="/categories/">Categories</a><a href="/compilers.html">Compilers</a><a href="/weekly/">Weekly</a><a href="/years/">State of Nim</a>
    <a href="${base}#method">Methodology</a></nav>`;
  return `<div class="ix" id="overview">${sections}
    <div class="ix-range"><nav aria-label="Period">${tabs}</nav><span>${period === 'all' ? 'All observations' : start} – ${ctx.day} UTC</span></div>
    ${overview(metrics)}${releases(ctx, total, charts)}${adoption(metrics.adoption)}${registryGrowth(ctx, start)}${rankings(ctx, start, period)}</div>`;
}

export function buildInsights(context: InsightsInput, history?: ReturnType<typeof registryHistory>, saved?: Review) {
  const { stats, day } = context;
  const registry = indexRegistry(history, day);
  const ctx = calculateInsights(context, registry);
  const windows = periodMetrics(ctx);
  const analytics = {
    day,
    coverage: stats.coverage,
    periods: windows.map(({ period, total }) => ({ period, ...total })),
    registry: registry.summary,
    months: ctx.months,
    compilers: ctx.compiler.cohorts,
    builds: ctx.compiler.builds,
  };

  compilePage(ctx.compiler);
  const panels = new Map(ctx.packages.map((p) => [p.id, packageActivity(p, ctx)]));
  const charts = monthlyCharts(ctx);
  const dashboards = Object.fromEntries(
    windows.map((metrics) => [path(metrics.period), dashboard(ctx, metrics, charts)]),
  );
  const categories = groupPages(ctx, false),
    authors = groupPages(ctx, true);
  const annual =
    day.startsWith('2026') || saved
      ? reportData(ctx, '2026-01-01', day < '2027' ? day : '2026-12-31', 2026)
      : undefined;
  const review = annual && reviewData(ctx, annual, saved);
  const reportsContext = { ...ctx, annual, categories: new Set(categories.map((c) => c.name)) };
  return {
    review,
    packages: ctx.packages,
    byId: ctx.byId,
    panels,
    dashboards,
    analytics,
    categories,
    authors,
    weekly: reports(reportsContext, false),
    years: reports(reportsContext, true),
  };
}

export type Insights = ReturnType<typeof buildInsights>;
