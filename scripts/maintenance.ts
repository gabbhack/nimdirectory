import { githubData, query } from './sources.ts';
import { decodeCommitPage, decodeMaintenance, decodeQuota } from './source-schema.ts';
import type { GitHubRepository, SourcePackage } from './sources.ts';
import type { Stats } from './history.ts';

type Repository = ReturnType<typeof decodeMaintenance>;
type Thread = Repository['issues']['nodes'][number];
type Target = NonNullable<Repository['defaultBranchRef']>['target'];
type ObservedPackage = SourcePackage & { github: GitHubRepository; stars: number };

const dayMs = 86400000;
const start = (day: string, length: number) => new Date(Date.parse(day) - (length - 1) * dayMs).toISOString();
const hours = (begin: string, end: string) => (Date.parse(end) - Date.parse(begin)) / 3600000;

function median(values: (number | null | undefined)[]) {
  const sorted = values.filter((v): v is number => v != null && v >= 0).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (!sorted.length) return null;
  return Math.round((sorted[mid] + sorted[sorted.length - 1 - mid]) * 5) / 10;
}

function historyRange(day: string, since: string) {
  return `since:${JSON.stringify(since)},until:"${day}T23:59:59.999Z"`;
}

function commits(day: string, cursor: string | null = null) {
  return `history(first:100,after:${JSON.stringify(cursor)},${historyRange(day, start(day, 730))}){
    pageInfo{hasNextPage endCursor} nodes{committedDate author{user{id}}}}`;
}

function fields(day: string, release?: string) {
  const thread = 'author{login} createdAt comments(first:5){pageInfo{hasNextPage} nodes{author{login} createdAt}}';
  const recent = 'first:20,orderBy:{field:CREATED_AT,direction:DESC}';
  const updated = 'first:20,orderBy:{field:UPDATED_AT,direction:DESC}';
  return `databaseId
    defaultBranchRef{target{... on Commit{
      oid
      month:history(${historyRange(day, start(day, 30))}){totalCount}
      quarter:history(${historyRange(day, start(day, 90))}){totalCount}
      year:history(${historyRange(day, start(day, 365))}){totalCount}
      ${release ? `released:history(${historyRange(day, release)}){totalCount}` : ''}
      ${commits(day)}
    }}}
    oldest:issues(first:1,states:OPEN,orderBy:{field:CREATED_AT,direction:ASC}){nodes{createdAt}}
    issues(${recent}){pageInfo{hasNextPage} nodes{${thread}}}
    closed:issues(${updated},states:CLOSED){pageInfo{hasNextPage} nodes{createdAt closedAt updatedAt}}
    merged:pullRequests(${updated},states:MERGED){pageInfo{hasNextPage} nodes{createdAt mergedAt updatedAt}}
    pullRequests(${recent}){pageInfo{hasNextPage} nodes{${thread} reviews(first:5){
      pageInfo{hasNextPage} nodes{author{login} createdAt}}}}`;
}

// A response is a comment or review from someone other than the opener.
// A truncated thread with no visible response cannot establish silence.
function reply(thread: Thread): number | undefined | null {
  const author = thread.author;
  if (!author) return undefined;
  const replies = [thread.comments, thread.reviews].filter((r) => r != null);
  const first = replies
    .flatMap((r) => r.nodes)
    .filter((r) => r.author && r.author.login !== author.login)
    .map((r) => hours(thread.createdAt, r.createdAt));
  if (first.length) return Math.min(...first);
  if (!replies.some((r) => r.pageInfo.hasNextPage || r.nodes.some((n) => !n.author))) return null;
}

function development(target: Target, since: string) {
  const { nodes, pageInfo } = target.history;
  const commits = nodes.filter((c) => c.committedDate >= since);
  const complete = commits.length === target.year.totalCount;
  const days = new Map<string, number>(),
    current = new Set<string>(),
    previous = new Set<string>();
  for (const commit of nodes) {
    const day = commit.committedDate.slice(0, 10);
    if (commit.committedDate >= since) days.set(day, (days.get(day) || 0) + 1);
    const id = commit.author?.user?.id;
    if (id) (commit.committedDate >= since ? current : previous).add(id);
  }
  return {
    commits30: target.month.totalCount,
    commits90: target.quarter.totalCount,
    commits365: target.year.totalCount,
    sinceRelease: target.released?.totalCount ?? null,
    days: complete ? [...days].sort(([a], [b]) => a.localeCompare(b)) : [],
    contributors: complete ? current.size : null,
    newContributors: complete && !pageInfo.hasNextPage ? [...current].filter((id) => !previous.has(id)).length : null,
  };
}

