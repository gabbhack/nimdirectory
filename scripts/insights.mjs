import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { esc, packageLink } from './site.mjs';
import { consumers } from './history.mjs';
import { active, compilers, delta, dependencyChanges, growth, impact, indexRegistry, inside,
  normal, releaseEvents, releaseStats, repositories, revivalDates, revivedDuring, shift, sum, unique } from './insights-data.mjs';
import { board, chart, compilePage, detail, groupPages, insightsPage, metrics, number, packageActivity,
  percentage, registrationLink, reports, section, table } from './insights-pages.mjs';
export { slug, ownerKey } from './insights-data.mjs';

const periods = { '7d': 7, '30d': 30, '90d': 90, '1y': 365, all: null };
const path = period => period === '90d' ? '/analytics.html' : '/analytics/' + period + '.html';

function totals(ctx, start, end) {
  const { repos, packages, registry, events } = ctx;
  const eligible = repos.filter(p => active(p, start, end));
  const reg = growth(registry, start, end);
  return {
    packages: packages.length, repositories: repos.length, nimony: packages.filter(p => p.nimony).length,
    archived: repos.filter(p => p.archived).length, active: eligible.length,
    created: repos.filter(p => inside(p.activity.created, start, end)).length,
    owners: unique(eligible.map(p => normal(p.owner)).filter(Boolean)).length,
    dependencies: sum(packages.map(p => p.dependents.length)),
    added: reg.added?.length ?? null, removed: reg.removed?.length ?? null,
    ...releaseStats(events.filter(r => inside(r.date, start, end))),
  };
}

function overview(total, previous) {
  const fields = [['Active repos', 'active'], ['Active owners', 'owners'], ['New packages', 'added'], ['Removed', 'removed'],
    ['Releases', 'releases'], ['Publishing repos', 'publishers'], ['Stable', 'stable'], ['Pre-releases', 'prerelease']];
  const cards = fields.map(([label, key]) => {
    const n = total[key], prior = previous?.[key];
    const change = prior == null || n == null ? null : n - prior;
    const sign = change > 0 ? '+' : '';
    const caption = change != null ?
      `<small>${sign}${number(change)} vs ${number(prior)}${prior ? ' (' + sign + percentage(change, prior) + ')' : ''}</small>` :
      `<small>${key === 'active' ? percentage(total.active, total.repositories) + ' of GitHub repos' : key === 'owners' ? 'Unique GitHub accounts' : 'No prior comparison'}</small>`;
    return `<div><dt>${label}</dt><dd>${number(n)}</dd>${caption}</div>`;
  }).join('');
  return `<dl class="ix-overview">${cards}</dl>
    <p>Current catalogue · ${number(total.packages)} packages · ${number(total.nimony)} Nimony · ${number(total.dependencies)} dependency links · ${number(total.archived)} archived GitHub repositories · ${number(total.created)} repositories created in this period.</p>`;
}

function monthlyReleases(events, day) {
  const groups = Map.groupBy(events.filter(r => !r.prerelease), r => r.date.slice(0, 7));
  const months = [];
  let date = day.slice(0, 7) + '-01';
  for (let i = 0; i < 12; i++) {
    const month = shift(date, -1).slice(0, 7);
    months.unshift({ month, ...releaseStats(groups.get(month) || []) });
    date = month + '-01';
  }
  return months;
}

function monthlyCharts({ months, byId }) {
  const bars = key => months.map(row => [new Date(row.month + '-01').toLocaleString('en', { month: 'short', timeZone: 'UTC' }), row[key]]);
  const rows = months.map((row, i) => {
    const top = row.top ? `${packageLink(byId.get(row.top))} · ${number(row.peak)} (${percentage(row.peak, row.releases)})` : '—';
    function change(key) {
      const prior = months[i - 1][key];
      const diff = row[key] - prior;
      return (diff > 0 ? '+' : '') + (prior ? percentage(diff, prior) : number(diff));
    }
    const previous = i ? `${change('releases')} releases · ${change('publishers')} publishers vs prior month` : 'First month shown';
    return `<div id="month-${i}"><strong>${row.month}</strong><span>Largest share · ${top}</span>
      <span>Median · ${number(row.median)} per publisher</span><span>${previous}</span></div>`;
  }).join('');
  return `<div class="ix-months"><div class="ix-grid">${chart('Stable releases', bars('releases'), true)}
    ${chart('Publishing repositories', bars('publishers'), true)}</div>
    <div class="ix-month-info" aria-live="polite">${rows}</div>
    <p>Last 12 complete UTC months · select a month to inspect concentration and change.</p></div>`;
}

