import { readFileSync, writeFileSync } from 'node:fs';
import { browse } from './browse.mjs';
import { buildFollowing } from './follow.mjs';
import { publish } from './publish.mjs';
import { buildInsights, ownerKey, slug } from './insights.mjs';
import { buildCompare } from './compare.mjs';
import { buildDiscovery } from './discover.mjs';
import { buildLlms } from './llms.mjs';
import { buildDocs } from './docs.mjs';
import { previews, write } from './site.mjs';
import { updatePackageHistory } from './history.mjs';

const packages = JSON.parse(readFileSync('.cache/packages.json'));
const stats = JSON.parse(readFileSync('public/stats.json'));
const byId = new Map(packages.map(p => [p.id, p]));
const day = new Date().toISOString().slice(0, 10);
const origin = 'https://' + readFileSync('public/CNAME', 'utf8').trim();
const context = { packages, byId, stats, day, origin };
updatePackageHistory(context);
writeFileSync('public/stats.json', JSON.stringify(stats));

await buildDocs(context);
for (const row of JSON.parse(readFileSync('.cache/catalog.json'))) {
  if (row.alias) continue;
  const id = row.unlisted ? `nimony~${row.owner}~${row.name}` : row.name;
  byId.get(id).markdown = row.markdown;
}
buildDiscovery(context);
buildCompare(context);
const insights = buildInsights({ ...context, feeds: true });
buildLlms(context, insights);
publish(context, insights);
browse(context);
buildFollowing(context);
previews.set('/previews/analytics.jpg', { name: 'The Nim ecosystem', description: `${packages.length.toLocaleString('en')} packages · ${stats.observed.toLocaleString('en')} GitHub repositories · Trends, adoption and releases through ${day}.` });
const revisions = packages.filter(p => !p.unlisted && p.id.length <= 128 && p.url.startsWith('https://github.com/'))
  .map(p => [p.id, p.commit || p.stable || '']);
write('/js/revisions.js', 'export const revisions = ' + JSON.stringify(Object.fromEntries(revisions)) + ';\n');
writeFileSync('.cache/previews.json', JSON.stringify([...previews]));
writeFileSync('.cache/panels.json', JSON.stringify(Object.fromEntries(packages.map(p => [p.id, {
  insights: p.insightsHtml, owner: ownerKey(p) ? '/author/' + slug(ownerKey(p)) + '.html' : '',
  categories: p.tags.map(tag => '/categories/' + slug(tag) + '.html'),
  related: p.relatedHtml, community: p.community, versions: p.versions,
  docs: p.docStatus === 'external' ? '' : p.docUrl || '', examples: p.examplesUrl, count: p.examples.length,
}]))));
