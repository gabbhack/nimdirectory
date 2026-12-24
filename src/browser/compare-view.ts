import { maxPackages, selectedPackages, saveSelection } from './compare.ts';
import { footprint, metrics, trend, type GraphNode, type Series } from './compare-data.ts';
import { compatibility, identifier, nimVersion } from './discover-search.ts';
import { copyContext } from './context.ts';
import { nimCode } from './nim-code.ts';

interface Details {
  id: string;
  version?: string;
  stable?: string;
  prerelease?: string;
  nimRequirement?: string;
  nimony?: boolean;
  kind?: string;
  license?: string;
  updated?: string;
  stars: number | null;
  forks: number | null;
  active?: number;
  external?: number | null;
  owners?: number | null;
  coverage?: number;
  docs: 'full' | 'source' | 'external' | 'failed' | 'unavailable';
  examples: { id: string; code: string }[];
  releases365?: number | null;
  commits30?: number;
  commits90?: number;
}
interface Statistics {
  points: Series['points'];
  monthly: Series['monthly'];
  weekly: [string, number | null, number | null][];
  package?: { weekly: Series['weekly'] };
  development: Series['development'];
}
interface Comparison extends Details, Series {
  deps: ReturnType<typeof footprint>;
  impact: ReturnType<typeof footprint>;
}

const $ = (id: string) => document.getElementById('compare-' + id)!;
function control<T extends HTMLElement>(id: string, type: new () => T) {
  const element = $(id);
  if (!(element instanceof type)) throw Error('Missing comparison control: ' + id);
  return element;
}
const metric = control('metric', HTMLSelectElement),
  period = control('period', HTMLSelectElement);
const direction = control('direction', HTMLSelectElement),
  status = $('status');
const input = control('name', HTMLInputElement),
  nim = control('nim', HTMLInputElement),
  task = control('task', HTMLInputElement);
const params = new URLSearchParams(location.search);
const graph = new Map<string, GraphNode>(),
  data = new Map<string, Comparison>();
const releases = new Map<string, Promise<string[]>>();
let day: string,
  ids: string[] = [],
  selected: Comparison[] = [];
const esc = (value: unknown) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const label = (id: string) => esc(graph.get(id)!.label);
const link = (id: string) => `<a href="/pkg/${encodeURIComponent(id)}.html">${label(id)}</a>`;
const number = (n?: number | null) => (n != null && Number.isFinite(n) ? n.toLocaleString('en') : '—');

const api = (id: string) => '/api/v1/packages/' + encodeURIComponent(id) + '/';

function isMetric(key: string): key is keyof typeof metrics {
  return Object.hasOwn(metrics, key);
}

