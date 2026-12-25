import { esc, packageLink, page } from './site.ts';
import {
  days,
  delta,
  growth,
  releaseStats,
  revivedDuring,
  shift,
  slug,
  type AnalyticsPackage,
} from './insights-data.ts';
import { groupStatistics, reportData, type InsightsContext, type Group } from './insights-model.ts';
import type { Registration } from './insights-registry.ts';
import type { Activity } from './packages.ts';

type ReportContext = InsightsContext & { categories: Set<string>; annual?: ReturnType<typeof reportData> };
type Cell = number | string | null | undefined;
interface Report {
  date: string;
  title: string;
  url: string;
  description: string;
}

const style = '/css/insights.css',
  script = '/js/insights.js';
export const number = (n: Cell) =>
  typeof n === 'number' ? n.toLocaleString('en', { maximumFractionDigits: 1 }) : (n ?? '—');
export const percentage = (a: number, b: number) => (b ? number((100 * a) / b) + '%' : '—');
const signed = (n?: number) => (n != null && n > 0 ? '+' + number(n) : number(n));
const link = (url: string, name: string) => `<a href="${esc(url)}">${esc(name)}</a>`;
const feeds = (path: string) => ' · ' + link(path + '.xml', 'RSS') + ' · ' + link(path + '.atom.xml', 'Atom');
const tagLink = (name: string) => link('/categories/' + slug(name) + '.html', name);
const heading = (name: string, value: string) => `<div><dt>${name}</dt><dd>${value}</dd></div>`;
export const metrics = (units: (readonly [string, Cell])[]) =>
  `<dl class="ix-metrics">${units.map(([name, value]) => heading(name, number(value))).join('')}</dl>`;
export const section = (id: string, title: string, body: string) =>
  `<section class="ix-section"${id ? ` id="${id}"` : ''}><h2>${title}</h2>${body}</section>`;
export const detail = (title: string, body: string) => `<details><summary>${title}</summary>${body}</details>`;
const grid = (blocks: string[]) => `<div class="ix-grid">${blocks.join('')}</div>`;
// A removed package name can later be registered by a different project.
export function registrationLink(ctx: InsightsContext, record: Registration) {
  const pkg = ctx.byId.get(record.name);
  return pkg && ctx.registry.names.get(record.name)?.registration === record ? packageLink(pkg) : esc(record.name);
}

function insightsPage(url: string, title: string, description: string, body: string) {
  page(
    url,
    title,
    description,
    `<article class="ix">
    <a class="back" href="/analytics.html">← Ecosystem</a><h1>${esc(title)}</h1><p>${esc(description)}</p>
    ${body}</article>`,
    { style, script, markdown: url.startsWith('/categories/') },
  );
}

