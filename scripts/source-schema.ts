import { Data, Schema } from 'effect';
import { validName } from '../src/browser/package-id.ts';
import { maxBytes } from './files.ts';

const text = Schema.optional(Schema.String);
const count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
const list = Schema.mutable(Schema.Array(Schema.String));
const counts = Schema.Record(Schema.String, count);
const day = Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/));
const repositoryName = Schema.String.check(Schema.isPattern(/^[\w.-]+\/[\w.-]+$/));
export const oid = Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/));
const file = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^(?:[\w][\w.-]*|\.nimble)$/)),
  type: text,
  oid: Schema.optional(oid),
  observedAt: Schema.optional(Schema.NullOr(Schema.String)),
  text: Schema.optional(Schema.String.check(Schema.makeFilter((s) => Buffer.byteLength(s) <= maxBytes))),
});
const latestRelease = Schema.Struct({ tagName: Schema.String, url: Schema.String });
const github = Schema.Struct({
  id: count,
  name: repositoryName,
  created: day,
  issues: count,
  pulls: count,
  count,
  commit: Schema.optional(oid),
  treeComplete: Schema.optional(Schema.Boolean),
  latestTag: text,
  cursor: Schema.optional(Schema.NullOr(Schema.String)),
  years: Schema.optional(counts),
  releases: Schema.mutable(
    Schema.Array(
      Schema.Struct({
        tag: Schema.NonEmptyString,
        date: day,
        url: text,
        prerelease: Schema.optional(Schema.Boolean),
        publishedAt: text,
        files: Schema.NullOr(counts),
      }),
    ),
  ),
});
const registryFields = {
  name: Schema.String.check(Schema.makeFilter(validName)),
  alias: text,
  method: text,
  url: text,
  subdir: text,
  description: text,
  tags: Schema.optional(list),
  license: text,
  author: text,
  web: Schema.optional(Schema.NullOr(Schema.String)),
  docs: text,
  doc: text,
};

export const decodeRegistry = Schema.decodeUnknownEffect(
  Schema.fromJsonString(Schema.NonEmptyArray(Schema.Struct(registryFields))),
);

// Reconstruct raw/blob URLs from the registry URL. Older caches only retained
// monorepo subdirectories inside source.path.
export const decodeRows = Schema.decodeUnknownSync(
  Schema.NonEmptyArray(
    Schema.Struct({
      ...registryFields,
      source: Schema.optional(
        Schema.Struct({
          path: Schema.optional(Schema.String.check(Schema.isPattern(/^(?:[\w][\w.-]*\/)*$/))),
        }),
      ),
      stars: Schema.optional(count),
      forks: Schema.optional(count),
      updated: text,
      archived: Schema.optional(Schema.Boolean),
      unlisted: Schema.optional(Schema.Boolean),
      nimony: Schema.optional(Schema.Boolean),
      readme: Schema.optional(file),
      manifest: Schema.optional(file),
      manifestLookupFailed: Schema.optional(Schema.Boolean),
      github: Schema.optional(github),
      release: Schema.optional(Schema.NullOr(latestRelease)),
      pnakTag: text,
      tooling: Schema.optional(list),
      missingRepo: text,
    }),
  ),
);

export const decodeTopics = Schema.decodeUnknownEffect(
  Schema.fromJsonString(
    Schema.Struct({
      incomplete_results: Schema.optional(Schema.Boolean),
      items: Schema.Array(
        Schema.Struct({
          name: Schema.String,
          html_url: Schema.String,
          description: Schema.NullOr(Schema.String),
          license: Schema.NullOr(Schema.Struct({ spdx_id: Schema.NullOr(Schema.String) })),
          topics: list,
          homepage: Schema.NullOr(Schema.String),
          stargazers_count: count,
          pushed_at: Schema.String,
          forks_count: count,
          private: Schema.Boolean,
          archived: Schema.Boolean,
          fork: Schema.Boolean,
        }),
      ),
    }),
  ),
);

const graphResponse = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Struct({
      message: text,
      data: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
      errors: Schema.optional(Schema.Array(Schema.Struct({ type: text, message: Schema.String }))),
    }),
  ),
);

class GitHubError extends Data.TaggedError('GitHubError')<{ type?: string; message: string }> {}

// Match quota as a word in the message, never as part of a repository path.
const rateLimit = /\brate limit(?:ed|ing)?\b|(?:^|\s)quota[.,:!]?(?:\s|$)/i;

export function decodeGraph(stdout: string) {
  const { data, errors = [], message } = graphResponse(stdout);
  const untyped = errors.filter((e) => !e.type);
  const reason = [message, ...untyped.map((e) => e.message)].filter(Boolean).join('\n');
  if (rateLimit.test(reason)) throw new GitHubError({ message: reason });
  const error =
    errors.find((e) => e.type === 'RATE_LIMITED') ??
    errors.find((e) => e.type === 'MAX_NODE_LIMIT_EXCEEDED') ??
    errors.find((e) => e.type && e.type !== 'NOT_FOUND');
  if (error) throw new GitHubError(error);
  if (!data || untyped.length) throw new GitHubError({ message: reason || 'No data from GitHub GraphQL' });
  return data;
}

export function githubFailure(error: unknown) {
  const type = error instanceof GitHubError ? error.type : undefined;
  if (type ? type === 'RATE_LIMITED' : rateLimit.test(String(error))) return 'limit';
  if (type ? type === 'MAX_NODE_LIMIT_EXCEEDED' : /resource limits|timed? out/i.test(String(error))) return 'split';
}

