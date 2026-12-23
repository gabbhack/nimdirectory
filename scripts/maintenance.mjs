import { graphql, query } from './sources.mjs';

const dayMs = 86400000;
const start = (day, length) => new Date(Date.parse(day) - (length - 1) * dayMs).toISOString();
const hours = (begin, end) => (Date.parse(end) - Date.parse(begin)) / 3600000;

function median(values) {
  const sorted = values.filter(v => v != null && v >= 0).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (!sorted.length) return null;
  return Math.round((sorted[mid] + sorted.at(-1 - mid)) * 5) / 10;
}

function commits(day, cursor = null) {
  return `history(first:100,after:${JSON.stringify(cursor)},since:"${start(day, 730)}"){
    pageInfo{hasNextPage endCursor} nodes{committedDate author{user{id}}}}`;
}

function fields(day, release) {
  const thread = 'author{login} createdAt comments(first:5){pageInfo{hasNextPage} nodes{author{login} createdAt}}';
  const recent = 'first:20,orderBy:{field:CREATED_AT,direction:DESC}';
  const updated = 'first:20,orderBy:{field:UPDATED_AT,direction:DESC}';
  return `databaseId
    defaultBranchRef{target{... on Commit{
      oid
      month:history(since:"${start(day, 30)}"){totalCount}
      quarter:history(since:"${start(day, 90)}"){totalCount}
      year:history(since:"${start(day, 365)}"){totalCount}
      ${release ? `released:history(since:${JSON.stringify(release)}){totalCount}` : ''}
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
function reply(thread) {
  if (!thread.author) return undefined;
  const replies = [thread.comments, thread.reviews].filter(Boolean);
  const first = replies.flatMap(r => r.nodes).filter(r => r.author && r.author.login !== thread.author.login)
    .map(r => hours(thread.createdAt, r.createdAt));
  if (first.length) return Math.min(...first);
  if (!replies.some(r => r.pageInfo.hasNextPage || r.nodes.some(n => !n.author))) return null;
}

function development(target, since) {
  const { nodes, pageInfo } = target.history;
  const commits = nodes.filter(c => c.committedDate >= since);
  const complete = commits.length === target.year.totalCount;
  const days = new Map(), current = new Set(), previous = new Set();
  for (const commit of nodes) {
    const day = commit.committedDate.slice(0, 10);
    if (commit.committedDate >= since) days.set(day, (days.get(day) || 0) + 1);
    const id = commit.author?.user?.id;
    if (id) (commit.committedDate >= since ? current : previous).add(id);
  }
  return {
    commits30: target.month.totalCount, commits90: target.quarter.totalCount, commits365: target.year.totalCount,
    sinceRelease: target.released?.totalCount ?? null,
    days: complete ? [...days].sort() : [],
    contributors: complete ? current.size : null,
    newContributors: complete && !pageInfo.hasNextPage ? [...current].filter(id => !previous.has(id)).length : null,
  };
}

export function summarize(repo, day) {
  const since = start(day, 365);
  const issues = repo.issues.nodes.filter(i => i.createdAt >= since);
  const closed = repo.closed.nodes.filter(i => i.closedAt >= since);
  const merged = repo.merged.nodes.filter(p => p.mergedAt >= since);
  const pulls = repo.pullRequests.nodes.filter(p => p.createdAt >= since);
  const replies = pulls.map(reply);
  const oldest = repo.oldest.nodes[0]?.createdAt;
  const target = repo.defaultBranchRef?.target;
  return {
    asOf: day, development: target && development(target, since),
    maintenance: {
      sampled: [repo.issues, repo.closed, repo.pullRequests, repo.merged].some(list => {
        const last = list.nodes.at(-1);
        return list.pageInfo.hasNextPage && (last.updatedAt || last.createdAt) >= since;
      }),
      opened: issues.length, closed: closed.length,
      firstReplyHours: median(issues.map(reply)),
      closeHours: median(closed.map(i => hours(i.createdAt, i.closedAt))),
      mergeHours: median(merged.map(p => hours(p.createdAt, p.mergedAt))),
      replyRate: replies.length && !replies.includes(undefined) ? replies.filter(h => h != null).length / replies.length : null,
      oldestOpenDays: oldest ? (Date.parse(day) - Date.parse(oldest.slice(0, 10))) / dayMs : null,
    },
  };
}

// Rotate a small set of public repositories through the expensive queries.
// The last successful aggregate and its date survive quota or service errors.
export async function collectDetails(packages, history, day, lookup = graphql) {
  const pending = new Map();
  for (const pkg of packages) {
    const id = pkg.github.id;
    if (history[id].details?.asOf !== day) pending.set(id, pkg);
  }
  const last = pkg => history[pkg.github.id].details?.asOf || '';
  const ordered = [...pending.values()].sort((a, b) => last(a).localeCompare(last(b)) || b.stars - a.stars);
  let extra = 20;
  for (let i = 0; i < Math.min(ordered.length, 160); i += 4) {
    const batch = ordered.slice(i, i + 4);
    const queries = batch.map((pkg, j) => {
      const latest = pkg.github.releases.map(r => r.publishedAt).filter(Boolean).sort().at(-1);
      return query(pkg, j, fields(day, latest));
    });
    try {
      let data = await lookup([...queries, 'rateLimit{remaining}']);
      const results = new Map();
      for (let page = 1; ; page++) {
        const next = [];
        for (const [j, pkg] of batch.entries()) {
          const repo = data[`p${j}`];
          if (repo?.visibility !== 'PUBLIC' || repo.databaseId !== pkg.github.id ||
              repo.defaultBranchRef?.target.oid !== pkg.github.commit) continue;
          const rows = repo.defaultBranchRef?.target.history;
          if (page === 1) results.set(pkg, repo);
          else {
            const previous = results.get(pkg).defaultBranchRef.target.history;
            previous.nodes.push(...rows.nodes);
            previous.pageInfo = rows.pageInfo;
          }
          if (rows?.pageInfo.hasNextPage && page < 10) {
            next.push(query(pkg, j, `databaseId defaultBranchRef{target{
              ... on Commit{oid ${commits(day, rows.pageInfo.endCursor)}}}}`));
          } else {
            // Publish only at the end of the scan, never after a quota interruption.
            history[pkg.github.id].details = summarize(results.get(pkg), day);
          }
        }
        if (data.rateLimit.remaining < 150) return;
        if (!next.length || !extra) break;
        extra--;
        data = await lookup([...next, 'rateLimit{remaining}']);
      }
    } catch (error) {
      console.warn(`Optional maintenance statistics: ${error.message}`);
      break;
    }
  }
}
