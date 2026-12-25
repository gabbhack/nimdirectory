import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { existsSync, readFileSync } from 'node:fs';
import { verifyMarkdown } from './verify-markdown.ts';
import type { Package } from '../src/browser/search/catalog.ts';
import type { packageData } from './publish.ts';
import { readSnapshot } from './docs-data.ts';
import { readHistory, validateHistory } from './history.ts';
import { readJson, snapshotFile, decodeSnapshot } from './snapshot.ts';
import { catalogId } from './catalog.ts';
import { review2026 } from './review-model.ts';

const origin = 'https://' + readFileSync('dist/CNAME', 'utf8').trim();
function checkMetadata(html: string, page: string) {
  const head = html.split('</head>', 1)[0];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = head.match(/<meta name="description" content="([^"]*)">/)?.[1];
  assert(title && description !== undefined, page);
  assert(head.includes(`<link rel="canonical" href="${origin}${page}">`), page);
  assert(head.includes(`<meta property="og:url" content="${origin}${page}">`), page);
  assert(head.includes('<meta property="og:type" content="website">'), page);
  assert(head.includes(`<meta property="og:title" content="${title}">`), page);
  assert(head.includes(`<meta property="og:description" content="${description}">`), page);
  assert(head.includes('<meta name="twitter:card" content="summary">'), page);
  assert(head.includes(`<meta name="twitter:title" content="${title}">`), page);
  assert(head.includes(`<meta name="twitter:description" content="${description}">`), page);
  assert.doesNotMatch(head, /(?:property|name)="(?:og|twitter):image/, page);
  for (const prefix of ['', origin]) {
    assert(!head.includes(`href="${prefix}/previews/`) && !head.includes(`src="${prefix}/previews/`), page);
  }
}
assert(!existsSync('dist/previews'), 'Unexpected link preview files');
checkMetadata(readFileSync('dist/index.html', 'utf8'), '/');
checkMetadata(readFileSync('dist/about.html', 'utf8'), '/about.html');
const analytics = readFileSync('dist/analytics.html', 'utf8');
checkMetadata(analytics, '/analytics.html');
const packages: Package[] = JSON.parse(readFileSync('dist/js/packages.json', 'utf8'));
const initial: { all: Package[]; nimony: Package[]; catalogId: string } = JSON.parse(
  readFileSync('dist/js/initial.json', 'utf8'),
);
const popular = packages.toSorted((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
assert.deepEqual(initial.all, popular.slice(0, 25), 'First page order does not match pagination');
assert.deepEqual(initial.nimony, popular.filter((p) => p.nimony).slice(0, 25));
assert(Buffer.byteLength(JSON.stringify(initial)) < 64 * 1024, 'Initial package payload over 64 KiB');
const ordered = packages.map((p) => p.id).sort();
const ids = new Map(ordered.map((id, i) => [id, i]));
assert.equal(ids.size, packages.length, 'Duplicate package pages');
assert.equal(initial.catalogId, catalogId(ordered), 'Inconsistent catalogue IDs');
for (const page of [readFileSync('dist/index.html', 'utf8'), analytics]) {
  for (const [, id, section] of page.matchAll(/href="\/pkg\/([^"/]+)\.html#([^"]+)"/g)) {
    assert(
      ids.has(id) && readFileSync(`dist/pkg/${id}.html`, 'utf8').includes(`id="${section}"`),
      `Broken ranking: ${id}#${section}`,
    );
  }
}

const api: ReturnType<typeof packageData>[] = JSON.parse(readFileSync('dist/api/v1/packages.json', 'utf8'));
assert.deepEqual(api.map((p) => p.id).sort(), ordered, 'API and catalogue disagree');
verifyMarkdown();
const hosted = api.filter((p) => p.id !== 'std' && (p.docStatus === 'full' || p.docStatus === 'source'));
assert(hosted.length, 'Missing hosted package documentation');
const docsIndex = readFileSync('dist/docs/index.html', 'utf8');
const samples = new Map<string, string>();
for (const symbol of JSON.parse(readFileSync('dist/js/symbols.json', 'utf8'))) {
  if (symbol.name && symbol.signature) samples.set(symbol.id, symbol.url);
}
// Follow one indexed symbol per hosted package from the directory to its declaration.
for (const { id, docs } of hosted) {
  assert.equal(docs, `/docs/${id}/latest/`);
  assert(docsIndex.includes(`href="${docs}"`), `Missing documentation link for ${id}`);
  const url = samples.get(id);
  assert(url && url.startsWith(`/docs/${id}/`), `Missing API symbols for ${id}`);
  const [page, anchor] = url.split('#');
  const overview = readFileSync('dist' + docs + 'index.html', 'utf8');
  assert(overview.includes(`href="${page}"`), `Missing module link for ${id}`);
  assert(anchor && readFileSync('dist' + page, 'utf8').includes(`id="${anchor}"`), `Broken API symbol: ${url}`);
}
assert(existsSync('dist/sitemap.xml') && existsSync('dist/robots.txt'), 'Missing sitemap or robots file');
for (const p of api) {
  const path = 'dist/api/v1/packages/' + p.id;
  assert.equal(JSON.parse(readFileSync(path + '.json', 'utf8')).id, p.id);
  for (const key of ['examples', 'dependents'] as const) {
    assert.equal(JSON.parse(readFileSync(path + '/' + key + '.json', 'utf8')).length, p[key], p.id + ' ' + key);
  }
  for (const file of [
    'badge/' + p.id + '/version.svg',
    'feed/pkg/' + p.id + '.xml',
    'feed/pkg/' + p.id + '.atom.xml',
  ]) {
    assert(existsSync('dist/' + file), file);
  }
}
const readmes = packages.filter((p) => {
  const html = readFileSync(`dist/pkg/${p.id}.html`, 'utf8');
  checkMetadata(html, `/pkg/${p.id}.html`);
  assert(html.includes(`data-pagefind-sort="catalog:${ids.get(p.id)}"`), `Wrong search position: ${p.id}`);
  assert(html.includes(`data-pagefind-filter="catalogId:${initial.catalogId}"`), `Wrong search catalogue: ${p.id}`);
  for (const [, target] of html.matchAll(/href="\/pkg\/([^"/]+)\.html"/g)) {
    assert(ids.has(target), `Missing package link: ${p.id} -> ${target}`);
  }
  return !html.includes('No README preview available.');
}).length;
const nimony = packages.filter((p) => p.nimony).length;
const stats = packages.filter((p) => p.stars != null).length;
const snapshot = decodeSnapshot(readJson(snapshotFile), origin);
const day = snapshot.asOfUtc.slice(0, 10);
if (day >= '2026-01-01')
  assert.deepEqual(readJson('dist/review-2026.json'), review2026, 'The December 25 edition changed');
