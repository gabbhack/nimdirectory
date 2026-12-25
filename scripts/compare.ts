import type { DiscoveryPackage } from './discover.ts';
import type { Package } from './packages.ts';
import { page, write, esc, packageLink } from './site.ts';
import { dependencyGraph, footprint, metrics } from '../src/browser/compare-data.ts';
import type { Details } from '../src/browser/compare-view.ts';

export type FeaturedPackage = DiscoveryPackage & {
  alternatives: { id: string; reason: string }[];
  consumerIds: ReadonlySet<string>;
};

type Project = Pick<Package, 'id' | 'name' | 'tags'> &
  Partial<
    Pick<
      Package,
      | 'url'
      | 'owner'
      | 'author'
      | 'kind'
      | 'activeDependents'
      | 'description'
      | 'archived'
      | 'missingRepo'
      | 'stars'
      | 'updated'
      | 'unlisted'
    >
  > & { symbols?: { name: string }[] };
interface Term {
  kind: 'tag' | 'description' | 'topic' | 'API' | 'dependency' | 'author' | 'owner';
  value: string;
  weight: number;
  matches: Project[];
}
interface Candidate {
  pkg: Project;
  score: number;
  consumers: number;
  reasons: Partial<Record<Term['kind'], string>>;
}

const generic = new Set(
  (
    'nim nimble nimlang nimony lang library libraries package packages module implementation written simple lightweight code ' +
    'using usage install installation examples example license documentation getting started with this that from into about some your the and for you ' +
    'pure easy basic fast like another how what can use more new'
  ).split(' '),
);
const words = (text: string) =>
  (text.toLowerCase().match(/[\p{L}][\p{L}\d_]{2,}/gu) || []).filter((w) => !generic.has(w));
const uniqueIds = (edges: [string, string][]) => new Set(edges.map(([id]) => id).filter(Boolean));

