interface Manifest {
  id: string;
  name: string;
  owner?: string;
  unlisted?: boolean;
  aliases?: string[];
  archived?: boolean;
  missingRepo?: string;
  hasManifest?: boolean;
  manifestName?: string;
  manifest?: string;
  declaredDirect?: number;
  unresolvedDirect?: number;
  dependencies: { id?: string; text: string; kind?: string }[];
}

export interface GraphNode {
  id: string;
  label: string;
  aliases?: string[];
  archived?: boolean;
  missing?: string;
  manifest: boolean;
  declaredDirect?: number;
  unresolvedDirect?: number;
  requires: [string, string][];
  usedBy: [string, string][];
}

// Keep the build-time footprint and the interactive explorer on the same edges.
export function dependencyGraph(packages: Manifest[]) {
  const graph = new Map(
    packages.map((p): [string, GraphNode] => [
      p.id,
      {
        id: p.id,
        label: p.unlisted ? p.owner + '/' + p.name : p.name,
        aliases: p.aliases,
        archived: p.archived,
        missing: p.missingRepo,
        manifest: p.hasManifest ?? Boolean(p.manifestName || p.manifest || p.dependencies.length),
        declaredDirect: p.declaredDirect,
        unresolvedDirect: p.unresolvedDirect,
        requires: [],
        usedBy: [],
      },
    ]),
  );
  for (const p of packages) {
    const node = graph.get(p.id)!;
    for (const { id = '', text, kind } of p.dependencies) {
      if (kind === 'compiler') continue;
      const target = graph.get(id);
      node.requires.push([target ? id : '', text]);
      if (target) target.usedBy.push([p.id, text]);
    }
  }
  return graph;
}

export function footprint(graph: Map<string, GraphNode>, root: string, direction: 'requires' | 'usedBy' = 'requires') {
  const direct = new Set(
    graph
      .get(root)!
      [direction].map(([id]) => id)
      .filter(Boolean),
  );
  direct.delete(root);
  const depths = new Map<string, number>(),
    stack = new Set<string>(),
    cycles: string[][] = [],
    unresolved = new Set<string>();
  const archived: string[] = [],
    missing = new Set<string>(),
    unknown: string[] = [];
  function visit(id: string): number {
    if (depths.has(id)) return depths.get(id)!;
    if (stack.has(id)) {
      const path = [...stack];
      cycles.push([...path.slice(path.indexOf(id)), id]);
      return 0;
    }
    const node = graph.get(id)!;
    if (node.archived && id !== root) archived.push(id);
    if (node.missing) missing.add(node.missing);
    if (!node.manifest) unknown.push(id);
    stack.add(id);
    let depth = 0;
    for (const [next, text] of node[direction]) {
      if (next) depth = Math.max(depth, 1 + visit(next));
      else unresolved.add(text);
    }
    stack.delete(id);
    depths.set(id, depth);
    return depth;
  }
  const depth = visit(root);
  depths.delete(root);
  return {
    all: new Set(depths.keys()),
    direct: direct.size,
    transitive: depths.size - direct.size,
    depth: cycles.length ? null : depth,
    archived,
    missing,
    unresolved,
    unknown,
    cycles,
  };
}

export const metrics = {
  stars: ['Stars', 'Observed repository totals.'],
  growth: [
    'Star growth',
    'Net change since each first observation in this period. At least two observations are needed.',
  ],
  dependents: ['Dependents', 'Direct consumers recorded in weekly package snapshots.'],
  active: ['Active dependents', 'Distinct active consumer repositories in the preceding 365 days.'],
  releases: ['Releases', 'Published releases per UTC month with recorded events, including pre-releases.'],
  contributors: [
    'Contributors',
    'Distinct identified contributors in the preceding 365 days, where full history is available.',
  ],
  commits: ['Commits', 'Default branch commits in the preceding 365 days.'],
  issues: ['Open issues', 'Weekly repository snapshots, excluding pull requests.'],
  downloads: [
    'Asset downloads',
    'Increases between consecutive daily GitHub release asset observations. These are not package installs.',
  ],
};

type Point = [string, number, number?];
type Observation = [string, number | null, number?];
type Gauge = [string, number, number | null, (number | null)?];
export interface Series {
  points: Gauge[];
  monthly: Gauge[];
  weekly: [string, number, number, number | null, number][];
  releases: string[];
  development: [string, number | null, number | null][];
  issues: Observation[];
}

export function trend(
  pkg: Series,
  metric: keyof typeof metrics,
  period: string,
  day: string,
  monthlyDownloads = false,
): Point[] {
  const start = period === 'all' ? '' : String(Number(day.slice(0, 4)) - parseInt(period)) + day.slice(4);
  const range = (point: Observation): point is Point => {
    const date = point[0].length === 7 ? point[0] + '-01' : point[0];
    return date >= start && date <= day && point[1] != null && Number.isFinite(point[1]) && point[1] >= 0;
  };
  let points: Observation[];
  if (metric === 'dependents' || metric === 'active') {
    points = pkg.weekly.map(([date, all, active, , method]) => [date, metric === 'active' ? active : all, method]);
  } else if (metric === 'issues') {
    points = pkg.issues;
  } else if (metric === 'releases') {
    const months = new Map<string, number>();
    for (const date of pkg.releases) {
      if (date < start || date > day) continue;
      const month = date.slice(0, 7);
      months.set(month, (months.get(month) || 0) + 1);
    }
    return [...months].sort(([a], [b]) => a.localeCompare(b));
  } else if (metric === 'contributors' || metric === 'commits') {
    points = pkg.development.map(([date, commits, contributors]) => [
      date,
      metric === 'commits' ? commits : contributors,
    ]);
  } else if (metric === 'downloads' && monthlyDownloads) {
    // Older counters are monthly. Combine them only with complete daily months.
    const months: Observation[] = pkg.monthly.map(([date, , n]) => [date.slice(0, 7), n]);
    const days = new Map<string, number[]>();
    for (const [date, , n] of pkg.points) {
      if (n == null) continue;
      const month = date.slice(0, 7);
      if (!days.has(month)) days.set(month, []);
      days.get(month)!.push(n);
    }
    for (const [month, values] of days) {
      const length = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5), 0)).getUTCDate();
      if (values.length === length) months.push([month, values.reduce((a, b) => a + b, 0)]);
    }
    return months.filter(range);
  } else {
    points =
      metric === 'downloads'
        ? pkg.points.map(([date, , n]) => [date, n])
        : [...pkg.monthly, ...pkg.points].map(([date, stars]) => [date, stars]);
  }
  const samples = points.filter(range);
  if (metric !== 'growth') return samples;
  return samples.length < 2 ? [] : samples.map(([date, stars]) => [date, stars - samples[0][1]]);
}