export function summarize(repo: Repository, day: string) {
  const since = start(day, 365);
  const issues = repo.issues.nodes.filter((i) => i.createdAt >= since);
  const closed = repo.closed.nodes.filter((i) => i.closedAt >= since);
  const merged = repo.merged.nodes.filter((p) => p.mergedAt >= since);
  const pulls = repo.pullRequests.nodes.filter((p) => p.createdAt >= since);
  const replies = pulls.map(reply);
  const oldest = repo.oldest.nodes[0]?.createdAt;
  const target = repo.defaultBranchRef?.target;
  return {
    asOf: day,
    development: target && development(target, since),
    maintenance: {
      sampled: [repo.issues, repo.closed, repo.pullRequests, repo.merged].some((list) => {
        const last = list.nodes.at(-1);
        return list.pageInfo.hasNextPage && (!last || ('updatedAt' in last ? last.updatedAt : last.createdAt) >= since);
      }),
      opened: issues.length,
      closed: closed.length,
      firstReplyHours: median(issues.map(reply)),
      closeHours: median(closed.map((i) => hours(i.createdAt, i.closedAt))),
      mergeHours: median(merged.map((p) => hours(p.createdAt, p.mergedAt))),
      replyRate:
        replies.length && !replies.includes(undefined)
          ? replies.filter((h) => h != null).length / replies.length
          : null,
      oldestOpenDays: oldest ? (Date.parse(day) - Date.parse(oldest.slice(0, 10))) / dayMs : null,
    },
  };
}

// Rotate a small set of public repositories through the expensive queries.
// The last successful aggregate and its date survive quota or service errors.
export async function collectDetails(
  packages: ObservedPackage[],
  history: Stats['history'],
  day: string,
  lookup: typeof githubData = githubData,
  signal?: AbortSignal,
) {
  const earliest = Date.parse(start(day, 730)),
    tomorrow = Date.parse(day) + dayMs;
  const pending = new Map<number, ObservedPackage>();
  for (const pkg of packages) {
    const id = pkg.github.id;
    if (history[id].details?.asOf !== day) pending.set(id, pkg);
  }
  const last = (pkg: ObservedPackage) => history[pkg.github.id].details?.asOf || '';
  const ordered = [...pending.values()].sort((a, b) => last(a).localeCompare(last(b)) || b.stars - a.stars);
  let extra = 20;
  for (let i = 0; i < Math.min(ordered.length, 160); i += 4) {
    signal?.throwIfAborted();
    const batch = ordered.slice(i, i + 4);
    const queries = batch.map((pkg, j) => {
      const latest = pkg.github.releases
        .map((r) => r.publishedAt)
        .filter((date): date is string => !!date)
        .sort()
        .at(-1);
      return query(pkg, j, fields(day, latest));
    });
    try {
      let data = await lookup([...queries, 'rateLimit{remaining}'], signal);
      const results = new Map<SourcePackage, Repository>();
      for (let page = 1; ; page++) {
        signal?.throwIfAborted();
        const next = [];
        for (const [j, pkg] of batch.entries()) {
          const value = data[`p${j}`];
          if (!value) continue;
          const first = page === 1 ? decodeMaintenance(value) : undefined;
          const repo = first ?? decodeCommitPage(value);
          if (
            repo.visibility !== 'PUBLIC' ||
            repo.databaseId !== pkg.github.id ||
            repo.defaultBranchRef?.target.oid !== pkg.github.commit
          )
            continue;
          const rows = repo.defaultBranchRef?.target.history;
          if (
            rows &&
            !rows.nodes.every(({ committedDate }) => {
              const time = Date.parse(committedDate);
              return (
                time >= earliest &&
                time < tomorrow &&
                committedDate.slice(0, 10) === new Date(time).toISOString().slice(0, 10)
              );
            })
          )
            continue;
          if (first) results.set(pkg, first);
          else {
            const previous = results.get(pkg)?.defaultBranchRef?.target.history;
            if (!previous || !rows) continue;
            previous.nodes.push(...rows.nodes);
            previous.pageInfo = rows.pageInfo;
          }
          if (rows?.pageInfo.hasNextPage && page < 10) {
            next.push(
              query(
                pkg,
                j,
                `databaseId defaultBranchRef{target{
              ... on Commit{oid ${commits(day, rows.pageInfo.endCursor)}}}}`,
              ),
            );
          } else {
            // Publish only at the end of the scan, never after a quota interruption.
            const complete = results.get(pkg);
            if (complete) history[pkg.github.id].details = summarize(complete, day);
          }
        }
        if (decodeQuota(data.rateLimit).remaining < 150) return;
        if (!next.length || !extra) break;
        extra--;
        data = await lookup([...next, 'rateLimit{remaining}'], signal);
      }
    } catch (error) {
      signal?.throwIfAborted();
      console.warn(`Optional maintenance statistics: ${String(error)}`);
      break;
    }
  }
}
