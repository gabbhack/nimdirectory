import type { Release } from './packages.ts';
import { githubFailure } from './source-schema.ts';
import type { GitHubRepository, SourcePackage, query as githubQuery } from './sources.ts';

interface GitHubReleases {
  totalCount: number;
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: {
    tagName: string;
    url: string;
    publishedAt: string | null;
    isDraft: boolean;
    isPrerelease: boolean;
    releaseAssets: { totalCount: number; nodes: { id: string; downloadCount: number }[] };
  }[];
}

interface RepositoryPage {
  databaseId: number;
  visibility: string;
  releases: GitHubReleases;
}

export type SourceRelease = Release & { files: Record<string, number> | null };

// Newest first even when GitHub's creation order and publication order differ.
export function mergeReleases(current: Release[], archive: Release[] = []) {
  const events = new Map(archive.map((r) => [r.tag, r]));
  for (const release of current) if (release.tag) events.set(release.tag, release);
  return [...events.values()].sort((a, b) => (b.publishedAt || b.date).localeCompare(a.publishedAt || a.date));
}

// GraphQL counts each nested connection against the Actions token quota.
// Fetch a small first page with the repo; only busy projects need more pages.
export function releasesQuery(first: number, cursor: string | null = null) {
  return `releases(first:${first},after:${JSON.stringify(cursor)},orderBy:{field:CREATED_AT,direction:DESC}){
    totalCount pageInfo{endCursor hasNextPage}
    nodes{tagName url publishedAt isDraft isPrerelease
      releaseAssets(first:40){totalCount nodes{id downloadCount}}}
  }`;
}

export function readReleases(repo: { releases: GitHubReleases }) {
  const { nodes, totalCount, pageInfo } = repo.releases;
  const releases: SourceRelease[] = [];
  for (const release of nodes) {
    if (!release || release.isDraft || !release.publishedAt) continue;
    const { nodes: files, totalCount: count } = release.releaseAssets;
    releases.push({
      tag: release.tagName,
      url: release.url,
      date: release.publishedAt.slice(0, 10),
      prerelease: release.isPrerelease,
      publishedAt: release.publishedAt,
      // Do not sum truncated lists or treat absent assets as zero downloads.
      files: count === files.length ? Object.fromEntries(files.map((f) => [f.id, f.downloadCount])) : null,
    });
  }
  return { releases, count: totalCount, cursor: pageInfo.hasNextPage ? pageInfo.endCursor : null };
}

// A ceiling bounds the query cost even for monorepos with thousands of tags.
// Retain individual releases but never claim an incomplete total.
export async function collectReleases(
  packages: SourcePackage[],
  graphql: (fields: string[]) => Promise<Record<string, RepositoryPage>>,
  query: typeof githubQuery,
  signal?: AbortSignal,
) {
  type Source = SourcePackage & { github: GitHubRepository };
  async function fetchPage(batch: Source[], next: Source[]): Promise<boolean> {
    signal?.throwIfAborted();
    try {
      const data = await graphql(
        batch.map((pkg, i) => query(pkg, i, `databaseId ${releasesQuery(20, pkg.github.cursor)}`)),
      );
      signal?.throwIfAborted();
      for (const [i, pkg] of batch.entries()) {
        const repo = data[`p${i}`];
        if (repo?.visibility !== 'PUBLIC' || repo.databaseId !== pkg.github.id) continue;
        const { releases, cursor } = readReleases(repo);
        pkg.github.releases.push(...releases);
        if (cursor && cursor !== pkg.github.cursor) next.push(pkg);
        pkg.github.cursor = cursor;
      }
      return true;
    } catch (error) {
      signal?.throwIfAborted();
      const failure = githubFailure(error);
      // GitHub sometimes caps the cost of nested connections before the
      // regular quota is reached. Split that page, not the entire crawl.
      if (batch.length > 1 && failure === 'split') {
        const half = Math.floor(batch.length / 2);
        return (await fetchPage(batch.slice(0, half), next)) && fetchPage(batch.slice(half), next);
      }
      console.warn(`Additional releases: ${String(error)}`);
      return failure !== 'limit';
    }
  }
  let queue = packages.filter((p): p is Source => !!p.github?.cursor);
  for (let page = 0; queue.length && page < 8; page++) {
    console.log(`More releases: ${queue.length} repositories, page ${page + 2}`);
    const next: Source[] = [];
    for (let start = 0; start < queue.length; start += 8) {
      if (!(await fetchPage(queue.slice(start, start + 8), next))) return;
    }
    queue = next;
  }
}
