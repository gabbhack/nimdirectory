import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { collect, repository, webUrl } from './sources.mjs';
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
  const fileUrl = file => file && source.blob ? source.blob + source.path + file.name : '';
  return {
    name: pkg.name, url, owner: source.repo?.split('/')[0], unlisted: pkg.unlisted,
    nimony: pkg.nimony || manifest.compiler?.toLowerCase() === 'nimony',
    method: pkg.method, tags: pkg.tags, description: pkg.description || manifest.description,
    web: web.replace(/\/$/, '') === url.replace(/\/$/, '') ? '' : web,
    docs: webUrl(pkg.docs) || webUrl(pkg.doc),
    license: (pkg.license === 'NOASSERTION' ? '' : pkg.license) || manifest.license,
    author: manifest.author || pkg.author, version: manifest.version, requires: manifest.requires,
    manifest: fileUrl(pkg.manifest), manifestName: pkg.manifest?.name,
    stars: pkg.stars, forks: pkg.forks, updated: pkg.updated?.slice(0, 10), archived: pkg.archived,
    release: pkg.release?.tagName, releaseUrl: webUrl(pkg.release?.url),
    readmeUrl: fileUrl(pkg.readme), readme,
  };
}

if (import.meta.main) {
  mkdirSync('.cache', { recursive: true });
  const file = process.env.NIMDIR_SOURCE;
  const packages = file ? JSON.parse(readFileSync(file, 'utf8')) : await collect();
  console.log(`Preparing ${packages.length} records…`);
  writeFileSync('.cache/catalog.json', JSON.stringify(packages.map(prepare)));
}
