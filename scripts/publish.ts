import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { esc, packageLink, page, write } from './site.ts';
import type { AnalyticsPackage } from './insights-data.ts';
import type { Insights } from './insights.ts';
import type { Stats } from './history.ts';
import { contextUrl } from './llms.ts';

interface Event {
  date: string;
  title: string;
  url: string;
  description: string;
  id?: string;
  releaseKey?: string;
  commit?: boolean;
}
interface Context {
  packages: AnalyticsPackage[];
  stats: Stats;
  origin: string;
  day: string;
}

const xml = (value: string) => esc(value).replace(/[^\t\n\r\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu, '');
const declaration = '<?xml version="1.0" encoding="UTF-8"?>\n';
const feedTypes = { '': 'RSS', '.atom': 'Atom' };
const links = (path: string) =>
  Object.entries(feedTypes)
    .map(([ext, title]) => `<a href="${esc(path)}${ext}.xml">${title}</a>`)
    .join(' · ');
const recent = (a: Event, b: Event) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'en');

export function feeds({ origin, day }: Pick<Context, 'origin' | 'day'>, path: string, title: string, events: Event[]) {
  const name = xml('Nim Directory · ' + title);
  const releases = new Set<string>();
  const items = events
    .filter((e) => /^\d{4}-\d\d-\d\d$/.test(e.date) && e.date <= day)
    .sort(recent)
    .filter(({ releaseKey }) => {
      if (!releaseKey) return true;
      if (releases.has(releaseKey)) return false;
      releases.add(releaseKey);
      return true;
    })
    .slice(0, 40);
  const url = (e: Event) => xml(origin + e.url);
  const identifier = (e: Event) => xml(origin + (e.id || e.url));
  const self = xml(origin + path);
  write(
    path + '.xml',
    declaration +
      `<rss version="2.0"><channel><title>${name}</title><link>${xml(origin)}/</link><description>${name}</description>` +
      items
        .map(
          (e) =>
            `<item><title>${xml(e.title)}</title><link>${url(e)}</link><guid isPermaLink="false">${identifier(e)}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate><description>${xml(e.description)}</description></item>`,
        )
        .join('\n') +
      '</channel></rss>',
  );
  write(
    path + '.atom.xml',
    declaration +
      `<feed xmlns="http://www.w3.org/2005/Atom"><title>${name}</title><id>${self}.atom.xml</id><link rel="self" href="${self}.atom.xml"/><updated>${items[0]?.date || day}T00:00:00Z</updated><author><name>Nim Directory</name></author>` +
      items
        .map(
          (e) =>
            `<entry><title>${xml(e.title)}</title><link href="${url(e)}"/><id>${identifier(e)}</id><updated>${e.date}T00:00:00Z</updated><summary>${xml(e.description)}</summary></entry>`,
        )
        .join('\n') +
      '</feed>',
  );
}

function eventsFor(p: AnalyticsPackage) {
  const url = '/pkg/' + p.id + '.html';
  const items: Event[] = p.activity.releases.map((r) => ({
    date: r.date,
    title: p.name + ' ' + r.tag + (r.prerelease ? ' · pre-release' : ''),
    url: url + '#releases',
    id: url + '#release-' + encodeURIComponent(r.tag),
    description: p.summary,
    releaseKey: (p.activity.repoId || url) + ':' + r.tag,
  }));
  if (p.registered) items.push({ date: p.registered, title: 'New package · ' + p.name, url, description: p.summary });
  if (p.updated)
    items.push({
      date: p.updated,
      title: 'Updated · ' + p.name,
      url,
      description: p.summary,
      id: url + '#commit-' + (p.commit || p.updated),
      commit: true,
    });
  return items;
}

