import { replayRegistry, type AnalyticsPackage, type Registry } from './insights-data.ts';
import type { registryHistory } from './insights-registry.ts';

// Editorial data from the published 06:47 UTC edition. Never rebuild these figures from the live catalogue.
// Every project marked nimony in this edition was outside Nimble. Each row lists its direct dependencies.
function projects(owner: string, rows: [string, number, ...string[]][]) {
  const id = (name: string) => `nimony~${owner}~${name}`;
  return rows.map(([name, repoId, ...dependencies]) => ({ id: id(name), repoId, dependencies: dependencies.map(id) }));
}

const nimony = [
  ...projects('aoughwl', [
    ['aowlui', 1291530245, 'css', 'web'],
    ['compress', 1294329903],
    ['css', 1288416176],
    ['docs', 1294225422, 'web'],
    ['html', 1289399422],
    ['http', 1291515245, 'compress'],
    ['net', 1291537918, 'tcp'],
    ['obfuscate', 1299738763],
    ['serve', 1291529388, 'http', 'tcp', 'net', 'tls', 'compress'],
    ['tcp', 1291538069],
    ['tls', 1294326456, 'net', 'tcp'],
    ['web', 1289399737, 'html', 'css'],
    ['ws', 1294298807, 'net', 'http', 'tls'],
  ]),
  ...projects('gabbhack', [
    ['sersir', 1505563380],
    ['sersir_json', 1505493646, 'sersir'],
    ['sersir_msgpack', 1505548336, 'sersir'],
  ]),
  ...projects('nim-nation', [
    ['aegis', 1485330305],
    ['anchor', 1485239713, 'stratus', 'vessel'],
    ['breeze', 1485239779, 'vessel', 'stratus', 'siphon', 'tide', 'anchor', 'helm', 'sigil', 'aegis', 'oath', 'jot'],
    ['folio', 1487556171, 'stratus'],
    ['glyph', 1486286908],
    ['helm', 1485239934, 'anchor', 'stratus', 'vessel', 'jot'],
    ['jot', 1485240000],
    ['lattice', 1486287003],
    ['loam', 1486287094],
    ['oath', 1485330375, 'jot', 'sigil', 'aegis'],
    ['pulse', 1485240087, 'stratus', 'vessel', 'jot', 'glyph'],
    ['sigil', 1485240172, 'jot'],
    ['siphon', 1485240243],
    ['stratus', 1481645177, 'vessel', 'jot', 'glyph'],
    ['tide', 1485240308],
    ['tome', 1486287178, 'lattice'],
    ['vessel', 1485240365],
    ['yurt', 1486287314, 'lattice'],
  ]),
  ...projects('planetis-m', [
    ['dokime', 1274149055],
    ['smartcli', 1188211904],
    ['tsuru', 1410232621],
  ]),
];

export const review2026 = {
  day: '2026-12-25',
  revision: '53eeb4cea7ae9344294865518d17b0467e82fd8c',
  // Each pair compares 2025 and 2026 through December 25 UTC.
  releases: [
    [44, 64],
    [54, 73],
    [67, 79],
    [69, 84],
    [94, 97],
    [41, 85],
    [79, 134],
    [104, 213],
    [64, 202],
    [84, 266],
    [57, 290],
    [60, 310],
  ],
  publishers: 326,
  leaders: [
    { id: 'retroui', releases: 146 },
    { id: 'merenda', releases: 91 },
    { id: 'mq_bridge', releases: 73 },
  ],
  streak: { start: '2026-08-10', end: '2026-12-25', days: 138, peak: '2026-12-09', most: 22 },
  registry: {
    through: '2026-12-24',
    months: [
      [22, 24],
      [5, 33],
      [15, 53],
      [24, 29],
      [10, 19],
      [16, 16],
      [18, 50],
      [14, 57],
      [13, 40],
      [12, 36],
      [13, 36],
      [20, 42],
    ],
    size: 3023,
    removed: 8,
    milestone: '2026-12-10',
  },
  cohorts: [
    { year: 2022, total: 257, two: 28 },
    { year: 2023, total: 254, two: 61 },
    { year: 2024, total: 147, two: 94 },
    { year: 2025, total: 180, two: 119 },
    { year: 2026, total: 430, two: 360 },
  ],
  two: 761,
  reach: [
    { id: 'unicodedb', direct: 21, reach: 201 },
    { id: 'regex', direct: 60, reach: 154 },
    { id: 'cligen', direct: 114, reach: 149 },
    { id: 'nimsimd', direct: 23, reach: 127 },
    { id: 'results', direct: 55, reach: 124 },
  ],
  commits: [
    { id: 'nim', day: '2026-12-23', recent: 184, previous: 286 },
    { id: 'nimony', day: '2026-12-23', recent: 545, previous: 492 },
  ],
  nimony,
  unresolved: 3,
} as const;

export const recent = review2026.cohorts[4].total;
export const older = review2026.registry.size - recent;
export const packages = review2026.registry.size + nimony.length;
export const nimonyEdges = nimony.flatMap(({ id, dependencies }) => dependencies.map((to) => [id, to] as const));

export const reviewRegistryCommit = '7abc7b580ea8feafbe12b4a1373960da0bd38f90';

// Commit dates can run backwards. Without a verified boundary, leave registered squares unlinked.
export function reviewLinks(
  { events = [], commit }: Partial<ReturnType<typeof registryHistory>> = {},
  registry: Registry,
  byId: ReadonlyMap<string, Pick<AnalyticsPackage, 'activity'>>,
) {
  const end =
    commit === reviewRegistryCommit ? events.length : events.findIndex((e) => e.commit === reviewRegistryCommit) + 1;
  const original = replayRegistry(events.slice(0, end));
  const old: string[] = [],
    added: string[] = [];
  const live = new Set<string>();
  for (const [id, entry] of original.names) {
    (entry.date < '2026' ? old : added).push(id);
    if (byId.has(id) && registry.names.get(id)?.registration === entry.registration) live.add(id);
  }
  for (const { id, repoId } of nimony) {
    if (byId.get(id)?.activity.repoId === repoId) live.add(id);
  }
  return { older: old.sort(), recent: added.sort(), live };
}
