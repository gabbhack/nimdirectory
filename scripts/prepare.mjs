import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { statistics } from './statistics.mjs';
import { collect, repository, resolveRepos, webUrl } from './sources.mjs';
import { renderReadme } from './readme.mjs';

// Only display literal top-level fields. No NimScript evaluation, including
// tasks and conditional dependencies which may differ on the user's machine.
export function manifestFields(text = '') {
  const fields = { requires: [] };
  for (const line of text.split(/\r?\n/)) {
    const field = /^(author|version|license|description|compiler)\s*=\s*"([^"\\]+)"\s*(?:#.*)?$/i.exec(line);
    if (field) fields[field[1].toLowerCase()] = field[2];
    const deps = /^requires\b\s*\(?\s*((?:"[^"\\]+"\s*,?\s*)+)\)?\s*(?:#.*)?$/i.exec(line);
    if (deps) {
      for (const [, value] of deps[1].matchAll(/"([^"]+)"/g)) fields.requires.push(value.trim());
    }
  }
  fields.requires = [...new Set(fields.requires)];
  return fields;
}

export function prepare(pkg) {
  if (pkg.alias) return { name: pkg.name, alias: pkg.alias };
  const source = pkg.source || repository(pkg);
  const manifest = manifestFields(pkg.manifest?.text);
  const url = webUrl(source.url);
  const web = webUrl(pkg.web);
  let readme = '';
  try {
    readme = renderReadme(pkg.readme, source);
  } catch (error) {
    console.warn(`Can't render ${pkg.name}: ${error.message}`);
  }
  const summary = [...(pkg.description || manifest.description || `Read the documentation and installation instructions for ${pkg.name}.`).replace(/\s+/g, ' ').trim()];
  const manifestName = pkg.manifest?.name || '';
  const tag = manifestName.endsWith('.nimk') && /^v?\d+(?:\.\d+){1,3}$/.test(pkg.pnakTag) ? pkg.pnakTag : '';
  const pnakUrl = source.repo && !source.path && (manifestName.endsWith('.nimble') || tag) ? url + (tag ? `#${tag}` : '') : '';
  const fileUrl = file => file && source.blob ? source.blob + source.path + file.name : '';
  return {
    name: pkg.name, url, owner: source.repo?.split('/')[0], unlisted: pkg.unlisted,
    nimony: pkg.nimony || manifest.compiler?.toLowerCase() === 'nimony' ||
      (pkg.tags || []).some(tag => /^(nimony|nim[ -]?3)$/i.test(tag.trim())),
    method: pkg.method, tags: pkg.tags, description: pkg.description || manifest.description,
    web: web.replace(/\/$/, '') === url.replace(/\/$/, '') ? '' : web,
    docs: webUrl(pkg.docs) || webUrl(pkg.doc),
    license: (pkg.license === 'NOASSERTION' ? '' : pkg.license) || manifest.license,
    author: manifest.author || pkg.author, version: manifest.version, requires: manifest.requires,
    manifest: fileUrl(pkg.manifest), manifestName: pkg.manifest?.name,
    summary: summary.length > 200 ? summary.slice(0, 199).join('') + '…' : summary.join(''),
    pnakUrl, missingRepo: pkg.missingRepo, activity: pkg.activity,
    stars: pkg.stars, forks: pkg.forks, updated: pkg.updated?.slice(0, 10), archived: pkg.archived,
    release: pkg.release?.tagName, releaseUrl: webUrl(pkg.release?.url),
    readmeUrl: fileUrl(pkg.readme), readme,
  };
}

// Check only literal GitHub dependencies, not arbitrary package URLs. A
// successful lookup is not a claim that the project builds or installs.
export async function checkDependencies(packages, lookup = resolveRepos) {
  const projects = new Map();
  for (const pkg of packages) {
    if (!pkg.nimony || !pkg.pnakUrl) continue;
    const name = repository(pkg).repo.toLowerCase();
    const edges = pkg.requires.map(url => repository({ url }).repo?.toLowerCase()).filter(Boolean);
    projects.set(name, { pkg, edges });
  }
  const other = new Set([...projects.values()].flatMap(p => p.edges).filter(name => !projects.has(name)));
  if (!other.size) return;
  const aliases = await lookup([...other]);
  for (const [root, { pkg }] of projects) {
    const queue = new Set([root]);
    for (const repo of queue) {
      if (aliases.get(repo) === null) {
        pkg.missingRepo = repo;
        break;
      }
      const project = projects.get(aliases.get(repo) ?? repo);
      for (const edge of project?.edges ?? []) queue.add(edge);
    }
  }
}

if (import.meta.main) {
  mkdirSync('.cache', { recursive: true });
  const file = process.env.NIMDIR_SOURCE;
  const packages = file ? JSON.parse(readFileSync(file, 'utf8')) : await collect();
  await statistics(packages);
  console.log(`Preparing ${packages.length} records…`);
  const catalog = packages.map(prepare);
  if (process.env.NIMDIR_GITHUB === '1' && !file) {
    try { await checkDependencies(catalog); }
    catch (error) { console.warn(`Optional dependency check: ${error.message}`); }
  }
  writeFileSync('.cache/catalog.json', JSON.stringify(catalog));
}
