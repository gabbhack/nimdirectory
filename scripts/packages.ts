import { validName } from '../src/browser/package-id.ts';
import type { summarize } from './maintenance.ts';

export interface Release {
  tag: string;
  date: string;
  url?: string;
  publishedAt?: string;
  prerelease?: boolean;
  downloads?: number | null;
}

export interface Activity extends Partial<ReturnType<typeof summarize>> {
  repoId: number;
  created: string;
  issues: number;
  pulls: number;
  count: number;
  downloads: number | null;
  downloads7: number | null;
  downloads30: number | null;
  starChange7?: number;
  releases: Release[];
  charts: {
    title: string;
    note: string;
    width: number;
    peak: number;
    samples: { date: string; value: number; x: number; height: number }[];
  }[];
}

interface Link {
  text: string;
  id: string;
}

export interface Dependency extends Link {
  raw: string;
  kind: 'package' | 'url' | 'github' | 'compiler';
  name: string;
  constraint?: string;
  resolvedId?: string;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  license: string;
  url: string;
  web: string;
  docs: string;
  owner: string;
  author: string;
  version: string;
  updated: string;
  manifest: string;
  manifestName: string;
  manifestLookupFailed?: boolean;
  cachedManifestAt?: string | null;
  release: string;
  readmeName: string;
  markdown: string;
  readmeUrl: string;
  commit: string;
  registryUrl: string;
  subdir: string;
  nimRequirement: string;
  nimMin: string;
  kind: string;
  stable: string;
  stableUrl: string;
  prerelease: string;
  prereleaseUrl: string;
  latestTag: string;
  pnakTag: string;
  tooling: string[];
  platforms: string[];
  tags: string[];
  aliases: string[];
  requires: string[];
  dependencies: Dependency[];
  dependents: Link[];
  declaredDirect: number;
  resolvedDirect: number;
  unresolvedDirect: number;
  stars: number | null;
  forks: number | null;
  pnakUrl: string;
  missingRepo: string;
  summary: string;
  pnakRequirements: string[];
  activity: Activity;
  archived: boolean;
  nimony: boolean;
  unlisted: boolean;
  hasManifest: boolean;
  uncertainDependencies?: string[];
  activeDependents?: number;
  externalDependents?: number | null;
  externalOwners?: number | null;
}

export type PackageRecord = Partial<Omit<Package, 'activity'>> & {
  name: string;
  alias?: string;
  cachedCompiler?: boolean;
  activity?: Partial<Activity>;
};

export function packageId({ name, owner, unlisted }: Pick<PackageRecord, 'name' | 'owner' | 'unlisted'>) {
  if (typeof name !== 'string' || !validName(name)) throw Error('Invalid package name: ' + name);
  if (!unlisted) return name;
  if (!owner || !validName(owner)) throw Error('Invalid owner');
  return `nimony~${owner}~${name}`;
}

const key = (name: string) => name.toLowerCase().replaceAll('_', '');
const sibling = (owner: string, name: string) => (owner + '/' + name).toLowerCase();

