import { globSync, unlinkSync } from 'node:fs';
import { page, write, esc, packageLink } from './site.mjs';
import { dependencyGraph, footprint, metrics } from '../public/js/compare-data.js';

const generic = new Set(('nim nimble nimlang nimony lang library libraries package packages module implementation written simple lightweight code ' +
  'using usage install installation examples example license documentation getting started with this that from into about some your the and for you ' +
  'pure easy basic fast like another how what can use more new').split(' '));
const words = text => (text.toLowerCase().match(/[\p{L}][\p{L}\d_]{2,}/gu) || []).filter(w => !generic.has(w));
const uniqueIds = edges => new Set(edges.map(([id]) => id).filter(Boolean));

// Index each feature once per package. A rare shared term is stronger evidence
// than a broad tag or a utility that most of the ecosystem depends on.
export function recommendations(packages, graph, byId, day) {
  const recent = Date.parse(day) - 365 * 86400000;
  const index = new Map(), features = new Map();
  for (const p of packages) {
    const terms = [];
    function add(kind, values, weight) {
      for (const value of new Set(values)) {
        if (!value) continue;
        const key = kind + ':' + value;
        if (!index.has(key)) index.set(key, []);
        const matches = index.get(key);
        matches.push(p);
        terms.push({ kind, value, weight, matches });
      }
    }
    const headings = [...(p.readme || '').matchAll(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi)]
      .map(m => m[1].replace(/<[^>]+>/g, ' '));
    add('tag', p.tags.filter(t => !generic.has(t)), 8);
    add('description', words(p.description || ''), 3);
    add('topic', words(headings.join(' ')), 1);
    add('API', (p.symbols || []).map(s => s.name.toLowerCase().replaceAll('_', '')).filter(s => s.length > 3), 3);
    add('dependency', uniqueIds(graph.get(p.id).requires), 2);
    if (p.author && !/^(?:unknown|n\/a|your name)$/i.test(p.author)) add('author', [p.author.trim().toLowerCase()], 0);
    if (p.owner) add('owner', [(p.url?.split('/')[2] + '/' + p.owner).toLowerCase()], 0);
    features.set(p.id, terms);
  }
  return p => {
    const candidates = new Map();
    function candidate(q) {
      if (!candidates.has(q)) candidates.set(q, { pkg: q, score: 0, reasons: {}, consumers: 0 });
      return candidates.get(q);
    }
    for (const { kind, value, weight, matches } of features.get(p.id)) {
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
    for (const consumer of uniqueIds(node.usedBy)) {
      for (const id of uniqueIds(graph.get(consumer).requires)) {
        if (id !== p.id) candidate(byId.get(id)).consumers++;
      }
    }
    const ranked = [...candidates.values()].filter(({ pkg }) => !pkg.archived && !pkg.missingRepo &&
      !pkg.tags.some(tag => ['abandoned', 'deprecated', 'unmaintained'].includes(tag)));
    for (const c of ranked) {
      const { name, tags, stars, activeDependents, updated } = c.pkg;
      // Tags and documentation often explicitly name a competing project.
      if (c.reasons.tag && (tags.includes(p.name.toLowerCase()) || p.tags.includes(name.toLowerCase()) ||
          [name.toLowerCase(), p.name.toLowerCase()].includes(c.reasons.topic))) c.score *= 2;
      if (c.reasons.description) c.score *= 1.5;
      const adoption = Math.log2(1 + Math.max(0, stars || 0)) + Math.log2(1 + (activeDependents || 0));
      c.score *= (1 + adoption / 8) * (Date.parse(updated) >= recent ? 1 : .6);
    }
    ranked.sort((a, b) => b.score - a.score || b.pkg.activeDependents - a.pkg.activeDependents ||
      b.pkg.stars - a.pkg.stars || a.pkg.id.localeCompare(b.pkg.id));
    const groups = [];
    const shown = new Set();
    function group(title, rows, reason, { distinct, compare } = {}) {
      const items = rows.filter(c => !distinct || !shown.has(c.pkg)).slice(0, 3);
      if (!items.length) return;
      const links = items.map(c => {
        shown.add(c.pkg);
        const detail = reason?.(c);
        const owner = c.pkg.unlisted ? ` <small>${esc(c.pkg.owner)} · Nimony</small>` : '';
        return `<li>${packageLink(c.pkg)}${owner}${detail ? ` <small>${esc(detail)}</small>` : ''}</li>`;
      });
      const action = compare ?
        `<a href="/compare.html?packages=${[p.id, ...items.map(c => c.pkg.id)].map(encodeURIComponent).join(',')}">Compare alternatives →</a>` : '';
      groups.push(`<section><h3>${esc(title)}</h3><ul>${links.join('')}</ul>${action}</section>`);
    }
    const connected = new Set([...uniqueIds(node.requires), ...uniqueIds(node.usedBy)]);
    const similar = ranked.filter(c => !connected.has(c.pkg.id) && (!p.kind || !c.pkg.kind || p.kind === c.pkg.kind));
    const topic = ({ reasons: r }) => r.tag ? '#' + r.tag : r.description || r.topic;
    const alternatives = similar.filter(c => c.reasons.tag ||
      (c.reasons.description && (c.reasons.API || c.reasons.topic || c.reasons.dependency))).slice(0, 3);
    p.alternatives = alternatives.map(c => ({ id: c.pkg.id, reason: topic(c) }));
    group('Alternatives to ' + p.name, alternatives, topic, { compare: true });
    group('Frequently used together', ranked.filter(c => c.consumers).sort((a, b) => b.consumers - a.consumers),
      c => `${c.consumers} shared consumer${c.consumers === 1 ? '' : 's'}`);
    group('Similar libraries', similar.filter(c => c.pkg.kind !== 'application' && (c.reasons.API || c.reasons.topic || c.reasons.tag)),
      c => c.reasons.API ? 'API · ' + c.reasons.API : topic(c), { distinct: true });
    group('Related packages', ranked.filter(c => c.reasons.dependency || c.reasons.topic || c.reasons.description),
      c => c.reasons.dependency ? 'uses ' + c.reasons.dependency : topic(c), { distinct: true });
    const author = ranked.filter(c => c.reasons.author);
    if (author.length) group('Other projects by this author', author);
    else group('Other projects by this owner', ranked.filter(c => c.reasons.owner));
    return groups.length ? `<div class="compare-related">${groups.join('')}</div>` : '';
  };
}

function packageFootprint(p, info, impact) {
  const rows = info.unknown.includes(p.id) ? [] : [
    ['Direct dependencies', info.direct], ['Transitive dependencies', info.transitive],
    ['Unique dependencies', info.all.size],
    ['Maximum depth', info.depth ?? 'Cycle'], ['Archived dependencies', info.archived.length],
    ['Unresolved requirements', info.unresolved.size],
  ];
  rows.push(['Direct and indirect consumers', impact.all.size]);
  return `<section class="compare-footprint"><h2>Dependency footprint</h2>
    <dl>${rows.map(([title, n]) => `<dt>${title}</dt><dd>${n}</dd>`).join('')}</dl>
    ${info.unknown.length ? '<p>Partial graph · missing manifest data</p>' : ''}
    ${info.missing.size ? `<p>Unavailable repositories · ${info.missing.size}</p>` : ''}
    <a href="/compare.html?packages=${encodeURIComponent(p.id)}#dependencies">Explore dependencies →</a></section>`;
}

function details(p, stats, day) {
  const activity = p.activity || {};
  const history = stats.history?.[activity.repoId] || {};
  const weekly = stats.packages?.[p.id]?.weekly || [];
  const releases = (history.releases || activity.releases || []).map(r => r.date).sort();
  const lastYear = releases.filter(date => date <= day && Date.parse(day) - Date.parse(date) < 365 * 86400000);
  const dev = activity.development;
  const development = history.development?.slice() || [];
  if (dev && activity.asOf <= day && activity.asOf > (development.at(-1)?.[0] || '')) {
    development.push([activity.asOf, dev.commits365, dev.contributors]);
  }
  return {
    id: p.id, version: p.version, stable: p.stable || p.release, prerelease: p.prerelease,
    nimRequirement: p.nimRequirement, nimony: p.nimony, kind: p.kind, license: p.license,
    updated: p.updated, stars: p.stars >= 0 ? p.stars : null, forks: p.forks >= 0 ? p.forks : null,
    active: p.activeDependents,
    external: p.externalDependents, owners: p.externalOwners, coverage: p.coverage,
    docs: p.docStatus || (p.docs || p.docUrl ? 'external' : 'unavailable'),
    examples: (p.examples || []).map(({ id, code }) => ({ id, code })),
    points: history.points || [], monthly: history.monthly || [], weekly, releases,
    issues: (history.weekly || []).map(([d, n]) => [d, n]),
    releases365: history.releases || activity.repoId ? lastYear.length : null,
    development, commits30: dev?.commits30, commits90: dev?.commits90,
  };
}

export function buildCompare({ packages, byId, stats, day }) {
  for (const file of globSync('public/js/compare~*.json')) unlinkSync(file);
  const graph = dependencyGraph(packages);
  const related = recommendations(packages, graph, byId, day);
  for (const p of packages) {
    p.relatedHtml = packageFootprint(p, footprint(graph, p.id), footprint(graph, p.id, 'usedBy')) + related(p);
    write(`/js/compare~${p.id}.json`, details(p, stats, day));
  }
  write('/js/compare.json', { day, graph: [...graph.values()] });
  const demo = ['jester', 'prologue', 'mummy'].every(id => byId.has(id)) ? ['jester', 'prologue', 'mummy'] :
    packages.toSorted((a, b) => b.stars - a.stars).slice(0, 3).map(p => p.id);
  const description = 'Compare Nim packages, explore their dependencies and track popularity with Nim Trends.';
  page('/compare.html', 'Compare packages · Nim Trends', description, `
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
      <p id="compare-demo">Try <a href="/compare.html?packages=${demo.join(',')}">${demo.map(id => esc(graph.get(id).label)).join(' vs ')}</a></p>
      <noscript>Enable JavaScript to compare packages and expand the dependency graph.</noscript>
      <div id="compare-content" hidden>
        <nav aria-label="Comparison sections">
          <a href="#trends">Nim Trends</a><a href="#comparison">Overview</a>
          <a href="#dependencies">Dependencies</a><a href="#examples">Examples</a>
        </nav>
        <section id="trends">
          <h2>Nim Trends</h2>
          <div class="compare-controls">
            <label>Metric <select id="compare-metric">${Object.entries(metrics).map(([id, [name]]) =>
              `<option value="${id}">${name}</option>`).join('')}</select></label>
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
    </div>`, { script: '/js/compare-view.js', image: '/previews/compare.jpg' });
}