function releases(ctx, total) {
  const top = total.top ? `<p>${packageLink(ctx.byId.get(total.top))} accounted for ${number(total.peak)} of ${number(total.releases)} releases (${percentage(total.peak, total.releases)}).</p>` : '';
  return section('publication', 'Releases', monthlyCharts(ctx) +
    '<h3>Selected period · all published GitHub releases</h3>' + top +
    metrics([['Median per publisher', total.median], ['Mean gap · days', total.meanDays], ['Median gap · days', total.medianDays],
      ['Major', total.major], ['Minor', total.minor], ['Patch', total.patch]]) +
    '<p>Intervals connect consecutive releases in the same repository and period. Version changes compare successive numeric stable tags. Incomplete histories and non-standard tags can leave versions unclassified.</p>');
}

function registryGrowth(ctx, start) {
  const { registry, day } = ctx;
  const { since, through, skipped, monthly } = registry.summary;
  if (!since) return section('growth', 'Registry growth', '<p>No Nimble registry history in this build. Repository creation dates are shown separately.</p>');
  const period = growth(registry, start, day);
  const recent = monthly.slice(-12);
  const latest = registry.records.filter(e => inside(e.day, start, day)).toReversed().flatMap(e =>
    e.added.map(p => [registrationLink(ctx, p), esc(e.day), esc(p.owner || '—')]));
  const renames = period.changes.filter(c => c.from !== c.to);
  return section('growth', 'Registry growth',
    metrics([['Registered now', period.size], ['Net growth', period.net], ['Renames', renames.length], ['New GitHub owners', period.owners.length]]) +
    `<p>Nimble registry, ${esc(since)} to ${esc(through)} · first-parent commits, aliases excluded. ${number(skipped)} unreadable snapshots skipped. Dates use the first readable commit, independently of repository creation.</p>` +
    `<div class="ix-grid">${chart('Registry size · month end or latest', recent.map(m => [m.month.slice(5), m.size]))}
      ${chart('Registrations · last 12 months', recent.map(m => [m.month.slice(5), m.added]))}</div>` +
    detail('All months', table(['Month', 'Size', 'Added', 'Removed', 'Net'], monthly.toReversed().map(m => [m.month, m.size, m.added, m.removed, m.net]), 'Find a month')) +
    (latest.length ? detail('Latest registrations in this period', table(['Package', 'Registered', 'Owner'], latest.slice(0, 50), 'Find a package')) : '') +
    (renames.length ? detail('Renames', table(['Date', 'From', 'To'], renames.map(c => [esc(c.day), esc(c.from), esc(c.to)]))) : ''));
}

function adoption(ctx, start) {
  const { packages, byId, day } = ctx;
  const rows = packages.filter(p => p.dependents.length).map(p => [p, consumers(p, byId, start, day)])
    .sort(([p, a], [q, b]) => b.active - a.active || b.owners - a.owners || p.id.localeCompare(q.id, 'en'));
  const matrix = table(['Package', 'Used by', 'Unknown', 'Active repos', 'External repos', 'External owners'],
    rows.map(([p, data]) => [packageLink(p), p.dependents.length, data.unknown, data.active, data.external, data.owners]), 'Find a library');
  return section('adoption', 'Who uses these libraries?',
    '<p>Direct dependencies in the current catalogue. Active repositories have a default-branch commit in the selected period.</p>' + matrix +
    detail('What counts as adoption?', '<p>Used by counts packages, including consumers without an identified GitHub repository (Unknown). Active counts exclude archived repositories and the library’s own repository. External repositories belong to other GitHub owners. — means the target repository or owner is unconfirmed.</p>'));
}

