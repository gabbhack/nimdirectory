import { Schema } from 'effect';

const count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
const optionalCount = Schema.NullOr(count);
const counts = Schema.Record(Schema.String, count);
const day = Schema.String;
const list = <S extends Schema.Top>(row: S) => Schema.mutable(Schema.Array(row));
const gauge = Schema.mutable(Schema.Tuple([day, count, optionalCount, Schema.optional(optionalCount)]));
const nullable = Schema.NullOr(Schema.Finite);
export const details = Schema.Struct({
  asOf: day,
  development: Schema.optional(
    Schema.Struct({
      commits30: count,
      commits90: count,
      commits365: count,
      sinceRelease: optionalCount,
      days: list(Schema.mutable(Schema.Tuple([day, count]))),
      contributors: optionalCount,
      newContributors: optionalCount,
    }),
  ),
  maintenance: Schema.Struct({
    sampled: Schema.Boolean,
    opened: count,
    closed: count,
    firstReplyHours: nullable,
    closeHours: nullable,
    mergeHours: nullable,
    replyRate: nullable,
    oldestOpenDays: nullable,
  }),
});
const repository = {
  points: list(gauge),
  monthly: Schema.optional(list(gauge)),
  files: Schema.optional(Schema.NullOr(counts)),
  baseline: Schema.optional(Schema.NullOr(counts)),
  weekly: Schema.optional(list(Schema.mutable(Schema.Tuple([day, optionalCount, optionalCount])))),
  releases: Schema.optional(
    list(
      Schema.Struct({
        tag: Schema.NonEmptyString,
        date: day,
        prerelease: Schema.optional(Schema.Boolean),
        publishedAt: Schema.optional(Schema.String),
        downloads: Schema.optional(optionalCount),
        url: Schema.optional(Schema.String.check(Schema.isPattern(/^https?:\/\//i))),
      }),
    ),
  ),
  details: Schema.optional(details),
  development: Schema.optional(list(Schema.mutable(Schema.Tuple([day, count, optionalCount])))),
};
const fields = {
  method: count,
  archive: Schema.optional(
    Schema.Struct({
      through: count,
      years: Schema.Record(Schema.String, counts),
      stale: Schema.optional(list(Schema.String)),
    }),
  ),
  packages: Schema.Record(
    Schema.String,
    Schema.Struct({
      nimonySince: Schema.optional(day),
      weekly: list(Schema.mutable(Schema.Tuple([day, count, count, optionalCount, count]))),
      graph: Schema.optional(list(Schema.mutable(Schema.Tuple([day, list(Schema.String), count])))),
    }),
  ),
  hiddenDependencies: Schema.optional(Schema.Record(Schema.String, list(Schema.NonEmptyString))),
  registry: list(Schema.mutable(Schema.Tuple([day, count, count]))),
  compilers: list(Schema.mutable(Schema.Tuple([day, counts]))),
  categories: list(Schema.mutable(Schema.Tuple([day, counts]))),
  coverage: Schema.Struct({
    day,
    packages: count,
    repositories: count,
    manifests: count,
    readmes: count,
    nimRequirements: count,
    dependencies: count,
    resolved: count,
    maintenance: count,
  }),
};

// Guards preserve unknown historical fields and literal keys such as "__proto__".
export const isSnapshot = Schema.is(
  Schema.Struct({
    ...fields,
    schema: Schema.Literal(2),
    observed: count,
    history: Schema.Record(Schema.String, Schema.Struct({ ...repository, day })),
  }),
);

export const isLegacy = Schema.is(
  Schema.Struct({
    schema: Schema.optional(Schema.Literal(1)),
    observed: Schema.optional(count),
    history: Schema.Record(Schema.String, Schema.Struct({ ...repository, day: Schema.optional(day) })),
    method: Schema.optional(fields.method),
    archive: fields.archive,
    packages: Schema.optional(fields.packages),
    hiddenDependencies: fields.hiddenDependencies,
    registry: Schema.optional(fields.registry),
    compilers: Schema.optional(fields.compilers),
    categories: Schema.optional(fields.categories),
    coverage: Schema.optional(fields.coverage),
  }),
);
