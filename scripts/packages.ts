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
    samples: {date: string, value: number, x: number, height: number}[];
  }[];
}

interface Link { text: string; id: string }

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
  release: string;
  readme: string;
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
  activeDependents?: number;
  externalDependents?: number | null;
  externalOwners?: number | null;
}

export type PackageRecord = Partial<Omit<Package, 'activity'>> & {
  name: string;
  alias?: string;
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
  const name = value.split(url ? /[\s<>#@^\[]/ : /[\s<>=#@~^\[]/, 1)[0];
  const kind = url ? 'url' : /^gh:/i.test(name) ? 'github' : /^nim$/i.test(name) ? 'compiler' : 'package';
  return { raw, kind, name, constraint: value.slice(name.length).trim() || undefined, text: raw, id: '' };
}

export function dependencyUrl(dep: Dependency) {
  if (dep.kind === 'github') return 'https://github.com/' + dep.name.slice(3);
  return dep.kind === 'url' ? dep.name : '';
}

function repositoryKey(url: string) {
  const [base, subdir] = url.toLowerCase().split('?subdir=');
  return base.replace(/\/$/, '').replace(/\.git$/, '') + (subdir ? '?subdir=' + subdir.replace(/\/$/, '') : '');
}

const count = (value?: number | null) => value != null && value >= 0 ? value : null;

function normalize(row: PackageRecord): Package {
  const requirements = row.requires ?? [];
  return {
    id: packageId(row), name: row.name, description: row.description ?? '', license: row.license ?? '',
    url: row.url ?? '', web: row.web ?? '', docs: row.docs ?? '', owner: row.owner ?? '', author: row.author ?? '',
    version: row.version ?? '', updated: row.updated ?? '', manifest: row.manifest ?? '', manifestName: row.manifestName ?? '',
    release: row.release ?? '', readme: row.readme ?? '', markdown: row.markdown ?? '', readmeUrl: row.readmeUrl ?? '',
    commit: row.commit ?? '', registryUrl: row.registryUrl ?? '', subdir: row.subdir ?? '',
    nimRequirement: row.nimRequirement ?? '', nimMin: row.nimMin ?? '', kind: row.kind ?? '',
    stable: row.stable ?? '', stableUrl: row.stableUrl ?? '', prerelease: row.prerelease ?? '',
    prereleaseUrl: row.prereleaseUrl ?? '', latestTag: row.latestTag ?? '', pnakTag: row.pnakTag ?? '',
    tooling: row.tooling ?? [], platforms: row.platforms ?? [], tags: row.tags ?? [],
    aliases: [], requires: requirements, dependents: [], pnakRequirements: [],
    dependencies: row.dependencies?.map(dep => ({ ...dep })) ?? requirements.map(parseDependency),
    declaredDirect: 0, resolvedDirect: 0, unresolvedDirect: 0,
    stars: count(row.stars), forks: count(row.forks),
    pnakUrl: row.pnakUrl ?? '', missingRepo: row.missingRepo ?? '', summary: row.summary ?? '',
    archived: !!row.archived, nimony: !!row.nimony, unlisted: !!row.unlisted, hasManifest: !!row.hasManifest,
    activity: { repoId: 0, created: '', issues: 0, pulls: 0, count: 0, charts: [], ...row.activity,
      downloads: count(row.activity?.downloads), downloads7: count(row.activity?.downloads7),
      downloads30: count(row.activity?.downloads30),
      releases: (row.activity?.releases ?? []).map(r => ({ ...r, downloads: count(r.downloads) })) },
  };
}

export function parsePackages(records: PackageRecord[]) {
  const packages = records.filter(row => row.alias == null).map(normalize);
  const byName = new Map<string, Package>(), byUrl = new Map<string, Package | null>(), byOwner = new Map<string, Package>();
  const ids = new Set<string>();
  for (const p of packages) {
    if (ids.has(p.id)) throw Error('Duplicate package: ' + p.id);
    ids.add(p.id);
    if (!p.unlisted) byName.set(key(p.name), p);
    if (p.nimony && p.pnakUrl) byOwner.set(sibling(p.owner, p.name), p);
    for (const url of [p.url, p.registryUrl]) {
      if (!url) continue;
      const address = repositoryKey(url + (p.subdir ? '?subdir=' + p.subdir : ''));
      // A repository with multiple packages at this path cannot identify one of them.
      byUrl.set(address, byUrl.has(address) && byUrl.get(address) !== p ? null : p);
    }
  }

  const aliases = records.filter((row): row is PackageRecord & { alias: string } => row.alias != null);
  const targets = new Map(aliases.map(row => [key(row.name), key(row.alias)]));
  for (const { name, alias } of aliases) {
    if (byName.has(key(name))) continue;
    const seen = new Set<string>();
    let target = key(alias);
    while (!byName.has(target) && targets.has(target) && !seen.has(target)) {
      seen.add(target);
      target = targets.get(target) ?? target;
    }
    const pkg = byName.get(target);
    if (pkg) {
      pkg.aliases.push(name);
      byName.set(key(name), pkg);
    }
  }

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

    const resolved = new Set<string>(), unresolved = new Set<string>();
    for (const dep of p.dependencies) {
      const url = dependencyUrl(dep);
      const local = p.nimony && byOwner.get(sibling(p.owner, dep.name));
      const target = url ? byUrl.get(repositoryKey(url)) : local || byName.get(key(dep.name));
      if (target && target !== p) {
        dep.id = dep.resolvedId = target.id;
        if (target.id.toLowerCase() === 'nim') dep.kind = 'compiler';
      }
      if (dep.kind === 'compiler') continue;
      if (!dep.id) {
        unresolved.add(url ? repositoryKey(url) : key(dep.name));
      } else if (target && !resolved.has(dep.id)) {
        resolved.add(dep.id);
        target.dependents.push({ id: p.id, text: p.name });
      }
    }
    p.resolvedDirect = resolved.size;
    p.unresolvedDirect = unresolved.size;
    p.declaredDirect = resolved.size + unresolved.size;
  }
  return packages;
}

export function searchRecord(p: Package) {
  return {
    id: p.id, name: p.name, description: p.description, tags: p.tags, license: p.license, url: p.url, owner: p.owner,
    aliases: p.aliases.length ? p.aliases : undefined, version: p.version || undefined, author: p.author || undefined,
    updated: p.updated || undefined, stars: p.stars ?? undefined, nimony: p.nimony || undefined,
    archived: p.archived || undefined,
  };
}