// Index each feature once per package. A rare shared term is stronger evidence
// than a broad tag or a utility that most of the ecosystem depends on.
export function recommendations(
  packages: Project[],
  graph: ReturnType<typeof dependencyGraph>,
  byId: ReadonlyMap<string, Project>,
  day: string,
  readmes: ReadonlyMap<string, string> = new Map(),
) {
  const recent = Date.parse(day) - 365 * 86400000;
  const index = new Map<string, Project[]>(),
    features = new Map<string, Term[]>();
  for (const p of packages) {
    const terms: Term[] = [];
    function add(kind: Term['kind'], values: Iterable<string>, weight: number) {
      for (const value of new Set(values)) {
        if (!value) continue;
        const key = kind + ':' + value;
        const matches = index.get(key) ?? [];
        index.set(key, matches);
        matches.push(p);
        terms.push({ kind, value, weight, matches });
      }
    }
    const headings = [...(readmes.get(p.id) || '').matchAll(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, ' '),
    );
    add(
      'tag',
      p.tags.filter((t) => !generic.has(t)),
      8,
    );
    add('description', words(p.description || ''), 3);
    add('topic', words(headings.join(' ')), 1);
    add(
      'API',
      (p.symbols || []).map((s) => s.name.toLowerCase().replaceAll('_', '')).filter((s) => s.length > 3),
      3,
    );
    add('dependency', uniqueIds(graph.get(p.id)?.requires ?? []), 2);
    if (p.author && !/^(?:unknown|n\/a|your name)$/i.test(p.author)) add('author', [p.author.trim().toLowerCase()], 0);
    if (p.owner) add('owner', [(p.url?.split('/')[2] + '/' + p.owner).toLowerCase()], 0);
    features.set(p.id, terms);
  }
  return (p: Project) => {
    const candidates = new Map<Project, Candidate>();
    function candidate(q: Project) {
      const match = candidates.get(q) ?? { pkg: q, score: 0, reasons: {}, consumers: 0 };
      candidates.set(q, match);
      return match;
    }
    for (const { kind, value, weight, matches } of features.get(p.id) ?? []) {
      if (weight && matches.length > 250) continue;
      for (const q of matches) {
        if (p === q) continue;
        const c = candidate(q);
        if (kind === 'topic' && c.reasons.topic) continue;
        c.score += weight / Math.log2(Math.max(8, matches.length));
        c.reasons[kind] ??= value;
      }
    }
    const node = graph.get(p.id);
    if (!node) throw Error('Package missing from graph: ' + p.id);
    for (const consumer of uniqueIds(node.usedBy)) {
      for (const id of uniqueIds(graph.get(consumer)?.requires ?? [])) {
        const sibling = byId.get(id);
        if (sibling && id !== p.id) candidate(sibling).consumers++;
      }
    }
    const ranked = [...candidates.values()].filter(
      ({ pkg }) =>
        !pkg.archived &&
        !pkg.missingRepo &&
        !pkg.tags.some((tag) => ['abandoned', 'deprecated', 'unmaintained'].includes(tag)),
    );
    for (const c of ranked) {
      const { name, tags, stars, activeDependents, updated } = c.pkg;
      // Tags and documentation often explicitly name a competing project.
      if (
        c.reasons.tag &&
        (tags.includes(p.name.toLowerCase()) ||
          p.tags.includes(name.toLowerCase()) ||
          [name.toLowerCase(), p.name.toLowerCase()].includes(c.reasons.topic ?? ''))
      )
        c.score *= 2;
      if (c.reasons.description) c.score *= 1.5;
      const adoption = Math.log2(1 + Math.max(0, stars || 0)) + Math.log2(1 + (activeDependents || 0));
      c.score *= (1 + adoption / 8) * (Date.parse(updated ?? '') >= recent ? 1 : 0.6);
    }
    ranked.sort(
      (a, b) =>
        b.score - a.score ||
        (b.pkg.activeDependents ?? 0) - (a.pkg.activeDependents ?? 0) ||
        (b.pkg.stars ?? -1) - (a.pkg.stars ?? -1) ||
        a.pkg.id.localeCompare(b.pkg.id),
    );
    const groups: string[] = [];
    const shown = new Set<Project>();
    function group(
      title: string,
      rows: Candidate[],
      reason?: (candidate: Candidate) => string,
      { distinct, compare }: { distinct?: boolean; compare?: boolean } = {},
    ) {
      const items = rows.filter((c) => !distinct || !shown.has(c.pkg)).slice(0, 3);
      if (!items.length) return;
      const links = items.map((c) => {
        shown.add(c.pkg);
        const detail = reason?.(c);
        const owner = c.pkg.unlisted ? ` <small>${esc(c.pkg.owner)} · Nimony</small>` : '';
        return `<li>${packageLink(c.pkg)}${owner}${detail ? ` <small>${esc(detail)}</small>` : ''}</li>`;
      });
      const action = compare
        ? `<a href="/compare.html?packages=${[p.id, ...items.map((c) => c.pkg.id)].map(encodeURIComponent).join(',')}">Compare alternatives →</a>`
        : '';
      groups.push(`<section><h3>${esc(title)}</h3><ul>${links.join('')}</ul>${action}</section>`);
    }
    const connected = new Set([...uniqueIds(node.requires), ...uniqueIds(node.usedBy)]);
    const similar = ranked.filter((c) => !connected.has(c.pkg.id) && (!p.kind || !c.pkg.kind || p.kind === c.pkg.kind));
    const topic = ({ reasons: r }: Candidate) => (r.tag ? '#' + r.tag : r.description || r.topic || '');
    const alternatives = similar
      .filter(
        (c) => c.reasons.tag || (c.reasons.description && (c.reasons.API || c.reasons.topic || c.reasons.dependency)),
      )
      .slice(0, 3);
    group('Alternatives to ' + p.name, alternatives, topic, { compare: true });
    group(
      'Frequently used together',
      ranked.filter((c) => c.consumers).sort((a, b) => b.consumers - a.consumers),
      (c) => `${c.consumers} shared consumer${c.consumers === 1 ? '' : 's'}`,
    );
    group(
      'Similar libraries',
      similar.filter((c) => c.pkg.kind !== 'application' && (c.reasons.API || c.reasons.topic || c.reasons.tag)),
      (c) => (c.reasons.API ? 'API · ' + c.reasons.API : topic(c)),
      { distinct: true },
    );
    group(
      'Related packages',
      ranked.filter((c) => c.reasons.dependency || c.reasons.topic || c.reasons.description),
      (c) => (c.reasons.dependency ? 'uses ' + c.reasons.dependency : topic(c)),
      { distinct: true },
    );
    const author = ranked.filter((c) => c.reasons.author);
    if (author.length) group('Other projects by this author', author);
    else
      group(
        'Other projects by this owner',
        ranked.filter((c) => c.reasons.owner),
      );
    return {
      alternatives: alternatives.map((c) => ({ id: c.pkg.id, reason: topic(c) })),
      html: groups.length ? `<div class="compare-related">${groups.join('')}</div>` : '',
    };
  };
}

function packageFootprint(p: Package, info: ReturnType<typeof footprint>, consumers: number) {
  const rows = info.unknown.includes(p.id)
    ? []
    : [
        ['Direct dependencies', info.direct],
        ['Transitive dependencies', info.transitive],
        ['Unique dependencies', info.all.size],
        ['Maximum depth', info.depth ?? 'Cycle'],
        ['Archived dependencies', info.archived.length],
        ['Unresolved requirements', info.unresolved.size],
      ];
  rows.push(['Direct and indirect consumers', consumers]);
  return `<section class="compare-footprint"><h2>Dependency footprint</h2>
    <dl>${rows.map(([title, n]) => `<dt>${title}</dt><dd>${n}</dd>`).join('')}</dl>
    ${info.unknown.length ? '<p>Partial graph · missing manifest data</p>' : ''}
    ${info.missing.size ? `<p>Unavailable repositories · ${info.missing.size}</p>` : ''}
    <a href="/compare.html?packages=${encodeURIComponent(p.id)}#dependencies">Explore dependencies →</a></section>`;
}

