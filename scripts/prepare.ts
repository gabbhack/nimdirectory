import { Effect } from 'effect';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { statistics } from './statistics.ts';
import { collect, repository, resolveRepos, webUrl } from './sources.ts';
import { renderReadme } from './readme.ts';
import { dependencyUrl, parseDependency, parsePackages } from './packages.ts';
import { readHistory, updatePackageHistory, validateHistory } from './history.ts';
import type { SourcePackage } from './sources.ts';
import type { SourceFile } from './files.ts';
import type { PackageRecord } from './packages.ts';

// Skip code embedded in block comments and multi-line strings. Preserve hashes
// inside literal URLs and indentation, which determines scope in NimScript.
function* lines(text: string) {
  let blocks = 0, triple = false;
  for (const raw of text.split(/\r?\n/)) {
    let quoted = false, i = 0;
    for (; i < raw.length; i++) {
      if (blocks) {
        if (raw.startsWith('#[', i)) { blocks++; i++; }
        else if (raw.startsWith(']#', i)) { blocks--; i++; }
      } else if (!quoted && raw.startsWith('"""', i)) {
        triple = !triple;
        i += 2;
      } else if (!triple) {
        if (quoted && raw[i] === '\\') i++;
        else if (raw[i] === '"') quoted = !quoted;
        else if (!quoted && raw.startsWith('#[', i)) { blocks++; i++; }
        else if (!quoted && raw[i] === '#') break;
      }
    }
    const line = raw.slice(0, i).trimEnd();
    if (line && !blocks && !triple) yield line;
  }
}

// Parse complete literal calls only. A computed argument must never turn
// into an unconditional dependency or consume the next top-level statement.
export function manifestFields(text = '') {
  const fields: {requires: string[], kind?: string, author?: string, version?: string, license?: string,
    description?: string, compiler?: string} = { requires: [] };
  let call;
  for (const line of lines(text)) {
    if (/^\S/.test(line) && line !== ')') {
      call = undefined;
      const field = /^(author|version|license|description|compiler)\s*=\s*"([^"\\]+)"$/i.exec(line);
      if (field) Object.assign(fields, { [field[1].toLowerCase()]: field[2] });
      if (/^bin\s*=\s*@?\[\s*"/i.test(line)) fields.kind = 'application';
      if (/^requires\b/i.test(line)) call = line.slice(8).trimStart();
    } else if (call != null) {
      call += ' ' + line.trim();
    }
    if (call == null || call.endsWith(',') || (call.startsWith('(') && !call.endsWith(')'))) continue;
    const values = call.startsWith('(') ? call.slice(1, -1).trim().replace(/,$/, '') : call;
    if (/^"[^"\\]+"(?:\s*,\s*"[^"\\]+")*$/.test(values)) {
      for (const [, value] of values.matchAll(/"([^"]+)"/g)) {
        // Nimble also accepts a comma list in one string. Bracketed feature
        // lists belong to the preceding dependency.
        for (const [part] of value.matchAll(/(?:[^,\[]|\[[^\]]*\])+/g)) {
          if (part.trim()) fields.requires.push(part.trim());
        }
      }
    }
    call = undefined;
  }
  fields.requires = [...new Set(fields.requires)];
  return fields;
}

function licenseName(license = '') {
  const name = license.trim();
  if (/^mit(?: license)?$/i.test(name)) return 'MIT';
  if (/^apache(?: license)?[ -]?v?2(?:\.0)?$/i.test(name)) return 'Apache-2.0';
  const bsd = /^bsd[ -]?([23])(?:[ -]?clause)?$/i.exec(name);
  if (bsd) return `BSD-${bsd[1]}-Clause`;
  return name;
}

