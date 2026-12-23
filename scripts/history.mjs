// Keep the first published snapshot of each UTC period. Rebuilding the same
// day replaces that sample, including when a partial run is repaired.
const week = day => Math.floor((Date.parse(day) / 86400000 + 3) / 7);
const month = day => day.slice(0, 7);
const method = 2; // Literal multiline calls, canonical URLs and chained aliases.

function record(rows, row, period) {
  const previous = rows.at(-1)?.[0];
  if (previous === row[0]) rows.pop();
  else if (previous && period && period(previous) === period(row[0])) return;
  rows.push(row);
}

export function weekly(rows = [], row) {
  const observations = [...rows];
  record(observations, row, week);
  return observations;
}

// Monthly gauges are closing observed values. Downloads are a sum only when
// every daily increment exists, never the sum of a partial month.
export function retain(snapshot, day) {
  const cutoff = (Number(day.slice(0, 4)) - 2) + day.slice(4, 7);
  const monthly = [...(snapshot.monthly || [])];
  const points = (snapshot.points || []).filter(([date]) => date <= day);
  let split = 0;
  while (split < points.length && month(points[split][0]) < cutoff) split++;
  for (const [key, rows] of Object.entries(Object.groupBy(points.slice(0, split), ([date]) => month(date)))) {
    const [date, stars, , forks] = rows.at(-1);
    const length = new Date(Date.UTC(+key.slice(0, 4), +key.slice(5), 0)).getUTCDate();
    const downloads = rows.length === length && rows.every(row => row[2] != null)
      ? rows.reduce((n, row) => n + row[2], 0) : null;
    monthly.push([date, stars, downloads, forks ?? null]);
  }
  return { points: points.slice(split), monthly };
}

export function consumers(pkg, byId, cutoff, day) {
  const repos = new Set(), external = new Set(), owners = new Set();
  let unknown = 0;
  for (const link of pkg.dependents) {
    const consumer = byId.get(link.id);
    const id = consumer?.activity?.repoId;
    if (!id) {
      unknown++;
      continue;
    }
    if (id === pkg.activity.repoId || consumer.archived ||
        !consumer.updated || consumer.updated < cutoff || consumer.updated > day) continue;
    repos.add(id);
    const owner = consumer.owner?.trim().toLowerCase();
    if (owner && pkg.owner && owner !== pkg.owner.toLowerCase()) {
      external.add(id);
      owners.add(owner);
    }
  }
  const known = pkg.owner && pkg.activity.repoId;
  return { active: repos.size, unknown, external: known ? external.size : null, owners: known ? owners.size : null };
}

export function updatePackageHistory({ packages, byId, stats, day }) {
  const cutoff = new Date(Date.parse(day) - 364 * 86400000).toISOString().slice(0, 10);
  stats.schema = 2;
  stats.method = method;
  stats.packages = Object.assign(Object.create(null), stats.packages);
  const compilers = Object.create(null), categories = Object.create(null);
  const coverage = { day, packages: packages.length, repositories: stats.observed, manifests: 0,
    readmes: 0, nimRequirements: 0, dependencies: 0, resolved: 0, maintenance: 0 };
  let nimony = 0, registered = 0;
  for (const pkg of packages) {
    if (pkg.nimony) nimony++;
    if (!pkg.unlisted) registered++;
    if (pkg.hasManifest) coverage.manifests++;
    if (pkg.readme) coverage.readmes++;
    if (pkg.nimRequirement) coverage.nimRequirements++;
    const version = pkg.nimMin || 'unknown';
    compilers[version] = (compilers[version] || 0) + 1;
    for (const tag of pkg.tags) categories[tag] = (categories[tag] || 0) + 1;
    const repo = stats.history[pkg.activity.repoId];
    if (repo?.details) {
      const { development, asOf } = repo.details;
      Object.assign(pkg.activity, repo.details);
      coverage.maintenance++;
      if (development && asOf <= day && asOf >= (repo.development?.at(-1)?.[0] || '')) {
        repo.development = weekly(repo.development, [asOf, development.commits365, development.contributors]);
      }
    }
    const saved = stats.packages[pkg.id] ??= {};
    if (pkg.nimony) saved.nimonySince ??= day;
    const adoption = consumers(pkg, byId, cutoff, day);
    pkg.activeDependents = adoption.active;
    pkg.externalDependents = adoption.external;
    pkg.externalOwners = adoption.owners;
    saved.weekly = weekly(saved.weekly, [day, pkg.dependents.length, pkg.activeDependents, pkg.externalOwners, method]);
    if (!pkg.hasManifest) continue;
    const links = pkg.dependencies.filter(link => link.id !== 'nim' && !/^nim(?:$|[\s<>=#@~^])/i.test(link.text));
    coverage.dependencies += links.length;
    const ids = [...new Set(links.map(link => link.id).filter(Boolean))].sort();
    coverage.resolved += links.filter(link => link.id).length;
    const graph = saved.graph ??= [];
    if (graph.at(-1)?.[0] === day) graph.pop();
    const prev = graph.at(-1);
    if (!prev || month(prev[0]) !== month(day) || prev[2] !== method || ids.join() !== prev[1].join()) {
      graph.push([day, ids, method]);
    }
  }
  record(stats.registry ??= [], [day, registered, nimony]);
  record(stats.compilers ??= [], [day, compilers], month);
  record(stats.categories ??= [], [day, categories], week);
  stats.coverage = coverage;
}
