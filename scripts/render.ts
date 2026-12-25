import { copyFileSync, globSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { browse, sitemap } from './browse.ts';
import { buildFollowing } from './follow.ts';
import { publish } from './publish.ts';
import { buildInsights } from './insights.ts';
import { buildReview } from './review.ts';
import { reviewLinks } from './review-model.ts';
import { buildCompare } from './compare.ts';
import { buildDiscovery } from './discover.ts';
import { buildLlms } from './llms.ts';
import { buildDocs } from './docs.ts';
import { page, beginPages, copyAssets, write } from './site.ts';
import { renderReadme } from './readme.ts';
import { repository } from './sources.ts';
import type { Snapshot } from './snapshot.ts';
import { rankings } from './rankings.ts';
import { packagePage } from '../src/templates/package.ts';
import { homePage, aboutPage, ecosystemPage } from '../src/templates/directory.ts';

export async function render(catalog: Snapshot) {
  const { stats, origin, asOfUtc, registry, documentation } = catalog;
  const day = asOfUtc.slice(0, 10);
  rmSync('dist', { recursive: true, force: true });
  beginPages(asOfUtc);
  execFileSync('node_modules/.bin/tsc', ['-p', 'tsconfig.browser.json'], { stdio: 'inherit' });
  mkdirSync('dist/fonts', { recursive: true });
  const inter = 'node_modules/@fontsource-variable/inter';
  copyFileSync(inter + '/files/inter-latin-wght-normal.woff2', 'dist/fonts/inter.woff2');
  copyFileSync(inter + '/LICENSE', 'dist/fonts/LICENSE.txt');
  copyFileSync('node_modules/fuse.js/dist/fuse.basic.min.mjs', 'dist/js/fuse.js');
  copyFileSync('node_modules/fuse.js/LICENSE', 'dist/js/fuse.LICENSE.txt');

  write('/stats.json', stats);
  const readmes = new Map(
    catalog.packages.map((p) => {
      const source = repository({ url: p.url, subdir: p.subdir.replace(/\/$/, '') });
      return [p.id, renderReadme({ name: p.readmeName, text: p.markdown }, source)];
    }),
  );
  const docs = buildDocs({ packages: catalog.packages, origin }, documentation);
  const discovery = buildDiscovery(docs);
  const comparison = buildCompare({ ...discovery, day, readmes });
  const insights = buildInsights({ ...comparison, stats, day, feeds: true }, registry);
  const { packages, byId } = insights;
  const context = { packages, byId, stats, day, origin };
  buildLlms(context, insights, readmes);
  const panels = publish(context, insights);
  browse(context);
  buildFollowing(context);
  const data = rankings(packages, day);
  page(
    '/index.html',
    'Nim Package Directory',
    'Search Nim and Nimony packages, READMEs and examples. Explore versions, dependencies and installation instructions.',
    homePage(packages.length, data, docs.symbols.length, day >= '2026-12-01' && day < '2027-02-01'),
    {
      fullTitle: true,
      style: '/css/discover.css',
      head:
        '<link rel="modulepreload" href="/js/search.js">' +
        '<link rel="modulepreload" href="/js/docs-search.js">' +
        '<link rel="modulepreload" href="/js/package-id.js">',
    },
  );
  page(
    '/about.html',
    'About · Nim Package Directory',
    'How Nim Directory indexes packages, finds Nimony projects and collects repository statistics.',
    aboutPage,
    { fullTitle: true },
  );
  for (const [path, dashboard] of Object.entries(insights.dashboards)) {
    page(
      path,
      'Nim ecosystem · Nim Package Directory',
      'The Nim ecosystem in numbers: package rankings, new projects, release activity, downloads and the dependencies behind Nim libraries.',
      ecosystemPage(packages.length, data, path, dashboard),
      {
        fullTitle: true,
        markdown: path === '/analytics.html',
        style: '/css/analytics.css',
        head: '<link rel="stylesheet" href="/css/insights.css">',
        script: '/js/insights.js',
      },
    );
  }
  for (const [i, p] of packages.entries()) {
    const panel = panels.get(p.id);
    if (!panel) throw Error('Missing package panel: ' + p.id);
    const title = p.name + (p.unlisted ? ' by ' + p.owner + ' · Nimony' : '') + ' · Nim Package Directory';
    page(
      '/pkg/' + p.id + '.html',
      title,
      p.summary,
      packagePage(p, i, discovery.catalogId, {
        ...panel,
        readme: readmes.get(p.id) ?? '',
        insights: insights.panels.get(p.id) ?? '',
        related: comparison.panels.get(p.id) ?? '',
      }),
      {
        fullTitle: true,
        markdown: true,
        style: '/css/insights.css',
        script: '/js/context.js',
      },
    );
  }
  const revisions = packages
    .filter((p) => !p.unlisted && p.id.length <= 128 && p.url.startsWith('https://github.com/'))
    .map((p) => [p.id, p.commit || p.stable || '']);
  write('/js/revisions.js', 'export const revisions = ' + JSON.stringify(Object.fromEntries(revisions)) + ';\n');
  copyAssets();
  if (day >= '2026-01-01') await buildReview(reviewLinks(registry, insights.registry, byId));
  const assets = globSync(['dist/js/**/*.js', 'dist/css/**/*.css'], {
    exclude: ['dist/js/fuse.js', 'dist/js/revisions.js'],
  });
  execFileSync(
    'node_modules/.bin/esbuild',
    [...assets, '--minify', '--target=es2024', '--outbase=dist', '--outdir=dist', '--allow-overwrite'],
    { stdio: 'inherit' },
  );
  sitemap(origin);
  execFileSync('node_modules/.bin/pagefind', ['--site', 'dist', '--glob', 'pkg/*.html'], { stdio: 'inherit' });
}
