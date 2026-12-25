import { DomUtils, parseDocument } from 'htmlparser2';
import { bar, columns, crown, key, months, network, total } from './review-charts.ts';
import { shift } from './insights-data.ts';
import { number, percentage } from './insights-pages.ts';
import { esc, page, write } from './site.ts';
import type { Review } from './review-model.ts';
import { renderMedia } from './review-media.ts';

const path = '/years/2026-review';
const title = 'State of Nim 2026';
const date = (day: string) =>
  new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const display = (id: string) => id.split('~').at(-1) ?? id;

function chapters(r: Review, live: ReadonlySet<string>) {
  const pkg = (id: string, label = display(id)) =>
    live.has(id) ? `<a href="/pkg/${esc(id)}.html">${esc(label)}</a>` : esc(label);
  const items: { id: string; label: string; headline: string; html: string; graphic: string; description: string }[] =
    [];
  const csv = ['topic,metric,period_or_package,value'];
  function add(
    id: string,
    label: string,
    headline: string,
    body: string,
    more: string,
    caption: string,
    chart: string,
    note: string,
  ) {
    const graphic = `<figure class="rv-chart"><figcaption>${caption}</figcaption>${chart}<div class="rv-note">${note}</div></figure>`;
    const html = `<section class="rv-story" id="${id}"><div><h2>${esc(headline)}</h2><p>${body}</p><p>${more}</p></div>${graphic}</section>`;
    const description = headline + '. ' + DomUtils.textContent(parseDocument(body));
    items.push({ id, label, headline, html, graphic, description });
  }
  function paired(label: string, rows: Review['releases'], color: string) {
    for (const year of [0, 1] as const)
      rows.forEach((row, i) =>
        csv.push(`${label},count,${2025 + year}-${String(i + 1).padStart(2, '0')},${row[year]}`),
      );
    return columns(rows, color);
  }
  const { streak: s, registry, leaders, cohorts, reach, direct, commits } = r;
  const end = r.closed ? '2026-12-31' : r.day;
  const cutoff = r.closed ? 'Full calendar years.' : `Both years run through ${date(end)}. `;
  add(
    'releases',
    'Releases',
    s && s.days > 1 ? `${s.days} days in a row` : 'GitHub releases',
    s && s.days === 1
      ? `The busiest day was ${date(s.peak)}, with ${number(s.most)} ${s.most === 1 ? 'release' : 'releases'}.`
      : s
        ? `Projects shipped at least one release every day from ${date(s.start)} through ${date(s.end)}. The busiest day was ${date(s.peak)}, with ${number(s.most)} releases.`
        : 'No GitHub releases were recorded in this period.',
    leaders.length
      ? `Most releases · ${leaders.map((l) => pkg(l.id) + '&nbsp;(' + number(l.releases) + ')').join(', ')}`
      : '',
    'GitHub releases by month',
    paired('releases', r.releases, 'blue'),
    `Includes prereleases. ${cutoff}`,
  );

  if (registry) {
    const added = total(registry.months, 1);
    const net = added - registry.removed,
      start = registry.size - net;
    const peak = registry.months.reduce((best, row, i) => (row[1] > registry.months[best][1] ? i : best), 0);
    add(
      'registry',
      'Registry',
      start > 0 && net
        ? `Nimble ${net > 0 ? 'grew' : 'shrank'} by ${percentage(Math.abs(net), start)}`
        : 'Nimble registrations',
      `Nimble started the year with ${number(start)} packages. After ${number(added)} registrations and ${number(registry.removed)} removals, the registry held ${number(registry.size)} packages on ${date(end)}.`,
      added
        ? `${months[peak]} led with ${registry.months[peak][1]} registrations. <a href="/analytics.html#growth">Explore registry history →</a>`
        : '',
      'New registrations by month',
      paired('registry', registry.months, 'green'),
      `${cutoff} Aliases and renames are excluded.`,
    );
    csv.push(`registry,removals,2026,${registry.removed}`, `registry,size,${end},${registry.size}`);
  } else
    add(
      'registry',
      'Registry',
      'Nimble registrations',
      'Registry history is unavailable for this snapshot.',
      '<a href="/years/2026.html">Full report →</a>',
      'New registrations by month',
      '',
      'No registration dates available.',
    );

  const cohort = cohorts.find((c) => c.year === 2026);
  const all = r.older.length + r.unknown.length + r.recent.length + r.outside.length;
  const versionBars = cohorts.map((c) => {
    csv.push(`requirements,listed,${c.year},${c.total}`, `requirements,nim_2,${c.year},${c.two}`);
    return bar(
      String(c.year),
      percentage(c.two, c.total),
      (100 * c.two) / c.total,
      c.year === 2026 ? 'green' : 'blue',
      `${c.two} of ${c.total} require Nim 2.x`,
    );
  });
  add(
    'versions',
    'Nim 2.x',
    cohort && cohort.two > cohort.total / 2 ? 'Most new packages require Nim 2.x' : 'Nim 2.x requirements',
    (cohort
      ? `Of the ${number(cohort.total)} packages registered in 2026 and still listed, ${number(cohort.two)} specify Nim 2.x as the minimum or exact version. `
      : '') +
      `Across the directory, ${number(r.two)} of ${number(all)} packages (${percentage(r.two, all)}) declare this requirement.`,
    '<a href="/compilers.html">Explore compiler requirements →</a>',
    'Nim 2.x requirements by registration year',
    versionBars.join(''),
    cohorts.length
      ? 'Based on manifests in the snapshot. Build results are tracked separately.'
      : 'Registration dates unavailable.',
  );

  const top = reach[0];
  const bars = reach.map((p) => {
    const indirect = p.reach - p.direct;
    csv.push(`dependencies,direct,${p.id},${p.direct}`, `dependencies,indirect_only,${p.id},${indirect}`);
    return bar(
      pkg(p.id),
      number(p.reach),
      (100 * p.direct) / top.reach,
      'blue',
      `${p.direct} direct, ${indirect} indirect only`,
      (100 * indirect) / top.reach,
    );
  });
  add(
    'dependencies',
    'Dependencies',
    top && top.reach > 1 ? `${number(top.reach)} packages rely on ${display(top.id)}` : 'Dependency reach',
    top && top.reach === 1
      ? `One package depends on ${pkg(top.id)}.`
      : top
        ? `${number(top.direct)} packages list ${pkg(top.id)} directly. Another ${number(top.reach - top.direct)} depend on it through other libraries.`
        : 'No resolved dependency links were recorded.',
    direct && direct.direct > 1 ? `${pkg(direct.id)} leads in direct use with ${number(direct.direct)} packages.` : '',
    'Packages that depend on each library',
    `<div class="rv-key">${key('blue', 'Directly')}${key('gold', 'Indirectly only')}</div>` + bars.join(''),
    'Each dependent counts once per library. Compiler requirements are excluded.',
  );

  const max = Math.max(1, ...commits.flatMap((c) => [c.recent / 30, c.previous / 60]));
  const compiler = (id: string) => (id === 'nim' ? 'Nim' : 'Nimony');
  const rates = ([60, 30] as const).flatMap((days) =>
    commits.map((c) => {
      const count = days === 60 ? c.previous : c.recent;
      const end = days === 60 ? shift(c.day, -30) : c.day;
      const range = `${shift(end, 1 - days)}/${end}`;
      csv.push(`compilers,${c.id}_commits,${range},${count}`);
      return bar(
        compiler(c.id) + ' · ' + days + 'd',
        (count / days).toFixed(1),
        (100 * count) / days / max,
        c.id === 'nim' ? 'blue' : 'green',
        range + ' · ' + count + ' commits',
      );
    }),
  );
  add(
    'compilers',
    'Compilers',
    commits.length === 2 && commits.every((c) => 2 * c.recent > c.previous)
      ? 'Compiler activity picked up'
      : 'Compiler activity',
    commits
      .map(
        (c) =>
          `${pkg(c.id, compiler(c.id))} recorded ${number(c.recent)} default-branch commits in the 30 days ending ${date(c.day)}.`,
      )
      .join(' ') || 'No comparable commit samples are available.',
    'The chart compares the latest 30 days with the preceding 60 days for each compiler.',
    'Average commits per day',
    rates.join(''),
    [
      ...new Set(
        commits.map(
          (c) =>
            `60d covers ${date(shift(c.day, -89))} – ${date(shift(c.day, -30))}. 30d covers ${date(shift(c.day, -29))} – ${date(c.day)}.`,
        ),
      ),
    ].join(' '),
  );

  const { owners, internal, html } = network(r);
  csv.push(
    `nimony,projects,${r.day},${r.outside.length}`,
    `nimony,resolved,${r.day},${r.edges.length}`,
    `nimony,unresolved,${r.day},${r.unresolved}`,
  );
  for (const [a, b] of r.edges) csv.push(`nimony,${a},${b},1`);
  add(
    'nimony',
    'Nimony',
    `${r.outside.length} ${r.outside.length === 1 ? 'project' : 'projects'}, ${owners} ${owners === 1 ? 'owner' : 'owners'}`,
    (internal && internal === r.edges.length
      ? `All ${internal} resolved dependencies link projects under the same owner.`
      : `${internal} of ${r.edges.length} resolved dependencies link projects under the same owner.`) +
      (r.unresolved
        ? ` The directory could not resolve ${r.unresolved} other ${r.unresolved === 1 ? 'reference' : 'references'}.`
        : ''),
    'These projects declare Nimony support. <a href="/nimony/">Browse projects →</a>',
    'Inside the Nimony ecosystem',
    html,
    'Each dot represents a project. Arcs show direct dependencies within each group.',
  );
  return { items, csv: csv.join('\r\n') + '\r\n' };
}

