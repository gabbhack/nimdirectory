import { Schema } from 'effect';
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { directDependencies, packageId, parseDependency, type Package } from './packages.ts';
import { validId, validName } from '../src/browser/package-id.ts';
import { decodeStats, type Stats } from './history.ts';
import { details } from './history-schema.ts';
import { decodeRegistry } from './insights-registry.ts';
import { decodeDocumentation, type DocumentationInput } from './docs-data.ts';
import { webUrl } from './sources.ts';
import { buildTime } from './time.ts';
import { decodeReview, type Review } from './review-model.ts';

const text = Schema.String;
const count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
const optionalCount = Schema.NullOr(count);
const list = <S extends Schema.Top>(row: S) => Schema.mutable(Schema.Array(row));
const strings = list(text);
const url = text.check(Schema.makeFilter((s) => !s || !!webUrl(s)));
const id = text.check(Schema.makeFilter(validId));
const activity = Schema.Struct({
  repoId: count,
  created: text,
  issues: count,
  pulls: count,
  count,
  downloads: optionalCount,
  downloads7: optionalCount,
  downloads30: optionalCount,
  starChange7: Schema.optional(Schema.Int),
  asOf: Schema.optional(text),
  development: details.fields.development,
  maintenance: Schema.optional(details.fields.maintenance),
  releases: list(
    Schema.Struct({
      tag: Schema.NonEmptyString,
      date: text,
      url: Schema.optional(url),
      publishedAt: Schema.optional(text),
      prerelease: Schema.optional(Schema.Boolean),
      downloads: optionalCount,
    }),
  ),
  charts: list(
    Schema.Struct({
      title: text,
      note: text,
      width: Schema.Finite,
      peak: count,
      samples: list(Schema.Struct({ date: text, value: count, x: Schema.Finite, height: Schema.Finite })),
    }),
  ),
});
const packageRow = Schema.Struct({
  id,
  name: text.check(Schema.makeFilter(validName)),
  description: text,
  license: text,
  url,
  web: url,
  docs: url,
  owner: text,
  author: text,
  version: text,
  updated: text,
  manifest: url,
  manifestName: text,
  manifestLookupFailed: Schema.optional(Schema.Boolean),
  cachedManifestAt: Schema.optional(Schema.NullOr(text)),
  release: text,
  readmeName: text,
  markdown: text,
  readmeUrl: url,
  commit: text,
  registryUrl: url,
  subdir: text,
  nimRequirement: text,
  nimMin: text,
  kind: text,
  stable: text,
  stableUrl: url,
  prerelease: text,
  prereleaseUrl: url,
  latestTag: text,
  pnakTag: text,
  tooling: strings,
  platforms: strings,
  tags: strings,
  aliases: strings,
  requires: strings,
  dependencies: list(
    Schema.Struct({
      text,
      id: Schema.Union([id, Schema.Literal('')]),
      raw: text,
      name: text,
      kind: Schema.Literals(['package', 'url', 'github', 'compiler']),
      constraint: Schema.optional(text),
      resolvedId: Schema.optional(id),
    }),
  ),
  dependents: list(Schema.Struct({ text, id })),
  declaredDirect: count,
  resolvedDirect: count,
  unresolvedDirect: count,
  stars: optionalCount,
  forks: optionalCount,
  pnakUrl: url,
  missingRepo: text,
  summary: text,
  pnakRequirements: strings,
  activity,
  archived: Schema.Boolean,
  nimony: Schema.Boolean,
  unlisted: Schema.Boolean,
  hasManifest: Schema.Boolean,
  activeDependents: count,
  externalDependents: optionalCount,
  externalOwners: optionalCount,
});

export interface Snapshot {
  schema: 1;
  asOfUtc: string;
  origin: string;
  packages: Package[];
  stats: Stats;
  documentation: DocumentationInput;
  registry?: ReturnType<typeof decodeRegistry>;
  review?: Review;
}
const decode = Schema.decodeUnknownSync(
  Schema.Struct({
    schema: Schema.Literal(1),
    asOfUtc: Schema.NonEmptyString,
    origin: Schema.NonEmptyString,
    packages: list(packageRow),
    stats: Schema.Unknown,
    documentation: Schema.Unknown,
    registry: Schema.optional(Schema.Unknown),
    review: Schema.optional(Schema.Unknown),
  }),
);

export function decodeSnapshot(value: unknown, origin: string): Snapshot {
  const raw = decode(value);
  if (raw.origin !== origin) throw Error('Snapshot origin does not match static/CNAME');
  const day = buildTime(raw.asOfUtc).slice(0, 10);
  const stats = decodeStats(raw.stats, day);
  if (raw.review !== undefined && day < '2027') throw Error('Cannot restore a review before year end');
  const packages = raw.packages;
  if (!packages.length || packages.length !== stats.coverage?.packages) throw Error('Incomplete snapshot');
  const reverse = new Map(packages.map((p) => [p.id, new Map<string, string>()]));
  for (const [i, p] of packages.entries()) {
    if (
      p.requires.length !== p.dependencies.length ||
      (!p.hasManifest && p.dependencies.length > 0) ||
      p.dependencies.some((dep, j) => {
        const parsed = parseDependency(dep.raw);
        return (
          dep.raw !== p.requires[j] ||
          dep.text !== dep.raw ||
          dep.name !== parsed.name ||
          dep.constraint !== parsed.constraint ||
          dep.kind !== (dep.id.toLowerCase() === 'nim' ? 'compiler' : parsed.kind) ||
          dep.id !== (dep.resolvedId ?? '') ||
          dep.id === p.id ||
          (dep.id && !reverse.has(dep.id))
        );
      })
    )
      throw Error('Invalid snapshot edge: ' + p.id);
    const { resolved, unresolved } = directDependencies(p.dependencies);
    for (const id of resolved) reverse.get(id)?.set(p.id, p.name);
    const history = stats.packages?.[p.id];
    if (
      p.id !== packageId(p) ||
      (i && p.id <= packages[i - 1].id) ||
      !history ||
      p.resolvedDirect !== resolved.size ||
      p.unresolvedDirect !== unresolved.size ||
      p.declaredDirect !== resolved.size + unresolved.size
    )
      throw Error('Invalid snapshot package: ' + p.id);
    if (p.hasManifest && p.cachedManifestAt === undefined) {
      const graph = history.graph?.at(-1);
      const error = 'Invalid snapshot graph: ' + p.id;
      assert(graph && graph[2] === stats.method, error);
      assert.deepEqual(graph[1], [...resolved].sort(), error);
    }
  }
  for (const p of packages) {
    const expected = reverse.get(p.id);
    if (!expected || expected.size !== p.dependents.length) throw Error('Invalid snapshot edge: ' + p.id);
    for (const { id, text } of p.dependents) {
      if (expected.get(id) !== text) throw Error('Invalid snapshot edge: ' + p.id);
      expected.delete(id);
    }
  }
  return {
    ...raw,
    packages,
    stats,
    documentation: decodeDocumentation(raw.documentation),
    registry: raw.registry === undefined ? undefined : decodeRegistry(raw.registry),
    review: raw.review === undefined ? undefined : decodeReview(raw.review),
  };
}

export const snapshotFile = '.build/snapshot.json';
export const readJson = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'));

export function saveSnapshot(snapshot: Snapshot) {
  mkdirSync('.build', { recursive: true });
  const pending = snapshotFile + '.tmp';
  writeFileSync(pending, JSON.stringify(snapshot));
  renameSync(pending, snapshotFile);
}