export function badge(label: string, value: string) {
  const text = String(value).replace(/\s+/g, ' ').trim();
  const width = Math.max(38, 12 + Array.from(label).length * 7);
  const total = width + Math.max(34, 12 + Array.from(text).length * 8);
  const title = xml(label + ' · ' + text);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="22" role="img" aria-label="${title}"><title>${title}</title><rect width="${total}" height="22" rx="3" fill="#232629"/><path fill="#ffce42" d="M${width} 0H${total - 3}q3 0 3 3v16q0 3 -3 3H${width}Z"/><g text-anchor="middle" font-family="Verdana,sans-serif" font-size="11"><text x="${width / 2}" y="15" fill="white">${xml(label)}</text><text x="${(width + total) / 2}" y="15" fill="#202327">${xml(text)}</text></g></svg>`;
}

function badges(p: AnalyticsPackage, origin: string) {
  const built = [
    ...new Set(p.builds.filter((b) => b.compiled && b.commit && b.commit === p.commit).map((b) => b.compiler)),
  ];
  const values: Record<string, [string, string | number]> = {
    version: ['Nim Directory', p.stable || (p.version && 'dev ' + p.version)],
    used: ['used by', p.dependents.length],
    nim: ['Nim', p.nimRequirement],
    docs: ['docs', p.docStatus],
    coverage: ['docs coverage', p.coverage == null ? '' : p.coverage + '%'],
    dependencies: ['dependencies', p.hasManifest ? p.declaredDirect : ''],
    builds: ['compiled', built.join(', ')],
  };
  return Object.entries(values)
    .map(([key, [label, value]]) => {
      const path = `/badge/${p.id}/${key}.svg`;
      const caption = value === '' || value == null ? 'unknown' : String(value).slice(0, 80);
      write(path, badge(label, caption));
      const md = `[![${label}](${origin}${path})](${origin}/pkg/${p.id}.html)`;
      return `<div class="badge-row"><img loading="lazy" src="${path}" alt="${esc(label)} · ${esc(caption)}">
      <input id="badge-${key}" aria-label="${label} Markdown" value="${esc(md)}" readonly>
      <button type="button" data-copy="badge-${key}">Copy</button></div>`;
    })
    .join('');
}

export function packageData(p: AnalyticsPackage) {
  return {
    id: p.id,
    name: p.name,
    aliases: p.aliases,
    description: p.description,
    tags: p.tags,
    license: p.license,
    repository: p.url,
    owner: p.owner,
    registered: p.registered,
    unlisted: p.unlisted,
    archived: p.archived,
    nimony: p.nimony,
    updated: p.updated || null,
    stars: p.stars,
    version: p.version || null,
    stable: p.stable || null,
    requiresNim: p.nimRequirement || null,
    docs: p.docUrl || null,
    docStatus: p.docStatus,
    coverage: p.coverage,
    examples: p.examples.length,
    dependents: p.dependents.length,
    hasManifest: p.hasManifest,
    cachedManifestAt: p.cachedManifestAt,
    declaredDirect: p.hasManifest ? p.declaredDirect : null,
    resolvedDirect: p.hasManifest ? p.resolvedDirect : null,
    unresolvedDirect: p.hasManifest ? p.unresolvedDirect : null,
  };
}

export function publish(context: Context, { analytics, categories, authors, weekly }: Insights) {
  const { packages, stats, origin } = context;
  const panels = new Map<string, { versions: string[]; community: string }>();
  const records = packages.map(packageData);
  const events = new Map<string, Event[]>(),
    api = '/api/v1';
  write(api + '/packages.json', records);
  write(api + '/analytics.json', analytics);
  write(api + '/tags.json', categories);
  write(api + '/authors.json', authors);
  for (const [i, p] of packages.entries()) {
    const history = stats.history[p.activity.repoId];
    const path = api + '/packages/' + p.id;
    write(path + '.json', {
      ...records[i],
      author: p.author,
      platforms: p.platforms,
      kind: p.kind,
      commit: p.commit,
      manifest: p.manifest,
      requires: p.requires,
      builds: p.builds,
      markdown: `/pkg/${p.id}.md`,
      context: contextUrl(p.id),
      alternatives: p.alternatives,
    });
    write(path + '/versions.json', {
      development: p.version,
      stable: p.stable,
      prerelease: p.prerelease,
      tag: p.latestTag,
      pnakTag: p.pnakTag,
      docs: p.docVersions,
      releases: p.activity.releases.map((r) => ({ ...r, downloads: r.downloads ?? undefined })),
    });
    write(path + '/dependencies.json', p.dependencies);
    write(path + '/dependents.json', p.dependents);
    write(path + '/examples.json', p.examples);
    write(path + '/symbols.json', p.symbols);
    const { asOf, development: sample } = p.activity;
    const development = history?.development?.slice() || [];
    if (sample && asOf && asOf <= context.day && asOf > (development.at(-1)?.[0] || '')) {
      development.push([asOf, sample.commits365, sample.contributors]);
    }
    write(path + '/statistics.json', {
      day: context.day,
      repositoryId: p.activity.repoId || null,
      adoption: p.adoption,
      points: history?.points || [],
      monthly: history?.monthly || [],
      weekly: history?.weekly || [],
      development,
      maintenance: history?.details || null,
      package: stats.packages?.[p.id],
    });
    const versions = p.activity.releases.map((r) => {
      const key = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,80}$/.test(r.tag)
        ? r.tag
        : '~' + createHash('sha256').update(r.tag).digest('hex');
      const path = '/versions/' + p.id + '/' + key + '.html';
      const doc = p.docVersions.find((v) => v.version === r.tag.replace(/^v/i, ''));
      const label = p.name + ' ' + r.tag;
      const description = (r.prerelease ? 'Pre-release' : 'Stable release') + ' published ' + r.date + '. ' + p.summary;
      page(
        path,
        label,
        description,
        `<article class="about"><h1>${esc(label)}</h1>
        <p>${esc(description)}</p><p>${packageLink(p)} · <a href="/pkg/${p.id}.html#releases">All releases</a>
        ${r.url ? ' · <a href="' + esc(r.url) + '">Release notes ↗</a>' : ''}
        ${doc ? ' · <a href="' + esc(doc.url) + '">Versioned API</a>' : ''}</p>
        ${r.downloads != null && r.downloads >= 0 ? '<p>' + r.downloads + ' release asset downloads</p>' : ''}</article>`,
      );
      return path;
    });
    const items = eventsFor(p);
    events.set(p.id, items);
    const feed = '/feed/pkg/' + p.id;
    feeds(context, feed, p.name, items);
    const community = `<p>Updates · ${links(feed)} · <a href="${path}.json">JSON</a></p>
      <details class="badges"><summary>README badges</summary>${badges(p, origin)}</details>`;
    panels.set(p.id, { versions, community });
  }
  const all = [...events.values()].flat();
  const collection = (rows: Insights['categories'], key: 'tag' | 'author') => {
    for (const row of rows) {
      if (key === 'author') write(api + '/authors/' + row.slug + '.json', row);
      feeds(
        context,
        '/feed/' + key + '/' + row.slug,
        row.name,
        row.packages.flatMap((id) => events.get(id) || []),
      );
    }
  };
  collection(categories, 'tag');
  collection(authors, 'author');
  const news: [string, string, Event[]][] = [
    ['/feed', 'Packages and releases', all.filter((e) => !e.commit).concat(weekly)],
    ['/feed/packages', 'New packages', all.filter((e) => !e.releaseKey && !e.commit)],
    ['/feed/releases', 'Releases', all.filter((e) => e.releaseKey)],
    ['/feed/nimony', 'Nimony', packages.filter((p) => p.nimony).flatMap((p) => events.get(p.id) || [])],
    ['/feed/weekly', 'Nim Weekly', weekly],
  ];
  for (const [path, name, items] of news) feeds(context, path, name, items);
  const sample = packages.find((p) => p.id === 'pixie') || packages[0];
  const root = api + '/packages/' + sample.id;
  const apiLink = (type: string) => `<a href="${root}${type ? '/' + type : ''}.json">${type || 'package'}</a>`;
  write(api + '/nimdirectory.nim', readFileSync(new URL('../client/nimdirectory.nim', import.meta.url)));
  page(
    '/developers/index.html',
    'Developer tools',
    'Read the public catalogue API, subscribe to feeds and share package badges.',
    `
    <article class="about"><h1>Developer tools</h1>
    <p>Static JSON and XML from the ${context.day} UTC build. No account or API key required.</p>
    <h2>Directory API v1</h2>
    <p><a href="/api/v1/packages.json">Packages</a> · <a href="/api/v1/tags.json">Tags</a> · <a href="/api/v1/authors.json">Repository owners</a> · <a href="/api/v1/analytics.json">Analytics</a></p>
    <p>Use the exact case-sensitive <code>id</code> from packages.json. Try ${packageLink(sample)} ·
      ${['', 'versions', 'dependencies', 'dependents', 'statistics', 'examples', 'symbols'].map(apiLink).join(' · ')}.</p>
    <p><a href="https://github.com/gabbhack/nimdirectory/blob/master/API.md">Schema and limitations</a> · <a href="/api/v1/nimdirectory.nim" download>Nim client</a></p>
    <h2>Markdown and AI tools</h2>
    <p>Start at <a href="/llms.txt">llms.txt</a>, <a href="/docs/llms.txt">API references</a> or <a href="/nimony/llms.txt">Nimony</a>.
    Read the <a href="/developers/index.md">Markdown guide</a> for package lookup, comparisons and version selection.</p>
    <p>Try <a href="/pkg/${sample.id}.md">${esc(sample.id)}.md</a> or <a href="${contextUrl(sample.id)}" download="${sample.id}-context.md">download context</a>.
    Copy for AI uses your clipboard. The directory does not send anything to an AI service.</p>
    <h2 id="feeds">Subscribe</h2><ul>${news.map(([path, name]) => `<li>${name} · ${links(path)}</li>`).join('')}</ul>
    <p>Individual feeds are available for <a href="/categories/">categories</a>, <a href="/author/">repository owners</a> and <a href="/packages/">packages</a>.</p>
    <h2>README badges</h2><p>Open a package and expand <strong>README badges</strong> to copy the Markdown. The images refresh when the directory is published.</p>
    <a href="https://github.com/nim-lang/packages/">Submit a package ↗</a></article>`,
    { markdown: true },
  );
  return panels;
}