async function chart() {
  const key = metric.value;
  if (!isMetric(key)) return;
  if (key === 'releases') {
    const current = selected;
    $('chart').textContent = 'Loading releases…';
    try {
      await Promise.all(
        current.map(async (p) => {
          if (!releases.has(p.id)) {
            releases.set(
              p.id,
              get<{ releases: { date: string }[] }>(api(p.id) + 'versions.json').then((data) =>
                data.releases.map((r) => r.date),
              ),
            );
          }
          p.releases = await releases.get(p.id)!;
        }),
      );
    } catch {
      if (current === selected && metric.value === key)
        $('chart').textContent = 'Could not load releases. Reload to retry.';
      return;
    }
    if (current !== selected || metric.value !== key) return;
  }
  const [title, note] = metrics[key];
  const monthly = key === 'downloads' && period.value !== '1y' && selected.some((p) => p.monthly.length);
  const rows = selected.map((p) => trend(p, key, period.value, day, monthly));
  const points = rows.flat();
  const dates = [...new Set(points.map(([date]) => date))].sort();
  const first = dates[0],
    last = dates.at(-1)!;
  const values = points.map(([, n]) => n);
  const low = Math.min(0, ...values),
    high = Math.max(1, ...values);
  const legend = rows
    .map((row, i) => {
      const sample = row.at(-1);
      const value = sample
        ? `<strong>${number(sample[1])}</strong> <small>${esc(sample[0])}</small>`
        : '<small>No data</small>';
      return `<li class="compare-series-${i}">${link(selected[i].id)} ${value}</li>`;
    })
    .join('');
  let plot = '';
  if (!dates.length) {
    plot = '<p>No observations for this metric and period.</p>';
  } else if (dates.length === 1) {
    plot =
      `<p>One observation date · ${esc(first)}</p>` +
      rows
        .map(
          (row, i) =>
            `<div class="compare-bar compare-series-${i}">${link(selected[i].id)}
        <svg viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true"><rect width="${row.length ? (100 * row[0][1]) / high : 0}" height="1"/></svg>
        <strong>${row.length ? number(row[0][1]) : 'No data'}</strong></div>`,
        )
        .join('');
  } else {
    const width = Math.max(260, $('chart').clientWidth - 68),
      height = 190;
    const x = (date: string) =>
      5 + ((width - 10) * (Date.parse(date) - Date.parse(first))) / (Date.parse(last) - Date.parse(first));
    const y = (n: number) => 5 + ((height - 10) * (high - n)) / (high - low);
    const weekly = ['dependents', 'active', 'issues', 'contributors', 'commits'].includes(key);
    const lines = rows.map((row, i) => {
      let path = '',
        dots = '';
      for (const [j, [date, n, method]] of row.entries()) {
        const previous = row[j - 1];
        const gap = previous && (Date.parse(date) - Date.parse(previous[0])) / 86400000;
        const joined = previous && previous[2] === method && gap <= (date.length === 7 ? 31 : weekly ? 7 : 1);
        const cx = x(date).toFixed(2),
          cy = y(n).toFixed(2);
        path += `${joined ? 'L' : 'M'}${cx} ${cy}`;
        dots += `<circle cx="${cx}" cy="${cy}" r="${row.length > 80 ? 2 : 4}"><title>${label(selected[i].id)} · ${esc(date)} · ${number(n)}</title></circle>`;
      }
      return `<g class="compare-series-${i}"><path d="${path}"/>${dots}</g>`;
    });
    plot = `<div class="compare-plot">
      <div><span>${number(high)}</span><span>${number(low)}</span></div>
      <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="${title} from ${esc(first)} to ${esc(last)}">
        <path class="compare-axis" d="M5 5 H${width - 5} M5 ${height - 5} H${width - 5} M5 ${y(0)} H${width - 5}"/>
        ${lines.join('')}</svg>
      <div><span>${esc(first)}</span><span>${esc(last)}</span></div></div>`;
  }
  const methodChange = rows.some((row) => row.some((sample) => sample[2] !== row[0]?.[2]));
  $('chart').innerHTML = `<p>${note} ${monthly ? 'Only complete months are shown.' : ''}
    ${methodChange ? 'The dependency parser changed during this period. Counts across the break may differ.' : ''}</p>
    ${plot}${dates.length > 1 ? `<ul class="compare-legend">${legend}</ul>` : ''}`;
  if (dates.length < 2) return;
  const details = document.createElement('details');
  details.innerHTML = '<summary>View observations</summary>';
  details.addEventListener(
    'toggle',
    () => {
      const maps = rows.map((row) => new Map(row.map(([date, value]) => [date, value])));
      details.insertAdjacentHTML(
        'beforeend',
        `<div class="compare-scroll" role="region" aria-label="Observations" tabindex="0">
      <table><thead><tr><th scope="col">UTC</th>${selected.map((p) => `<th scope="col">${label(p.id)}</th>`).join('')}</tr></thead>
      <tbody>${dates
        .reverse()
        .map(
          (date) =>
            `<tr><th scope="row">${esc(date)}</th>${maps
              .map((map) => `<td>${number(map.get(date))}</td>`)
              .join('')}</tr>`,
        )
        .join('')}</tbody></table></div>`,
      );
    },
    { once: true },
  );
  $('chart').append(details);
}