export function parseDependency(raw: string): Dependency {
  const value = raw.trim();
  const url = /^https?:\/\//i.test(value);
  // A URL may contain ?subdir=..., while a package may have an adjacent == pin.
  const name = value.split(url ? /[\s<>#@^[]/ : /[\s<>=#@~^[]/, 1)[0];
  const kind = url ? 'url' : /^gh:/i.test(name) ? 'github' : /^nim$/i.test(name) ? 'compiler' : 'package';
  return { raw, kind, name, constraint: value.slice(name.length).trim() || undefined, text: raw, id: '' };
}

export function dependencyUrl(dep: Dependency) {
  if (dep.kind === 'github') return 'https://github.com/' + dep.name.slice(3);
  return dep.kind === 'url' ? dep.name : '';
}

function repositoryKey(url: string) {
  const [base, subdir] = url.split(/\?subdir=/i);
  return (
    base
      .toLowerCase()
      .replace(/\/$/, '')
      .replace(/\.git$/, '') + (subdir ? '?subdir=' + subdir.replace(/\/$/, '') : '')
  );
}

const count = (value?: number | null) => (value != null && value >= 0 ? value : null);

function normalize(row: PackageRecord): Package {
  const requirements = row.requires ?? [];
  return {
    id: packageId(row),
    name: row.name,
    description: row.description ?? '',
    license: row.license ?? '',
    url: row.url ?? '',
    web: row.web ?? '',
    docs: row.docs ?? '',
    owner: row.owner ?? '',
    author: row.author ?? '',
    version: row.version ?? '',
    updated: row.updated ?? '',
    manifest: row.manifest ?? '',
    manifestName: row.manifestName ?? '',
    manifestLookupFailed: row.manifestLookupFailed,
    cachedManifestAt: row.cachedManifestAt,
    release: row.release ?? '',
    readmeName: row.readmeName ?? '',
    markdown: row.markdown ?? '',
    readmeUrl: row.readmeUrl ?? '',
    commit: row.commit ?? '',
    registryUrl: row.registryUrl ?? '',
    subdir: row.subdir ?? '',
    nimRequirement: row.nimRequirement ?? '',
    nimMin: row.nimMin ?? '',
    kind: row.kind ?? '',
    stable: row.stable ?? '',
    stableUrl: row.stableUrl ?? '',
    prerelease: row.prerelease ?? '',
    prereleaseUrl: row.prereleaseUrl ?? '',
    latestTag: row.latestTag ?? '',
    pnakTag: row.pnakTag ?? '',
    tooling: row.tooling ?? [],
    platforms: row.platforms ?? [],
    tags: row.tags ?? [],
    aliases: [],
    requires: requirements,
    dependents: [],
    pnakRequirements: [],
    dependencies: row.dependencies?.map((dep) => ({ ...dep })) ?? requirements.map(parseDependency),
    declaredDirect: 0,
    resolvedDirect: 0,
    unresolvedDirect: 0,
    stars: count(row.stars),
    forks: count(row.forks),
    pnakUrl: row.pnakUrl ?? '',
    missingRepo: row.missingRepo ?? '',
    summary: row.summary ?? '',
    archived: !!row.archived,
    nimony: !!row.nimony,
    unlisted: !!row.unlisted,
    hasManifest: !!row.hasManifest,
    activity: {
      repoId: 0,
      created: '',
      issues: 0,
      pulls: 0,
      count: 0,
      charts: [],
      ...row.activity,
      downloads: count(row.activity?.downloads),
      downloads7: count(row.activity?.downloads7),
      downloads30: count(row.activity?.downloads30),
      releases: (row.activity?.releases ?? []).map((r) => ({ ...r, downloads: count(r.downloads) })),
    },
  };
}

function indexUnique<T>(map: Map<string, T | null>, key: string, value: T) {
  map.set(key, map.has(key) && map.get(key) !== value ? null : value);
}

function indexUrls<T>(map: Map<string, T | null>, pkg: PackageRecord, value: T) {
  for (const url of [pkg.url, pkg.registryUrl]) {
    if (!url) continue;
    const address = repositoryKey(url + (pkg.subdir ? '?subdir=' + pkg.subdir : ''));
    // A repository with multiple packages at this path cannot identify one of them.
    indexUnique(map, address, value);
  }
}

export function directDependencies(dependencies: Dependency[]) {
  const resolved = new Set<string>();
  const unresolved = new Set<string>();
  for (const dep of dependencies) {
    if (dep.kind === 'compiler') continue;
    if (dep.id) resolved.add(dep.id);
    else {
      const url = dependencyUrl(dep);
      unresolved.add(url ? repositoryKey(url) : key(dep.name));
    }
  }
  return { resolved, unresolved };
}

export function uncertainManifest(p: Package) {
  return p.cachedManifestAt !== undefined || (!p.hasManifest && !!(p.manifestName || p.manifestLookupFailed));
}

export function parsePackages(records: PackageRecord[], unavailable: PackageRecord[] = []) {
  const packages = records.filter((row) => row.alias == null).map(normalize);
  const cachedCompilers = new Set(records.filter((row) => row.cachedCompiler).map(packageId));
  const candidates = unavailable.map(normalize);
  const failedUrls = new Map<string, string | null>();
  for (const p of candidates) indexUrls(failedUrls, p, p.id);
  const byName = new Map<string, Package>(),
    byUrl = new Map<string, Package | null>();
  const spellings = new Map<string, string | null>();
  const byId = new Map<string, Package>();
  for (const p of packages) {
    if (byId.has(p.id)) throw Error('Duplicate package: ' + p.id);
    byId.set(p.id, p);
    if (!p.unlisted) {
      byName.set(p.name, p);
      indexUnique(spellings, key(p.name), p.name);
    }
    // Both the compiler field and the file extension can disappear during a failed lookup.
    const unknownFile = !p.manifestName || p.cachedManifestAt !== undefined;
    if (p.pnakUrl && (p.nimony || uncertainManifest(p))) candidates.push(p);
    else if (unknownFile && uncertainManifest(p) && !p.subdir && p.url.startsWith('https://github.com/'))
      candidates.push(p);
    indexUrls(byUrl, p, p);
  }

  const byOwner = new Map<string, Package>();
  const failedSiblings = new Map<string, string[]>();
  for (const [key, group] of Map.groupBy(candidates, (p) => sibling(p.owner, p.name))) {
    const local = group.filter((p) => p.nimony && p.pnakUrl);
    if (local.length === 1) byOwner.set(key, local[0]);
    const known = local.filter((p) => p.cachedManifestAt === undefined);
    // A confirmed sibling can lose its unique match, but no other sibling can become unique.
    if (known.length < group.length && known.length <= 1)
      failedSiblings.set(
        key,
        (known.length ? known : group).map((p) => p.id),
      );
  }

  const aliases = new Map<string, string | null>();
  for (const { name, alias } of records) {
    if (alias == null || byName.has(name)) continue;
    indexUnique(aliases, name, alias);
    indexUnique(spellings, key(name), name);
  }
  // Prefer an exact spelling at every hop. Fold case and underscores only when unambiguous.
  function lookup(name: string) {
    const seen = new Set<string>();
    while (!seen.has(name)) {
      seen.add(name);
      const spelling = byName.has(name) || aliases.has(name) ? name : spellings.get(key(name));
      if (!spelling) return;
      const target = byName.get(spelling);
      if (target) return target;
      const next = aliases.get(spelling);
      if (!next) return;
      name = next;
    }
  }
  for (const name of aliases.keys()) lookup(name)?.aliases.push(name);

  for (const p of packages) {
    // Qualify transitive unpinned pnak siblings once, even in a cycle.
    if (p.nimony && p.pnakUrl) {
      const queue = new Set([p]);
      for (const project of queue) {
        p.pnakRequirements.push(`requires "${project.pnakUrl}"`);
        for (const dep of project.dependencies) {
          if (dep.kind !== 'package' || dep.constraint) continue;
          const target = byOwner.get(sibling(p.owner, dep.name));
          if (target) queue.add(target);
        }
      }
    }

    const cached = cachedCompilers.has(p.id);
    for (const dep of p.dependencies) {
      const url = dependencyUrl(dep);
      const address = url && repositoryKey(url);
      const localKey = !address && (p.nimony || cached) && sibling(p.owner, dep.name);
      const local = localKey && byOwner.get(localKey);
      const selected = p.nimony && local;
      const target = address ? byUrl.get(address) : selected || lookup(dep.name);
      // Check the declared name before a registry alias can reclassify it as the compiler.
      const failed = address && !target && failedUrls.get(address);
      const possible =
        localKey && dep.kind === 'package' && (failedSiblings.get(localKey) ?? (cached && local && [local.id]));
      if (failed) (p.uncertainDependencies ??= []).push(failed);
      if (target && target !== p) {
        dep.id = dep.resolvedId = target.id;
        if (target.id.toLowerCase() === 'nim') dep.kind = 'compiler';
      }
      if (possible) {
        const registered = (selected ? lookup(dep.name) : target)?.id;
        if (possible.every((id) => id === registered)) continue;
        for (const id of [...possible, registered]) {
          if (id && id !== p.id && id.toLowerCase() !== 'nim') (p.uncertainDependencies ??= []).push(id);
        }
      }
    }
    const { resolved, unresolved } = directDependencies(p.dependencies);
    for (const id of resolved) byId.get(id)?.dependents.push({ id: p.id, text: p.name });
    p.resolvedDirect = resolved.size;
    p.unresolvedDirect = unresolved.size;
    p.declaredDirect = resolved.size + unresolved.size;
  }
  return packages;
}

export function searchRecord(p: Package) {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    tags: p.tags,
    license: p.license,
    url: p.url,
    owner: p.owner,
    aliases: p.aliases.length ? p.aliases : undefined,
    version: p.version || undefined,
    author: p.author || undefined,
    updated: p.updated || undefined,
    stars: p.stars ?? undefined,
    nimony: p.nimony || undefined,
    archived: p.archived || undefined,
  };
}
