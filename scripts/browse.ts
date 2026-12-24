import { readFileSync, readdirSync } from 'node:fs';
import { esc, packageLink, page, write } from './site.ts';

import type { AnalyticsPackage } from './insights-data.ts';
import type { Stats } from './history.ts';

export function browse({ packages, stats }: { packages: AnalyticsPackage[]; stats: Stats }) {
  const sorted = packages.toSorted((a, b) => a.name.localeCompare(b.name, 'en'));
  const groups = [...Map.groupBy(sorted, (p) => p.name[0].toUpperCase())];
  page(
    '/packages/index.html',
    'All packages',
    'Browse all Nim and Nimony packages by name.',
    `
    <h1>All packages</h1><p class="alphabet">${groups.map(([key]) => `<a href="#letter-${key}">${key}</a>`).join(' ')}</p>
    ${groups
      .map(
        ([key, members]) =>
          `<section id="letter-${key}"><h2>${key}</h2><ul class="directory-list">${members
            .map((p) => `<li>${packageLink(p)}${p.unlisted ? ' · ' + esc(p.owner) : ''}</li>`)
            .join('')}</ul></section>`,
      )
      .join('')}`,
  );

  const nimony = sorted.filter((p) => p.nimony).sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  const firstSeen = (p: AnalyticsPackage) => {
    const date = stats.packages?.[p.id]?.nimonySince;
    return date && date > (stats.registry?.[0]?.[0] ?? '') ? date : (p.registered ?? '');
  };
  const recent = nimony.filter(firstSeen);
  const tags = Map.groupBy(
    nimony.flatMap((p) => p.tags),
    (tag) => tag,
  );
  const growth = stats.registry?.slice(-30) ?? [];
  const delta = growth.length ? growth[growth.length - 1][2] - growth[0][2] : 0;
  const count = nimony.filter((p) => p.pnakUrl).length;
  page(
    '/nimony/index.html',
    'Nimony packages',
    'Explore Nimony libraries, examples, compatibility and setup with pnak and nimk.',
    `
    <article class="ix"><h1>Nimony</h1>
    <p>${nimony.length} projects · ${count} with a verified .nimble manifest · ${nimony.reduce((n, p) => n + p.examples.length, 0)} examples</p>
    <nav class="ix-nav" aria-label="Nimony"><a href="/?nimony=1">Search Nimony</a><a href="/compilers.html">Compiler trends</a><a href="/feed/nimony.xml">RSS</a><a href="/feed/nimony.atom.xml">Atom</a></nav>
    <p>These projects declare support through manifests, tags or topics. A successful build is listed separately when observed.</p>
    ${growth.length > 1 ? `<p>${delta > 0 ? '+' : ''}${delta} projects since ${growth[0][0]}.</p>` : ''}
    <h2>Install a project</h2>
    <p>For <strong>pnak</strong>, copy the package’s <code>requires</code> lines into your .nimble file and run <code>pnak fetch</code>.
    For <strong>nimk</strong>, use <code>nimk add &lt;repository URL&gt;</code>. Check each package for the available installers and version.</p>
    ${
      recent.length
        ? `<h2>Recently listed</h2><p>${recent
            .sort((a, b) => firstSeen(b).localeCompare(firstSeen(a)))
            .slice(0, 5)
            .map(packageLink)
            .join(' · ')}</p>`
        : ''
    }
    <h2>Categories</h2><p>${[...tags]
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 12)
      .map(([tag, rows]) => `<a href="/?nimony=1&amp;tag=${encodeURIComponent(tag)}">${esc(tag)} (${rows.length})</a>`)
      .join(' · ')}</p>
    <h2>Projects by stars</h2><ul class="project-list">${nimony
      .map((p) => {
        const match = packages.find((other) => !other.nimony && other.name.toLowerCase() === p.name.toLowerCase());
        const compiled = p.builds.find((b) => b.compiled && b.commit === p.commit && /nimony/i.test(b.compiler));
        return `<li><strong>${packageLink(p)}</strong> ${p.stars != null ? ' · ★ ' + p.stars : ''} · ${esc(p.owner)}
        <p>${esc(p.description)}</p><small>${compiled ? esc(compiled.compiler) + ' build passed' : 'Declared support'}
        ${p.docUrl ? ` · <a href="${esc(p.docUrl)}">Documentation</a>` : ''}
        ${p.examples.length ? ` · <a href="${esc(p.examplesUrl)}">${p.examples.length} examples</a>` : ''}
        · <a href="/compare.html?packages=${p.id}${match ? ',' + match.id : ''}">Compare with Nim</a></small></li>`;
      })
      .join('')}</ul></article>`,
    { markdown: true, style: '/css/insights.css', image: '/previews/nimony.jpg' },
  );

  page(
    '/404.html',
    'Page not found',
    'Search for another package in the directory.',
    `
    <article class="about"><h1>Page not found</h1>
    <p>Try <a href="/" id="retry">searching the directory</a> or browse <a href="/packages/">all packages</a>.</p>
    <ul id="suggestions"></ul></article>`,
    { script: '/js/missing.js' },
  );
}

if (import.meta.main) sitemap('https://' + readFileSync('dist/CNAME', 'utf8').trim());

export function sitemap(origin: string) {
  const paths = readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .filter((p) => p.endsWith('.html') && !['404.html', 'following/index.html'].includes(p))
    .sort();
  const header = '<?xml version="1.0" encoding="UTF-8"?>\n';
  const xml = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  const maps: string[] = [];
  for (let i = 0; i < paths.length; i += 50000) {
    const file = paths.length > 50000 ? '/sitemap-' + maps.length + '.xml' : '/sitemap.xml';
    maps.push(file);
    const entries = paths
      .slice(i, i + 50000)
      .map((p) => `<url><loc>${esc(origin + ('/' + p).replace(/\/index\.html$/, '/'))}</loc></url>`);
    write(file, header + `<urlset ${xml}>` + entries.join('\n') + '</urlset>');
  }
  if (maps.length > 1)
    write(
      '/sitemap.xml',
      header +
        `<sitemapindex ${xml}>` +
        maps.map((file) => `<sitemap><loc>${esc(origin + file)}</loc></sitemap>`).join('') +
        '</sitemapindex>',
    );
  write('/robots.txt', 'Sitemap: ' + origin + '/sitemap.xml\n');
}