export function table(head: string[], rows: Cell[][], filter = '') {
  if (!rows.length) return '<p>No observations in this period.</p>';
  const toolbar =
    filter && rows.length > 10
      ? `<div class="ix-controls" hidden><input type="search" placeholder="${filter}" aria-label="${filter}">
    <button class="ix-before">← Previous</button><span role="status"></span><button class="ix-after">Next →</button></div>`
      : '';
  return `<div class="ix-table">${toolbar}<div class="ix-scroll" tabindex="0" role="region" aria-label="${head.join(', ')}">
    <table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row) => `<tr>${row.map((v) => `<td>${typeof v === 'string' ? v : number(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div></div>`;
}

export function board<T>(
  title: string,
  items: T[],
  score: (item: T) => number | null | undefined,
  label: (item: NoInfer<T>) => string,
  format: (n: number) => string = number,
) {
  const best = items
    .flatMap((p) => {
      const n = score(p);
      return n != null && n > 0 ? [[p, n] as const] : [];
    })
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  return best.length
    ? `<section class="ix-board"><h3>${title}</h3><ol>${best
        .map(([p, n]) => `<li>${label(p)}<strong>${format(n)}</strong></li>`)
        .join('')}</ol></section>`
    : '';
}

export function chart(
  title: string,
  samples: (readonly [string, number | null, string?])[],
  interactive?: 'releases' | 'publishers',
) {
  if (!samples.length) return '';
  if (samples.length === 1) {
    const [[label, n]] = samples;
    return `<figure class="ix-chart"><figcaption>${title}</figcaption><strong>${number(n)}</strong> · ${esc(label)} · one observation</figure>`;
  }
  const peak = Math.max(1, ...samples.map(([, n]) => n ?? 0));
  return `<figure class="ix-chart"><figcaption>${title}</figcaption>
    <div class="ix-bars${peak >= 1000 ? ' ix-wide' : ''}">${samples
      .map(([label, n, month], i) => {
        const height = n != null && n > 0 ? Math.max(1, (100 * n) / peak) : 0;
        const element = interactive ? 'a' : 'span';
        return `<${element}${interactive ? ` href="#month-${i}" data-month="${esc(month)}" data-${interactive}="${n}"` : ''}><b>${number(n)}</b>
        <svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><rect y="${100 - height}" width="10" height="${height}"><title>${number(n)}</title></rect></svg>
        ${esc(label)}</${element}>`;
      })
      .join('')}</div></figure>`;
}

export function compilePage({ tools, monthly, builds, cohorts }: InsightsContext['compiler']) {
  const labels = ['Nim 0.x', 'Nim 1.x', 'Nim 2.x', 'Other / unknown'];
  const rates = builds.map(({ compiler, jobs, full, compiled, tests }) => [
    esc(compiler),
    jobs,
    full,
    percentage(compiled.passed, compiled.attempted),
    percentage(tests.passed, tests.attempted),
  ]);
  const stack = cohorts
    .map(({ window, total, counts }) => {
      let x = 0;
      return `<h3>${window ? 'Active in ' + window + ' days' : 'All packages'} · ${number(total)} packages · ${percentage(counts[2], total)} require Nim 2.x</h3>
      <svg class="ix-stack" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">${counts
        .map((n, i) => {
          const width = total ? (n / total) * 100 : 0;
          x += width;
          return `<rect x="${x - width}" width="${width}" height="8"><title>${labels[i]} · ${percentage(n, total)}</title></rect>`;
        })
        .join('')}</svg>
      <div class="ix-legend">${labels.map((label, i) => `<span>${label} · ${number(counts[i])}</span>`).join('')}</div>`;
    })
    .join('');
  insightsPage(
    '/compilers.html',
    'Compiler & tooling',
    'Declared requirements across Nim and Nimony projects, and results from tested environments.',
    section(
      '',
      'Minimum Nim version',
      `<p>Simple minimum or exact constraints by package. Active cohorts exclude archived projects and use the latest GitHub commit. Installation statistics are unavailable.</p>${stack}`,
    ) +
      section(
        '',
        'Requirements over time',
        table(
          ['Snapshot', ...labels],
          monthly.map((row) => [esc(row.date), ...row.distribution]),
        ),
      ) +
      section(
        '',
        'Tooling detected in project files',
        metrics(tools) +
          '<p>Markers include nimble.lock, atlas.config and pnak.nif. Projects can use more than one tool. Missing files leave tool support unknown.</p>',
      ) +
      section(
        '',
        'Verified environments',
        table(['Compiler', 'Jobs', 'Full docs', 'Compiled', 'Tests passed'], rates) +
          '<p>Each job counts once per package, commit, compiler and platform. Percentages include only explicit results for the operation.</p>',
      ),
  );
}

const groupLink = (group: Group) => link(group.url, group.name);
export function groupPages(ctx: InsightsContext, owner: boolean) {
  const { stats, day, registry } = ctx;
  const sectionName = owner ? 'author' : 'categories';
  const heading = owner ? 'Repository owners' : 'Categories';
  const groups = groupStatistics(ctx, owner).map(
    ({ group, members, repos, internal, releases, history, related, trend }) => {
      const { name } = group;
      const date = (n: number) => new Date(n).toISOString().slice(0, 10);
      const rankings = grid([
        board('Most adopted · active repositories', members, (p) => p.adoption.active, packageLink),
        board('Most starred', repos, (p) => p.stars, packageLink),
        board(
          'Recently released',
          releases,
          (r) => Date.parse(r.date),
          (r) => packageLink(r.pkg) + ' ' + esc(r.tag),
          date,
        ),
        board('New to Nimble', members, (p) => (p.registered ? Date.parse(p.registered) : null), packageLink, date),
        board(
          'Growing · additional dependents',
          members,
          (p) => delta(stats.packages?.[p.id]?.weekly, shift(day, -6), day, 1, true),
          packageLink,
        ),
      ]);
      const categoryList = board(
        owner ? 'Categories' : 'Common tag combinations',
        [...related],
        (pair) => pair[1].length,
        (pair) => tagLink(pair[0]),
      );
      const metadata = owner
        ? 'Repository account or organization. Metrics cover identified GitHub repositories. Repository ownership can differ from package maintainership.'
        : 'Packages in the ' + name + ' category. Counts include the current catalogue and its Nimony projects.';
      const overview = metrics([
        ['Packages', members.length],
        ['GitHub repositories', repos.length],
        ['Active · 90 days', group.active90],
        ['Active · 365 days', group.active365],
        ['Stars · distinct repos', group.stars],
        ['Outside dependents', group.dependents],
      ]);
      const directory = members
        .toSorted((a, b) => (b.stars ?? -1) - (a.stars ?? -1))
        .map((p) => [packageLink(p), p.stars, p.adoption.active, esc(p.updated || '—')]);
      const subscriptions = ctx.feeds ? feeds('/feed/' + (owner ? 'author/' : 'tag/') + group.slug) : '';
      insightsPage(
        group.url,
        (owner ? '@' : '') + name,
        metadata,
        `<p>${link('/' + sectionName + '/', 'All ' + heading.toLowerCase())}${owner ? '' : ' · ' + link('/?tag=' + encodeURIComponent(name), 'Filter packages')}${subscriptions}</p>` +
          overview +
          rankings +
          categoryList +
          (internal.length && owner
            ? section(
                '',
                'Internal dependencies',
                table(
                  ['Package', 'Requires'],
                  internal.map((pair) => pair.map(packageLink)),
                ),
              )
            : '') +
          (history.length
            ? section('', 'Release history', chart('Published GitHub releases by year with activity', history))
            : '') +
          (trend.length > 1
            ? section(
                '',
                'Category growth',
                table(
                  ['Snapshot', 'Packages'],
                  trend.map(([day, count]) => [esc(day), count]),
                ),
              )
            : '') +
          section(
            '',
            'All packages',
            table(['Package', 'Stars', 'Active repos¹', 'Last commit'], directory, 'Find a package') +
              '<p>¹ Distinct non-archived repositories requiring the package and active in the last year.</p>',
          ),
      );
      return group;
    },
  );
  const owners =
    owner &&
    grid([
      board('Most active · projects in 90 days', groups, (g) => g.active90, groupLink),
      board('Most used · outside dependents', groups, (g) => g.dependents, groupLink),
      board('Transitive influence · outside packages', groups, (g) => g.influence, groupLink),
      board(
        'New owners · first registry appearance',
        groups,
        (g) => (g.firstSeen ? Date.parse(g.firstSeen) : null),
        groupLink,
        (n) => new Date(n).toISOString().slice(0, 10),
      ),
    ]);
  const categoryGrowth = !owner && growth(registry, shift(day, -89), day).tags;
  const trend =
    !owner && categoryGrowth
      ? board(
          'Fastest-growing categories · net additions in 90 days',
          groups,
          (g) => categoryGrowth.get(g.name),
          groupLink,
          signed,
        )
      : '';
  insightsPage(
    '/' + sectionName + '/index.html',
    heading,
    owner
      ? 'Explore repository owners behind Nim packages. An owner may represent an organization or an individual.'
      : 'Browse tags by package count, active repositories and adoption.',
    (owner ? owners : trend) +
      section(
        '',
        'Directory',
        table(
          [owner ? 'Owner' : 'Category', 'Packages', 'Active · 90d', 'Active · 1y', 'Dependents'],
          groups.map((g) => [groupLink(g), g.packages.length, g.active90, g.active365, g.dependents]),
          owner ? 'Find an owner' : 'Find a category',
        ),
      ),
  );
  return groups;
}

function heatmap(development: NonNullable<Activity['development']>, asOf: string) {
  const start = shift(asOf, -364);
  const cells = development.days.filter(([, count]) => count > 0);
  if (!cells.length) return '';
  const shape = cells
    .map(([date, count]) => {
      const index = days(start, date);
      return `<rect x="${Math.floor(index / 7) * 10}" y="${(index % 7) * 10}" width="9" height="9" rx="1.5" opacity="${Math.min(0.4 + 0.15 * count, 1)}"><title>${esc(date)} · ${number(count)}</title></rect>`;
    })
    .join('');
  return `<svg class="ix-calendar" viewBox="0 0 530 70" role="img" aria-label="Commit activity by day, ${esc(start)} to ${esc(asOf)}">${shape}</svg>
    ${detail(
      'Commit counts by active day',
      table(
        ['Date', 'Commits'],
        cells.map(([date, n]) => [esc(date), n]),
      ),
    )}`;
}

export function packageActivity(p: AnalyticsPackage, ctx: InsightsContext) {
  const { releaseByRepo, byId, stats, day, changes, registry } = ctx;
  const { asOf, development: dev, maintenance: m, repoId } = p.activity;
  const releases = releaseByRepo.get(repoId) || [];
  const recent = releases.filter((r) => r.date >= shift(day, -364));
  const history = stats.packages?.[p.id]?.weekly || [];
  const trend = changes.get(p.id) || [];
  const registration = p.unlisted ? undefined : registry.names.get(p.name);
  const name = (id: string) => {
    const project = byId.get(id);
    return project ? packageLink(project) : esc(id);
  };
  const timeline = registration?.history.map((c) => [
    esc(c.day),
    esc(c.from === c.to ? '—' : c.from + ' → ' + c.to),
    esc([...c.added.map((t) => '+' + t), ...c.removed.map((t) => '−' + t)].join(', ') || '—'),
  ]);
  let html = registration ? `<p>Registered in Nimble on ${esc(registration.date)}.</p>` : '';
  if (timeline?.length) html += detail('Registry history', table(['Date', 'Rename', 'Tag changes'], timeline));
  if (dev && asOf) {
    html += section(
      '',
      'Development',
      `<p>Year through ${esc(asOf)} · commits on the default branch and identified GitHub contributors. New contributors are compared to the prior year.</p>` +
        metrics([
          ['Commits · 30d', dev.commits30],
          ['90d', dev.commits90],
          ['365d', dev.commits365],
          ['Active days', dev.days.length || (dev.commits365 === 0 ? 0 : null)],
          ['Contributors', dev.contributors],
          ['New', dev.newContributors],
        ]) +
        heatmap(dev, asOf),
    );
  }
  if (m) {
    html += section(
      '',
      'Maintenance',
      `<p>Year through ${esc(asOf)} · median hours for replies, closes and merges. ${m.sampled ? 'Sampled from the latest 20 records per list.' : ''}</p>` +
        metrics([
          ['Issues opened', m.opened],
          ['Issues closed', m.closed],
          ['First reply · h', m.firstReplyHours],
          ['Issue close · h', m.closeHours],
          ['PR merge · h', m.mergeHours],
          ['PR reply rate', m.replyRate == null ? '—' : percentage(m.replyRate, 1)],
          ['Oldest open · days', m.oldestOpenDays],
        ]),
    );
  }
  if (releases.length) {
    html += section(
      '',
      'Release cadence',
      metrics([
        ['Releases · 365d', recent.length],
        ['Median days apart', releaseStats(recent).medianDays],
        ['Days since last', days(releases[releases.length - 1].date, day)],
        ['Commits since release', dev?.sinceRelease],
      ]),
    );
  }
  const impact = metrics([
    ['Active repos · 365d', p.adoption.active],
    ['Other owners', p.adoption.owners],
    ['All levels · packages', p.adoption.transitive],
  ]);
  const series =
    history.length > 1
      ? detail(
          'Adoption history',
          table(
            ['Date', 'Direct', 'Active', 'Owners', 'Method'],
            history.slice(-52).map(([date, ...values]) => [esc(date), ...values]),
          ),
        )
      : '';
  const changesList = trend.length
    ? detail(
        'Changes in direct consumers',
        table(
          ['Observed', 'Change', 'Consumer'],
          trend
            .toSorted((a, b) => b.date.localeCompare(a.date))
            .slice(0, 40)
            .map((row) => [esc(row.date), row.added ? 'Added' : 'Removed', name(row.id)]),
        ),
      )
    : '';
  html += section('', 'Adoption', impact + series + changesList);
  const docs =
    p.docVersions?.length > 1 && ['full', 'source'].includes(p.docStatus)
      ? ` · ${link(p.docUrl + '#diff', 'Compare API versions')}`
      : '';
  html += section(
    '',
    'Documentation',
    metrics([
      ['Coverage', p.coverage == null ? null : number(p.coverage) + '%'],
      ['Documented symbols', p.coverage == null ? null : p.documented],
      ['Examples', p.examples?.length],
    ]) + `<p>Documentation status · ${esc(p.docStatus || 'unavailable')}${docs}.</p>`,
  );
  return `<div class="ix">${html}</div>`;
}

function reportRanking(ctx: ReportContext, start: string, end: string, year: number | null) {
  const { stats, packages, repos, revivals } = ctx;
  const recovered = revivedDuring(revivals, start, end);
  if (!year && end < ctx.firstObservation && !recovered.length) return '';
  const stars = (p: AnalyticsPackage) => delta(stats.history[p.activity.repoId]?.points, start, end, 1);
  const adoption = (p: AnalyticsPackage) => delta(stats.packages?.[p.id]?.weekly, start, end, 1, true);
  const rows = [
    board('Rising stars · net gain', repos, stars, packageLink, signed),
    board('New consumers · net gain', packages, adoption, packageLink, signed),
    board(
      'Revived · after 90 quiet days',
      recovered,
      (pair) => Date.parse(pair[1]),
      ([p]) => packageLink(p),
      (n) => new Date(n).toISOString().slice(0, 10),
    ),
  ];
  if (year) {
    const archived = Object.entries(stats.archive?.years || {}).flatMap(([id, years]) => {
      const pkg = ctx.repoById.get(Number(id));
      return pkg ? [[pkg, years[year]] as const] : [];
    });
    rows.push(
      board(
        'Star additions · GH Archive',
        archived,
        (pair) => pair[1],
        (pair) => packageLink(pair[0]),
      ),
    );
    const history = packages.map(
      (p) => [p, stats.packages?.[p.id]?.weekly?.findLast((point) => point[0] <= end)] as const,
    );
    rows.push(
      board(
        'Active dependents · last observation',
        history.filter(([, row]) => row && row[0] >= start),
        (pair) => pair[1]?.[2],
        (pair) => packageLink(pair[0]),
      ),
    );
  }
  return rows.some(Boolean) ? grid(rows) : '';
}

function reportBody(ctx: ReportContext, start: string, end: string, year: number | null) {
  const { byId, day } = ctx;
  const {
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
  } = year === 2026 && ctx.annual ? ctx.annual : reportData(ctx, start, end, year);
  const rising = reportRanking(ctx, start, end, year);
  const packageName = (name: string) => {
    const pkg = byId.get(name);
    return pkg ? packageLink(pkg) : esc(name);
  };
  const activity = window.filter((r) => r.kind === 'major');
  const title = year && end < year + '-12-31' ? 'Year to date' : 'In numbers';
  const releases = window
    .toReversed()
    .map((r) => [packageLink(r.pkg), esc(r.tag), esc(r.date), r.prerelease ? 'Preview' : r.kind || 'Stable']);
  let html = section(
    '',
    title,
    metrics([
      ['Registry size', reg.size],
      ['New packages', reg.added?.length],
      ['Removed', reg.removed?.length],
      ['New owners', reg.owners?.length],
      ['Net growth', signed(reg.net)],
      ['Releases', summary.releases],
      ['Publishing repos', summary.publishers],
      ['Nimony observed', nimony.at(-1)?.[2]],
    ]) +
      (previous.size != null
        ? `<p>${year ? 'Prior year' : 'Prior week'} through ${priorEnd} · ${number(previous.size)} registry entries, ${signed(previous.net)} net growth, ${number(previousReleases)} releases.</p>`
        : '') +
      (year && perMonth.length
        ? grid([
            chart(
              'Registry size by month',
              perMonth.map((m) => [m.month.slice(5), m.size]),
            ),
            chart(
              'New packages by month',
              perMonth.map((m) => [m.month.slice(5), m.added]),
            ),
          ])
        : ''),
  );
  if (year && (trend.length || nimony.length))
    html += section(
      '',
      'Compiler requirements',
      grid([
        chart('Nim 2.x minimum · monthly observations', trend),
        chart(
          'Nimony projects · last observation by month',
          Array.from(
            Map.groupBy(nimony, (r) => r[0].slice(5, 7)),
            ([m, rows]) => [m, rows[rows.length - 1][2]],
          ),
        ),
      ]),
    );
  const active = window.length
    ? `<p>${number(publishingOwners.length)} distinct repository owners published releases.</p>`
    : '';
  const highlights = board(
    'Major upgrades',
    activity.toReversed(),
    (r) => Date.parse(r.date),
    (r) => packageLink(r.pkg) + ' ' + esc(r.tag),
    (timestamp) => new Date(timestamp).toISOString().slice(0, 10),
  );
  if (rising || active) html += section('', 'Library activity', active + highlights + rising);
  if (reg.added?.length || reg.removed?.length || reg.changes?.length || nimonyProjects.length) {
    html += section(
      '',
      'Registry changes',
      (nimonyProjects.length
        ? `<h3>Newly observed Nimony projects</h3><p>${nimonyProjects.map(packageLink).join(' · ')}</p>`
        : '') +
        (reg.added?.length
          ? `<h3>New packages</h3><p>${reg.added.map((p) => registrationLink(ctx, p)).join(' · ')}</p>`
          : '') +
        (reg.removed?.length ? `<h3>Removed</h3><p>${reg.removed.map((p) => esc(p.name)).join(' · ')}</p>` : '') +
        (reg.changes || [])
          .filter((c) => c.from !== c.to)
          .map((c) => `<p>${esc(c.from)} → ${packageName(c.to)}</p>`)
          .join('') +
        board(
          'Growing categories · net additions',
          [...(reg.tags || [])],
          (pair) => pair[1],
          ([tag]) => (ctx.categories.has(tag) ? tagLink(tag) : esc(tag)),
          signed,
        ),
    );
  }
  html += section(
    '',
    'Releases',
    (summary.top
      ? `<p>${packageName(summary.top)} published ${number(summary.peak)} releases (${percentage(summary.peak, summary.releases)}). ${number(summary.major)} major upgrades observed.</p>`
      : '') + table(['Package', 'Version', 'Published', 'Channel'], releases, 'Find a release'),
  );
  html += `<p>Reconstructed through ${esc(day)} UTC. Registry changes use readable Nimble commits. Releases cover tracked GitHub projects today, and older publication histories can be incomplete. Growth and adoption require saved observations. — means unavailable.</p>`;
  return {
    html,
    description: [
      reg.added && number(reg.added.length) + ' registrations',
      number(summary.releases) + ' GitHub releases',
      number(summary.publishers) + ' publishing repositories',
    ]
      .filter(Boolean)
      .join(' · '),
  };
}

export function reports(ctx: ReportContext, annual: boolean) {
  const { day, registry, events } = ctx;
  const earliest = [
    registry.summary.since,
    events[0]?.date,
    ...ctx.revivals.map(([, date]) => date),
    day,
    annual && ctx.annual ? '2026-12-31' : '',
  ]
    .filter(Boolean)
    .sort()[0];
  const next = new Date(day).getUTCDay();
  let end = annual ? day : shift(day, -(next || 7));
  const items: Report[] = [];
  const folder = annual ? 'years' : 'weekly',
    label = annual ? 'State of Nim' : 'Nim Weekly';
  // Limit pathological source dates to the years a public registry could cover.
  while ((end >= earliest && end >= '2012-01-01') || !items.length) {
    const year = annual ? Number(end.slice(0, 4)) : null;
    const start = annual ? year + '-01-01' : shift(end, -6);
    const key = year || end;
    const { html, description } = reportBody(ctx, start, end, year);
    const url = `/${folder}/${key}.html`,
      title = label + ' · ' + key;
    const highlights =
      year === 2026 && ctx.annual
        ? '<div class="ix-range"><nav aria-label="State of Nim 2026"><a href="/years/2026-review.html">Highlights</a><a href="/years/2026.html" aria-current="page">Full report</a></nav></div>'
        : '';
    const body = highlights + `<p>${link('/' + folder + '/', 'Archive')} · ${start} – ${end} UTC</p>` + html;
    insightsPage(url, title, description, body);
    items.push({ date: end, title, url, description });
    end = shift(start, -1);
  }
  const years = Map.groupBy(items, (item) => item.date.slice(0, 4));
  const list = (rows: Report[]) =>
    rows
      .map(
        (item) =>
          `<li>${link(item.url, item.title)}<span>${item.url === '/years/2026.html' && ctx.annual ? link('/years/2026-review.html', 'Explore highlights →') + ' · ' : ''}${esc(item.description)}</span></li>`,
      )
      .join('');
  const subscriptions = ctx.feeds && !annual ? feeds('/feed/weekly') : '';
  insightsPage(
    '/' + folder + '/index.html',
    label,
    annual ? 'The Nim ecosystem, year by year.' : 'Weekly reports for completed UTC weeks, Monday through Sunday.',
    `<p>${annual ? link('/weekly/', 'Nim Weekly') : link('/years/', 'State of Nim')}${subscriptions}</p>` +
      (annual
        ? `<ul class="ix-reports">${list(items)}</ul>`
        : Array.from(years, ([year, rows]) => section('', year, `<ul class="ix-reports">${list(rows)}</ul>`)).join('')),
  );
  return items;
}