export async function buildReview(r: Review, live: ReadonlySet<string>) {
  const { items, csv } = chapters(r, live);
  write('/review-2026.json', r);
  write(path + '.csv', csv);
  const packages = r.older.length + r.recent.length + r.unknown.length + r.outside.length;
  const period = r.closed ? 'Jan 1 – Dec 31, 2026 UTC' : `Year to date · Jan 1 – ${date(r.day)}, 2026 UTC`;
  const released = number(total(r.releases, 1));
  const milestone = r.registry?.milestone;
  const lead = `${milestone ? 'Nimble reached 3,000 packages on ' + date(milestone) + '. ' : ''}Projects in the directory published ${released} GitHub releases, compared with ${number(total(r.releases, 0))} over the same period in 2025.`;
  const mosaic = crown(r, live);
  const fact = (color: string, n: number, label: string) => (n ? key(color, `<b>${number(n)}</b> ${label}`) : '');
  const hero = `<div class="rv-hero"><div>
    <div class="rv-period">${period}</div>
    <h1>State of Nim <span>2026</span></h1>
    <p>${lead}</p>
    <div class="rv-facts">${fact('gold', r.older.length, 'registered before 2026')}${fact('blue', r.recent.length, 'registered in 2026')}
    ${fact('past', r.unknown.length, 'registration date unknown')}${fact('green', r.outside.length, '<a href="/nimony/">Nimony outside Nimble</a>')}</div>
    </div><figure>${mosaic}<figcaption>${number(packages)} packages · one per square</figcaption></figure></div>`;
  const method = `<p>Calendar totals use UTC dates and compare the same span of each year. GitHub releases count once per repository and tag, including prereleases. History can be incomplete. ${number(r.publishers)} repositories published releases in this period.</p>
    <p>The crown, dependencies and compiler requirements reflect the <a href="/review-2026.json">${date(r.day)}, 2026 snapshot</a>. Registration dates come from the <a href="https://github.com/nim-lang/packages">Nimble registry</a>. Declared requirements alone cannot establish build compatibility.</p>`;
  const cards = [];
  for (const chapter of [undefined, ...items]) {
    const id = chapter?.id ?? 'highlights';
    const url = chapter ? path + '/' + id + '.html' : path + '.html';
    const image = path + '/' + id + '.png';
    const heading = chapter ? chapter.label + ' · ' + title : title;
    const description = chapter?.description ?? lead;
    const tabs = items
      .map(
        (t) =>
          `<a href="${path}/${t.id}.html#stories" data-topic="${t.id}"${(chapter ?? items[0]) === t ? ' aria-current="page"' : ''}>${t.label}</a>`,
      )
      .join('');
    const content = `<article class="ix rv">
      <div class="ix-range"><a href="/years/">← All years</a>
      <nav aria-label="State of Nim 2026"><a href="${path}.html" aria-current="page">Highlights</a><a href="/years/2026.html">Full report</a></nav></div>
      ${hero}<nav class="rv-topics" id="stories" aria-label="Explore the year">${tabs}</nav>
      ${(chapter ?? items[0]).html}
      <div class="rv-links"><details><summary>Data sources and methodology</summary>${method}</details>
      <div>Download <a href="${path}.pdf">PDF</a> · <a href="${path}.csv" download>CSV</a></div></div></article>`;
    page(url, heading, description, content, {
      style: '/css/insights.css',
      head: '<link rel="stylesheet" href="/css/review.css">',
      script: '/js/review.js',
      image: {
        path: image,
        alt: chapter
          ? `${heading}. ${chapter.headline}. ${period}.`
          : `${title}. A crown of ${number(packages)} packages. ${released} GitHub releases. ${period}.`,
      },
    });
    cards.push({
      image,
      topic: chapter?.label,
      headline: chapter?.headline ?? title,
      graphic: chapter?.graphic ?? mosaic,
    });
  }
  await renderMedia({
    cards,
    period,
    hero,
    items,
    method,
    packages: number(packages),
    released,
    nimony: r.outside.length,
  });
}