const published = readHistory('dist/stats.json');
assert(published, 'Missing history in the generated site');
const previous = readHistory();
validateHistory(previous, published, day);
if (process.env.NIMDIR_REPLAY === 'true') {
  assert(isDeepStrictEqual(published, previous), 'Replay changed published history');
  assert(process.env.NIMDIR_DOCS, 'Replay requires the published documentation');
  assert(
    isDeepStrictEqual(snapshot.documentation.snapshot, readSnapshot(process.env.NIMDIR_DOCS)),
    'Replay changed documentation',
  );
}
assert(
  JSON.stringify(published) === JSON.stringify(snapshot.stats),
  'Published history differs from prepared snapshot',
);
const { history, observed, coverage } = published;
assert.equal(coverage?.day, day, 'History was generated for a different date');
console.log(
  `Verifying ${packages.length} packages, ${nimony} Nimony, ${stats} GitHub stats, ${observed} observed repositories, ${readmes} READMEs`,
);
// Keep the last published site if a source failed or returned partial data.
assert(packages.length >= 2000, 'Registry is incomplete');
assert(nimony > 0, 'Missing Nimony projects');
assert(observed > packages.length * 0.7, 'Too few repositories observed in this build');
assert(Object.keys(history).length >= observed, 'Missing repository history');
assert(stats >= packages.length * 0.75, 'GitHub metadata unavailable');
assert(readmes >= packages.length * 0.65, 'Too many missing README previews');
assert(coverage, 'Missing snapshot coverage');
assert(coverage.manifests >= packages.length * 0.75, 'Too many missing manifests');
assert(coverage.resolved >= packages.length * 0.6, 'Incomplete dependency graph');
assert(existsSync('dist/pagefind/pagefind-entry.json'), 'Missing full-text index');