const releases = Schema.Struct({
  totalCount: count,
  pageInfo: Schema.Struct({ hasNextPage: Schema.Boolean, endCursor: Schema.NullOr(Schema.String) }),
  nodes: Schema.mutable(
    Schema.Array(
      Schema.Struct({
        tagName: Schema.String,
        url: Schema.String,
        publishedAt: Schema.NullOr(Schema.String),
        isDraft: Schema.Boolean,
        isPrerelease: Schema.Boolean,
        releaseAssets: Schema.Struct({
          totalCount: count,
          nodes: Schema.mutable(Schema.Array(Schema.Struct({ id: Schema.String, downloadCount: count }))),
        }),
      }),
    ),
  ),
});
const refs = Schema.NullOr(Schema.Struct({ nodes: Schema.Array(Schema.Struct({ name: Schema.String })) }));
const identity = { visibility: Schema.String, databaseId: count };
export const decodeReleasePage = Schema.decodeUnknownSync(Schema.Struct({ ...identity, releases }));
const tree = Schema.NullOr(
  Schema.Union([
    Schema.Struct({
      __typename: Schema.Literal('Tree'),
      entries: Schema.mutable(Schema.Array(Schema.Struct({ name: Schema.String, oid, type: Schema.String }))),
    }),
    Schema.Struct({ __typename: Schema.Literals(['Blob', 'Commit', 'Tag']) }),
  ]),
);
export const decodeTree = Schema.decodeUnknownSync(Schema.Struct({ ...identity, tree }));
export const decodeMetadata = Schema.decodeUnknownSync(
  Schema.Struct({
    ...identity,
    nameWithOwner: repositoryName,
    createdAt: Schema.String,
    stargazerCount: count,
    forkCount: count,
    isArchived: Schema.Boolean,
    releases,
    latestRelease: Schema.optional(Schema.NullOr(latestRelease)),
    issues: Schema.Struct({ totalCount: count }),
    pullRequests: Schema.Struct({ totalCount: count }),
    refs: Schema.optional(refs),
    defaultBranchRef: Schema.optional(
      Schema.NullOr(
        Schema.Struct({
          target: Schema.Struct({ oid, committedDate: Schema.String }),
        }),
      ),
    ),
    tree: Schema.optional(tree),
  }),
);
const blob = Schema.optional(
  Schema.NullOr(
    Schema.Struct({
      oid,
      text: Schema.NullOr(Schema.String),
      isTruncated: Schema.optional(Schema.Boolean),
    }),
  ),
);
export const decodeBlobs = Schema.decodeUnknownSync(Schema.Struct({ ...identity, readme: blob, manifest: blob }));
export const decodeVisibility = Schema.decodeUnknownSync(Schema.Struct({ visibility: Schema.String }));
export const decodeRefs = Schema.decodeUnknownSync(Schema.Struct({ refs }));
export const decodeTag = Schema.decodeUnknownSync(Schema.Struct({ __typename: Schema.String }));
export const decodeRepoName = Schema.decodeUnknownSync(Schema.Struct({ nameWithOwner: repositoryName }));
export const decodeFields = Schema.decodeUnknownSync(Schema.Record(Schema.String, Schema.Unknown));

const pageInfo = Schema.Struct({
  hasNextPage: Schema.Boolean,
  endCursor: Schema.optional(Schema.NullOr(Schema.String)),
});
const page = <S extends Schema.Top>(row: S) =>
  Schema.Struct({
    nodes: Schema.mutable(Schema.Array(row)),
    pageInfo: Schema.mutableKey(pageInfo),
  });
const author = Schema.optional(Schema.NullOr(Schema.Struct({ login: Schema.String })));
const comment = Schema.Struct({ createdAt: Schema.String, author });
const thread = Schema.Struct({
  createdAt: Schema.String,
  author,
  comments: page(comment),
  reviews: Schema.optional(page(comment)),
});
const history = page(
  Schema.Struct({
    committedDate: Schema.String,
    author: Schema.optional(
      Schema.NullOr(
        Schema.Struct({
          user: Schema.optional(Schema.NullOr(Schema.Struct({ id: Schema.String }))),
        }),
      ),
    ),
  }),
);
const total = Schema.Struct({ totalCount: count });
const target = { oid: Schema.String, history };
export const decodeCommitPage = Schema.decodeUnknownSync(
  Schema.Struct({
    ...identity,
    defaultBranchRef: Schema.NullOr(Schema.Struct({ target: Schema.Struct(target) })),
  }),
);
export const decodeMaintenance = Schema.decodeUnknownSync(
  Schema.Struct({
    ...identity,
    oldest: Schema.Struct({ nodes: Schema.Array(comment) }),
    issues: page(thread),
    pullRequests: page(thread),
    closed: page(Schema.Struct({ createdAt: Schema.String, updatedAt: Schema.String, closedAt: Schema.String })),
    merged: page(Schema.Struct({ createdAt: Schema.String, updatedAt: Schema.String, mergedAt: Schema.String })),
    defaultBranchRef: Schema.optional(
      Schema.NullOr(
        Schema.Struct({
          target: Schema.Struct({
            ...target,
            month: total,
            quarter: total,
            year: total,
            released: Schema.optional(total),
          }),
        }),
      ),
    ),
  }),
);
export const decodeQuota = Schema.decodeUnknownSync(Schema.Struct({ remaining: count }));