function overview() {
  const version = nim.value.trim();
  const statuses = {
    meets: 'Meets requirements',
    newer: 'Requires newer Nim',
    outside: 'Outside requirements',
    unknown: 'Unknown',
    nimony: 'Nimony',
  };
  type Row = [string, (pkg: Comparison) => string | false | undefined];
  const rows: Row[] = [
    ['Manifest version', (p) => p.version],
    ['Latest stable release', (p) => p.stable],
    ['Latest pre-release', (p) => p.prerelease],
    ['Requires Nim', (p) => p.nimRequirement || (p.nimony && 'Nimony')],
    ...(nimVersion.test(version) ? [['Nim ' + version, (p) => statuses[compatibility(p, version)]] as Row] : []),
    ['Kind', (p) => p.kind],
    ['License', (p) => p.license],
    ['Last commit', (p) => p.updated],
    ['Archived', (p) => (graph.get(p.id)!.archived ? 'Yes' : 'No')],
    ['Stars', (p) => number(p.stars)],
    ['Forks', (p) => number(p.forks)],
    ['Releases · 365d', (p) => number(p.releases365)],
    ['Development as of', (p) => p.development.at(-1)?.[0]],
    ['Commits · 30d', (p) => number(p.commits30)],
    ['Commits · 90d', (p) => number(p.commits90)],
    ['Commits · 365d', (p) => number(p.development.at(-1)?.[1])],
    ['Contributors · 365d', (p) => number(p.development.at(-1)?.[2])],
    ['Used by', (p) => number(p.impact.direct)],
    ['Active repositories · 365d', (p) => number(p.active)],
    ['External repositories · 365d', (p) => number(p.external)],
    ['External owners · 365d', (p) => number(p.owners)],
    [
      'Declared direct requirements',
      (p) => (p.deps.unknown.includes(p.id) ? '—' : number(graph.get(p.id)!.declaredDirect)),
    ],
    [
      'Unresolved direct requirements',
      (p) => (p.deps.unknown.includes(p.id) ? '—' : number(graph.get(p.id)!.unresolvedDirect)),
    ],
    ['Resolved direct dependencies', (p) => (p.deps.unknown.includes(p.id) ? '—' : number(p.deps.direct))],
    ['Transitive dependencies', (p) => (p.deps.unknown.includes(p.id) ? '—' : number(p.deps.transitive))],
    [
      'Documentation',
      (p) =>
        ({
          full: 'Compiler',
          source: 'Source index',
          external: 'External',
          failed: 'Build failed',
          unavailable: 'Unavailable',
        })[p.docs],
    ],
    ['Documented symbols', (p) => (p.coverage == null ? '—' : number(p.coverage) + '%')],
    ['Examples', (p) => number(p.examples.length)],
  ];
  $('copy').onclick = () => {
    const origin = new URL(document.querySelector<HTMLLinkElement>('link[rel=canonical]')!.href).origin;
    const cell = (value: string | false | undefined) =>
      (value || '—').replace(/\s+/gu, ' ').replace(/[\\|`*_~[\]<>]/g, '\\$&');
    const markdown = [
      '# Nim package comparison',
      '',
      `Nim Directory · ${day} UTC. Declared requirements do not prove compatibility.`,
      '',
      ['Package', ...selected.map((p) => `[${cell(p.id)}](${origin}/pkg/${p.id}.md)`)].join(' | '),
      ['---', ...selected.map(() => '---')].join(' | '),
      ...rows.map(([name, value]) => [name, ...selected.map((p) => cell(value(p)))].join(' | ')),
    ];
    void copyContext(markdown.join('\n'), status);
  };
  $('table').innerHTML = `<table><thead><tr><th scope="col">Package</th>${selected
    .map((p) => `<th scope="col">${link(p.id)}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map(
      ([name, value]) =>
        `<tr><th scope="row">${esc(name)}</th>${selected.map((p) => `<td>${esc(value(p) || '—')}</td>`).join('')}</tr>`,
    )
    .join('')}</tbody></table>`;
}

function explorer() {
  const reverse = direction.value === 'usedBy';
  const info = selected.map((p) => (reverse ? p.impact : p.deps));
  const tree = $('tree');
  tree.replaceChildren();
  if (info.length > 1) {
    const shared = [...info[0].all].filter((id) => info.every((row) => row.all.has(id))).sort();
    tree.innerHTML = `<p><strong>Shared ${reverse ? 'consumers' : 'dependencies'} (${shared.length})</strong>
      ${shared.map(link).join(', ') || 'None found'}</p>`;
  }
  for (const [i, row] of info.entries()) {
    const id = selected[i].id;
    const root = document.createElement('section');
    const warnings = [];
    if (!reverse) {
      if (row.unresolved.size) warnings.push('Unresolved · ' + [...row.unresolved].map(esc).join(', '));
      if (row.missing.size) warnings.push('Unavailable repositories · ' + [...row.missing].map(esc).join(', '));
      if (row.unknown.length) warnings.push('Missing manifests · ' + row.unknown.map(link).join(', '));
    }
    if (row.archived.length) warnings.push('Archived · ' + row.archived.map(link).join(', '));
    for (const path of row.cycles) warnings.push('Cycle · ' + path.map(link).join(' → '));
    const counts =
      reverse || graph.get(id)!.manifest
        ? `<p>${row.all.size} unique · ${row.direct} direct · ${row.transitive} transitive · Maximum depth ${row.depth ?? 'undefined (cycle)'}</p>`
        : '';
    root.innerHTML = `<h3>${link(id)}</h3>${counts}
      ${warnings.map((w) => `<p>${w}</p>`).join('')}`;
    const holder = document.createElement('div');
    holder.textContent = 'Loading dependency tree…';
    import('./dependency-tree.ts')
      .then(({ renderTree }) => {
        if (!holder.isConnected) return;
        holder.replaceChildren();
        renderTree(holder, graph, id, reverse ? 'usedBy' : 'requires');
      })
      .catch(() => {
        holder.textContent = 'Could not load dependency tree. Reload to retry.';
      });
    root.append(holder);
    tree.append(root);
  }
}

function commonTasks() {
  const uses = new Map<string, number>();
  for (const p of selected) {
    const terms = new Set<string>();
    for (const { code } of p.examples) {
      for (const [, word] of code.matchAll(/\b([a-z]\w{2,})\s*(?=[("])/gi)) {
        if (!/^(?:echo|assert|doAssert|proc|func|let|var|const|if|for|string|int|return|import|from)$/i.test(word)) {
          terms.add(identifier(word));
        }
      }
    }
    for (const term of terms) uses.set(term, (uses.get(term) || 0) + 1);
  }
  $('tasks').replaceChildren(
    ...[...uses]
      .filter(([, count]) => count > 1)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([term]) => new Option(term, term)),
  );
}

function examples() {
  const words = identifier(task.value.trim()).split(/\s+/);
  const blocks = selected.map((p) => {
    const matches = p.examples.filter((e) => words.every((w) => identifier(e.code).includes(w)));
    const block = document.createElement('section');
    block.innerHTML = `<h3>${link(p.id)}</h3>`;
    if (!matches.length) {
      block.insertAdjacentHTML(
        'beforeend',
        p.examples.length ? '<p>No matching example.</p>' : '<p>No examples indexed.</p>',
      );
      return block;
    }
    const choice = document.createElement('select');
    choice.setAttribute('aria-label', 'Example for ' + graph.get(p.id)!.label);
    for (const [i] of matches.entries()) choice.add(new Option(`Example ${i + 1} of ${matches.length}`, String(i)));
    if (matches.length > 1) block.append(choice);
    const pre = document.createElement('pre'),
      source = document.createElement('a');
    pre.tabIndex = 0;
    source.textContent = 'View example →';
    function show() {
      const match = matches[choice.selectedIndex];
      pre.replaceChildren(nimCode(match.code));
      source.href = '/examples/?example=' + encodeURIComponent(match.id);
    }
    choice.onchange = show;
    show();
    block.append(pre, source);
    return block;
  });
  $('code').replaceChildren(...blocks);
}

function updateLink() {
  const query = new URLSearchParams({ packages: ids.join(','), metric: metric.value, period: period.value });
  if (direction.value === 'usedBy') query.set('direction', direction.value);
  if (nimVersion.test(nim.value.trim())) query.set('nim', nim.value.trim());
  history.replaceState(null, '', '?' + query.toString().replaceAll('%2C', ',') + location.hash);
}

async function get<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw Error(path);
  return response.json();
}

function lookup(value: string) {
  if (graph.has(value)) return value;
  const key = identifier(value);
  return [...graph.values()].find(
    (p) => identifier(p.label) === key || p.aliases?.some((alias) => identifier(alias) === key),
  )?.id;
}

function suggestions() {
  const query = identifier(input.value);
  const matches = [...graph.values()].filter(
    (p) => !ids.includes(p.id) && [p.label, ...(p.aliases || [])].some((name) => identifier(name).includes(query)),
  );
  $('options').replaceChildren(...matches.slice(0, 40).map((p) => new Option(p.label, p.label)));
}

async function select(next: string[], message = '') {
  ids = next;
  saveSelection(ids);
  updateLink();
  $('selected').innerHTML = ids
    .map(
      (id) => `<span>${link(id)}
    <button type="button" data-remove="${esc(id)}" aria-label="Remove ${label(id)}">×</button></span>`,
    )
    .join('');
  $('demo').hidden = !!ids.length;
  $('share').hidden = !ids.length;
  $('copy').hidden = true;
  status.textContent = ids.length ? 'Loading comparison…' : message;
  suggestions();
  const results = await Promise.allSettled(
    ids.map(async (id) => {
      if (!data.has(id)) {
        const [p, stats] = await Promise.all([
          get<Details>('/js/compare~' + encodeURIComponent(id) + '.json'),
          get<Statistics>(api(id) + 'statistics.json'),
        ]);
        if (next !== ids || p.id !== id) throw Error(id);
        data.set(id, {
          ...p,
          deps: footprint(graph, id),
          impact: footprint(graph, id, 'usedBy'),
          points: stats.points,
          monthly: stats.monthly,
          weekly: stats.package?.weekly || [],
          development: stats.development || [],
          issues: stats.weekly.map(([date, n]) => [date, n]),
          releases: [],
        });
      }
      return data.get(id)!;
    }),
  );
  if (next !== ids) return;
  selected = results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
  $('content').hidden = !selected.length;
  $('copy').hidden = !selected.length || selected.length !== ids.length;
  status.textContent =
    selected.length < ids.length ? 'Some package data could not be loaded. Reload to retry.' : message;
  if (!selected.length) return;
  void chart();
  overview();
  explorer();
  commonTasks();
  examples();
}

async function start() {
  const index = await get<{ day: string; graph: GraphNode[] }>('/js/compare.json');
  day = index.day;
  for (const node of index.graph) graph.set(node.id, node);
  for (const el of [period, metric, direction]) {
    const value = params.get(el.id.slice(8));
    if (value && [...el.options].some((o) => o.value === value)) el.value = value;
  }
  let version = params.get('nim');
  try {
    version ??= localStorage.getItem('nimVersion');
  } catch {
    /* Optional preference. */
  }
  if (version && nimVersion.test(version)) nim.value = version;
  const requested = params.has('packages') ? params.get('packages')!.split(',') : selectedPackages();
  const found = [...new Set(requested.filter(Boolean).map((name) => lookup(name.trim())))];
  const initial = found.filter((id) => id != null).slice(0, maxPackages);
  input.disabled = $('add').querySelector('button')!.disabled = false;
  input.oninput = suggestions;
  $('add').onsubmit = (event) => {
    event.preventDefault();
    const id = lookup(input.value.trim());
    if (!id) status.textContent = 'Unknown package. Choose a package from the list.';
    else if (ids.includes(id)) status.textContent = 'That package is already selected.';
    else if (ids.length === maxPackages)
      status.textContent = `Compare up to ${maxPackages} packages. Remove one to add another.`;
    else {
      input.value = '';
      void select([...ids, id]);
    }
    input.focus();
  };
  $('selected').onclick = (event) => {
    if (!(event.target instanceof HTMLElement)) return;
    const id = event.target.dataset.remove;
    if (!id) return;
    void select(ids.filter((value) => value !== id));
    input.focus();
  };
  $('share').onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = 'Comparison link copied.';
    } catch {
      status.textContent = 'Copy the comparison URL from your address bar.';
    }
  };
  metric.onchange = period.onchange = () => {
    void chart();
    updateLink();
  };
  direction.onchange = () => {
    explorer();
    updateLink();
  };
  nim.oninput = () => {
    overview();
    updateLink();
  };
  nim.onchange = () => {
    const version = nim.value.trim();
    if (version && !nimVersion.test(version)) return;
    try {
      localStorage.setItem('nimVersion', version);
    } catch {
      /* Optional preference. */
    }
  };
  task.oninput = examples;
  await select(
    initial,
    found.length > initial.length ? `Unknown or extra packages skipped. Compare up to ${maxPackages}.` : '',
  );
  if (['#trends', '#comparison', '#dependencies', '#examples'].includes(location.hash)) {
    document.getElementById(location.hash.slice(1))!.scrollIntoView();
  }
}

start().catch(() => {
  status.textContent = 'Could not load comparison data. Reload to retry.';
});