function details(p: DiscoveryPackage, day: string): Details {
  const activity = p.activity;
  const lastYear = activity.releases.filter(
    (r) => r.date <= day && Date.parse(day) - Date.parse(r.date) < 365 * 86400000,
  );
  const dev = activity.development;
  return {
    id: p.id,
    version: p.version,
    stable: p.stable || p.release,
    prerelease: p.prerelease,
    nimRequirement: p.nimRequirement,
    nimony: p.nimony,
    kind: p.kind,
    license: p.license,
    updated: p.updated,
    stars: p.stars,
    forks: p.forks,
    active: p.activeDependents,
    external: p.externalDependents,
    owners: p.externalOwners,
    coverage: p.coverage,
    docs: p.docStatus || (p.docs || p.docUrl ? 'external' : 'unavailable'),
    examples: (p.examples || []).map(({ id, code }) => ({ id, code })),
    releases365: activity.repoId ? lastYear.length : null,
    commits30: dev?.commits30,
    commits90: dev?.commits90,
  };
}

export function buildCompare({
  packages,
  byId,
  day,
  readmes,
}: {
  packages: DiscoveryPackage[];
  byId: ReadonlyMap<string, DiscoveryPackage>;
  day: string;
  readmes: ReadonlyMap<string, string>;
}) {
  const graph = dependencyGraph(packages);
  const related = recommendations(packages, graph, byId, day, readmes);
  const panels = new Map<string, string>();
  const featured = packages.map((p): FeaturedPackage => {
    const { alternatives, html } = related(p);
    const consumerIds = footprint(graph, p.id, 'usedBy').all;
    panels.set(p.id, packageFootprint(p, footprint(graph, p.id), consumerIds.size) + html);
    write(`/js/compare~${p.id}.json`, details(p, day));
    return { ...p, alternatives, consumerIds };
  });
  write('/js/compare.json', { day, graph: [...graph.values()] });
  const demo = ['jester', 'prologue', 'mummy'].every((id) => graph.has(id))
    ? ['jester', 'prologue', 'mummy']
    : packages
        .toSorted((a, b) => (b.stars ?? -1) - (a.stars ?? -1))
        .slice(0, 3)
        .map((p) => p.id);
  const description = 'Compare Nim packages, explore their dependencies and track popularity with Nim Trends.';
  page(
    '/compare.html',
    'Compare packages · Nim Trends',
    description,
    `
    <div id="compare">
      <h1>Compare packages</h1>
      <p>${description}</p>
      <form id="compare-add">
        <label for="compare-name" class="visually-hidden">Package name or alias</label>
        <input id="compare-name" list="compare-options" autocomplete="off" placeholder="Package name or alias" required disabled>
        <datalist id="compare-options"></datalist>
        <button disabled>Add package</button>
        <button type="button" id="compare-share" hidden>Copy link</button>
        <button type="button" id="compare-copy" hidden>Copy for AI</button>
      </form>
      <div id="compare-status" role="status">Loading package names…</div>
      <div id="compare-selected" aria-label="Selected packages"></div>
      <p id="compare-demo">Try <a href="/compare.html?packages=${demo.join(',')}">${demo.map((id) => esc(graph.get(id)?.label)).join(' vs ')}</a></p>
      <noscript>Enable JavaScript to compare packages and expand the dependency graph.</noscript>
      <div id="compare-content" hidden>
        <nav aria-label="Comparison sections">
          <a href="#trends">Nim Trends</a><a href="#comparison">Overview</a>
          <a href="#dependencies">Dependencies</a><a href="#examples">Examples</a>
        </nav>
        <section id="trends">
          <h2>Nim Trends</h2>
          <div class="compare-controls">
            <label>Metric <select id="compare-metric">${Object.entries(metrics)
              .map(([id, [name]]) => `<option value="${id}">${name}</option>`)
              .join('')}</select></label>
            <label>Period <select id="compare-period"><option value="1y">1Y</option><option value="3y">3Y</option>
              <option value="5y">5Y</option><option value="all">All</option></select></label>
          </div>
          <div id="compare-chart"></div>
        </section>
        <section id="comparison">
          <h2>Package overview</h2>
          <label>My Nim version <input id="compare-nim" placeholder="e.g. 2.4.4" size="9" maxlength="20"></label>
          <div class="compare-scroll" id="compare-table" tabindex="0" role="region" aria-label="Package overview"></div>
          <p>Compiler compatibility uses manifest declarations. Successful builds are not verified here. A dash means no data.</p>
        </section>
        <section id="dependencies">
          <h2>Dependency Explorer</h2>
          <label>Direction <select id="compare-direction"><option value="requires">Dependencies</option>
            <option value="usedBy">Reverse dependencies</option></select></label>
          <p>Expand a branch for the next level. Counts cover resolved packages, excluding the compiler and root. Transitive counts exclude direct links.</p>
          <div id="compare-tree"></div>
        </section>
        <section id="examples">
          <h2>Compare examples</h2>
          <label>Find the same task <input id="compare-task" type="search" placeholder="e.g. parseJson" list="compare-tasks"></label>
          <datalist id="compare-tasks"></datalist>
          <div id="compare-code"></div>
        </section>
      </div>
    </div>`,
    { script: '/js/compare-view.js', image: '/previews/compare.jpg' },
  );
  return { packages: featured, panels };
}