function rankings(ctx, start, period) {
  const { packages, repos, day, stats, revivals, events } = ctx;
  const since = period === 'all' ? shift(day, -364) : start;
  const changes = p => delta(stats.packages[p.id]?.weekly, since, day, 1, true);
  const rows = [
    board('Most adopted · active repos', packages, p => p.adoption.active),
    board('Most widespread · outside owners', packages, p => p.adoption.owners),
    board('Core infrastructure · reach', packages, p => p.adoption.transitive),
    board('Hidden gems · active repos', packages.filter(p => p.stars >= 0 && p.stars < 50), p => p.adoption.active),
    board('Emerging · active repos', packages.filter(p => p.registered >= since), p => p.adoption.active),
    board('Most documented · coverage', packages, p => p.coverage, packageLink, n => number(n) + '%'),
    board('No detected dependencies · stars', repos.filter(p => p.hasManifest &&
      p.dependencies.every(d => d.id === 'nim' || /^nim(?:$|[\s<>=#@~^])/i.test(d.text))), p => p.stars),
    board('Most active · commits in a year', repos.filter(p => !p.archived), p => p.activity.development?.commits365),
    board('Fastest growing · net dependents', packages, changes),
    board('Rising stars · net gain', repos, p => delta(stats.history[p.activity.repoId]?.points, since, day, 1)),
    board('Revived after a 90-day break', revivedDuring(revivals, since, day), pair => Date.parse(pair[1]),
      ([p]) => packageLink(p), n => new Date(n).toISOString().slice(0, 10)),
    board('New releases', events.toReversed().filter(r => r.date >= start), r => Date.parse(r.date),
      r => packageLink(r.pkg) + ' ' + esc(r.tag), n => new Date(n).toISOString().slice(0, 10)),
  ];
  return section('leaders', 'Libraries to watch', `<div class="ix-grid">${rows.join('')}</div>
    <p>Adoption uses the last 365 days. Hidden gems have fewer than 50 stars. Reach includes indirect dependents, counted once. Growth, emerging and revived rankings start on ${since}. Commit counts use the last collection for each project. Rankings appear only with supporting observations.</p>`);
}

function dashboard(ctx, period, start, total, previous) {
  const tabs = Object.keys(periods).map(key =>
    `<a href="${path(key)}"${key === period ? ' aria-current="page"' : ''}>${key === 'all' ? 'All time' : key.toUpperCase()}</a>`).join('');
  const base = period === '90d' ? '' : '/analytics.html';
  const sections = `<nav class="ix-nav" aria-label="Analytics sections">
    <a href="#overview">Overview</a><a href="#growth">Growth</a><a href="#adoption">Adoption</a><a href="#leaders">Rankings</a>
    <a href="${base}#network">Dependencies</a><a href="#publication">Releases</a><a href="/author/">Owners</a>
    <a href="/categories/">Categories</a><a href="/compilers.html">Compilers</a><a href="/weekly/">Weekly</a><a href="/years/">State of Nim</a>
    <a href="${base}#method">Methodology</a></nav>`;
  return `<div class="ix" id="overview">${sections}
    <div class="ix-range"><nav aria-label="Period">${tabs}</nav><span>${period === 'all' ? 'All observations' : start} – ${ctx.day} UTC</span></div>
    ${overview(total, previous)}${releases(ctx, total)}${adoption(ctx, start)}${registryGrowth(ctx, start)}${rankings(ctx, start, period)}</div>`;
}

export function buildInsights(context) {
  const { packages, byId, stats, day } = context;
  const file = process.env.NIMDIR_REGISTRY_HISTORY;
  const registry = indexRegistry(file ? JSON.parse(readFileSync(file, 'utf8')) : undefined, day);
  const repos = repositories(packages);
  const events = releaseEvents(repos, stats, day);
  const months = monthlyReleases(events, day);
  const impacts = new Map(packages.map(p => [p.id, impact(p, byId)]));
  const ctx = { ...context, repos, events, months, registry, impacts, changes: dependencyChanges(stats),
    releaseByRepo: Map.groupBy(events, r => r.pkg.activity.repoId), repoById: new Map(repos.map(p => [p.activity.repoId, p])),
    revivals: repos.flatMap(p => revivalDates(p).map(date => [p, date])),
    firstObservation: [stats.registry?.[0]?.[0], ...Object.values(stats.history).map(h => h.points?.[0]?.[0])].filter(Boolean).sort()[0] || day,
  };
  for (const p of packages) {
    p.registered = p.unlisted ? null : registry.names.get(p.name)?.date || null;
    p.adoption = { active: p.activeDependents, external: p.externalDependents,
      owners: p.externalOwners, transitive: impacts.get(p.id).size };
    p.insightsHtml = packageActivity(p, ctx);
  }
  for (const dir of ['author', 'categories', 'analytics', 'weekly', 'years']) {
    rmSync('public/' + dir, { recursive: true, force: true });
  }
  const categories = groupPages(ctx, false), authors = groupPages(ctx, true);
  ctx.categories = new Set(categories.map(c => c.name));
  const analytics = { day, coverage: stats.coverage, periods: [], registry: registry.summary, months, compilers: compilers(packages, day) };
  compilePage(ctx, analytics.compilers);
  for (const [period, length] of Object.entries(periods)) {
    const start = length ? shift(day, 1 - length) : '0001-01-01';
    const total = totals(ctx, start, day);
    analytics.periods.push({ period, ...total });
    const previous = length && totals(ctx, shift(start, -length), shift(start, -1));
    // Last commit cannot reconstruct historical activity for repositories that have newer commits.
    if (previous) {
      delete previous.active;
      delete previous.owners;
    }
    const html = dashboard(ctx, period, start, total, previous);
    if (period === '90d') writeFileSync('.cache/insights.html', html);
    else insightsPage(path(period), 'The Nim ecosystem', 'Registry growth, repository activity, releases and adoption.', html, '/previews/analytics.jpg');
  }
  return { analytics, categories, authors, weekly: reports(ctx, false), years: reports(ctx, true) };
}