export function prepare(pkg: SourcePackage): PackageRecord {
  if (pkg.alias) return { name: pkg.name, alias: pkg.alias };
  const registered = pkg.source || repository(pkg);
  const canonical = pkg.github?.name ? repository({ url: 'https://github.com/' + pkg.github.name }) : undefined;
  const source = canonical?.repo ? { ...canonical, path: registered.path || '' } : registered;
  const manifest = manifestFields(pkg.manifest?.text);
  const url = webUrl(source.url);
  const web = webUrl(pkg.web);
  const owner = (source.repo || source.gitlab)?.split('/')[0] ||
    (source.blob && new URL(url).pathname.split('/')[1].replace(/^~/, ''));
  const tags = [...new Set((pkg.tags || []).map(t => t.trim().toLowerCase()).filter(Boolean))];
  const platforms = tags.filter(t => /^(?:linux|windows|macos|android|ios|freebsd|wasm|javascript)$/i.test(t));
  const kind = manifest.kind || (tags.includes('library') ? 'library' : '');
  const dependencies = manifest.requires.map(parseDependency);
  const nimRequirement = dependencies.filter(dep => dep.kind === 'compiler')
    .map(dep => dep.constraint).filter(Boolean).join(' & ');
  const nimMin = /^(?:>=|==)\s*(\d+(?:\.\d+){0,2})$/.exec(nimRequirement)?.[1];
  const releases = pkg.activity?.releases || [];
  const stable = releases.find(r => !r.prerelease);
  const preview = releases.find(r => r.prerelease);
  let readme = '';
  try {
    readme = renderReadme(pkg.readme, source);
  } catch (error) {
    console.warn(`Can't render ${pkg.name}: ${error}`);
  }
  const summary = [...(pkg.description || manifest.description || `Read the documentation and installation instructions for ${pkg.name}.`).replace(/\s+/g, ' ').trim()];
  const manifestName = pkg.manifest?.name || '';
  const tag = manifestName.endsWith('.nimk') && /^v?\d+(?:\.\d+){1,3}$/.test(pkg.pnakTag ?? '') ? pkg.pnakTag : '';
  const pnakUrl = source.repo && !source.path && (manifestName.endsWith('.nimble') || tag) ? url + (tag ? `#${tag}` : '') : '';
  const fileUrl = (file?: SourceFile) => file && source.blob ? source.blob + source.path + file.name : '';
  return {
    name: pkg.name, url, owner, unlisted: pkg.unlisted, subdir: source.path,
    registryUrl: registered.url !== url ? webUrl(registered.url) : '',
    commit: pkg.github?.commit, tooling: pkg.tooling, platforms, kind, nimRequirement, nimMin,
    nimony: pkg.nimony || manifest.compiler?.toLowerCase() === 'nimony' || tags.some(tag => /^(nimony|nim[ -]?3)$/.test(tag)),
    dependencies, tags, description: pkg.description || manifest.description,
    web: web.replace(/\/$/, '') === url.replace(/\/$/, '') ? '' : web,
    docs: webUrl(pkg.docs) || webUrl(pkg.doc),
    license: licenseName((pkg.license === 'NOASSERTION' ? '' : pkg.license) || manifest.license),
    author: manifest.author || pkg.author, version: manifest.version, requires: manifest.requires,
    manifest: fileUrl(pkg.manifest), manifestName: pkg.manifest?.name, hasManifest: pkg.manifest?.text != null,
    summary: summary.length > 200 ? summary.slice(0, 199).join('') + '…' : summary.join(''),
    pnakUrl, missingRepo: pkg.missingRepo, activity: pkg.activity,
    stars: pkg.stars, forks: pkg.forks, updated: pkg.updated?.slice(0, 10), archived: pkg.archived,
    release: pkg.release?.tagName,
    stable: stable?.tag || pkg.release?.tagName, stableUrl: webUrl(stable ? stable.url : pkg.release?.url),
    prerelease: preview?.tag, prereleaseUrl: webUrl(preview?.url),
    latestTag: pkg.github?.latestTag, pnakTag: tag, markdown: pkg.readme?.text || '',
    readmeUrl: fileUrl(pkg.readme), readme,
  };
}

// Check only literal GitHub dependencies, not arbitrary package URLs. A
// successful lookup is not a claim that the project builds or installs.
export async function checkDependencies<T extends PackageRecord>(packages: T[], lookup = resolveRepos) {
  const projects = new Map<string, {pkg: T, edges: string[]}>();
  for (const pkg of packages) {
    if (!pkg.nimony || !pkg.pnakUrl) continue;
    const name = repository(pkg).repo?.toLowerCase();
    if (!name) continue;
    const edges = (pkg.dependencies ?? []).map(dep => repository({ url: dependencyUrl(dep) }).repo?.toLowerCase()).filter(repo => repo !== undefined);
    projects.set(name, { pkg, edges });
  }
  const other = new Set([...projects.values()].flatMap(p => p.edges).filter(name => !projects.has(name)));
  if (!other.size) return packages;
  const aliases = await lookup([...other]);
  const missing = new Map<T, string>();
  for (const [root, { pkg }] of projects) {
    const queue = new Set([root]);
    for (const repo of queue) {
      if (aliases.get(repo) === null) {
        missing.set(pkg, repo);
        break;
      }
      const project = projects.get(aliases.get(repo) ?? repo);
      for (const edge of project?.edges ?? []) queue.add(edge);
    }
  }
  return packages.map(p => missing.has(p) ? { ...p, missingRepo: missing.get(p) } : p);
}

export const prepareCatalog = Effect.fnUntraced(function* (day: string) {
  const file = process.env.NIMDIR_SOURCE;
  const previous = readHistory();
  if (!file) mkdirSync('.cache', { recursive: true });
  const rows: SourcePackage[] = file ? JSON.parse(readFileSync(file, 'utf8')) : yield* collect();
  if (!Array.isArray(rows) || !rows.length) throw Error('Empty or invalid package source');
  const { activities, stats } = yield* Effect.promise(() => statistics(rows, day, previous));
  console.log(`Preparing ${rows.length} records…`);
  let packages = parsePackages(rows.map(pkg => prepare({
    ...pkg, activity: (pkg.github && activities.get(pkg.github.id)) ?? pkg.activity,
  })));
  if (!packages.length) throw Error('No packages to publish');
  if (process.env.NIMDIR_GITHUB === '1' && !file) {
    const checked = yield* Effect.result(Effect.tryPromise(() => checkDependencies(packages)));
    if (checked._tag === 'Success') packages = checked.success;
    else console.warn('Optional dependency check:', checked.failure);
  }
  // Pagefind uses canonical ASCII ID positions, independently of registry order.
  packages.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  const byId = new Map(packages.map(p => [p.id, p]));
  const result = updatePackageHistory({ packages, byId, stats, day });
  validateHistory(previous, result.stats, day);
  return { packages: result.packages, stats: result.stats };
});

if (import.meta.main) {
  const { day } = await import('./time.ts');
  const catalog = await Effect.runPromise(prepareCatalog(day));
  mkdirSync('.build', { recursive: true });
  writeFileSync('.build/catalog.json', JSON.stringify(catalog));
}
