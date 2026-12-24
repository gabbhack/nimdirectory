import { Schema } from 'effect';
import { get } from './files.ts';
import type { GitHubRepository } from './sources.ts';

const decodeRow = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Tuple([
      Schema.String,
      Schema.Int,
      Schema.Union([Schema.Int, Schema.NumberFromString]).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ]),
  ),
);

export interface StarArchive {
  through: number;
  years: Record<string, Record<string, number>>;
  stale?: string[];
}

// GitHub reports the current star count, not the dates of removed stars.
// Fetch public WatchEvent aggregates (never actor names) for completed years.
// Keep observed years even for missing and renamed repositories.
export async function starEvents(
  repos: Pick<GitHubRepository, 'id' | 'name' | 'created'>[],
  year: number,
  saved?: StarArchive,
  signal: AbortSignal = new AbortController().signal,
) {
  const result: StarArchive = { through: year, years: { ...saved?.years } };
  // A rollover can finish while a previously observed repository is absent.
  const stale = new Set(saved?.through === year ? saved.stale : Object.keys(result.years));
  const pending = new Map<string, { id: number; created: string }>();
  for (const { id, name, created } of repos) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(name) || Number(created.slice(0, 4)) > year) continue;
    if (saved?.years[id] && !stale.has(String(id))) continue;
    pending.set(name, { id, created });
  }
  const entries = [...pending.keys()];
  for (let i = 0; i < entries.length; i += 110) {
    const names = entries.slice(i, i + 110);
    const query = `SELECT repo_name,toYYYYMM(created_at),count() FROM github_events
      WHERE event_type='WatchEvent' AND toYear(created_at)<=${year}
      AND repo_name IN (${names.map((name) => `'${name}'`).join(',')}) GROUP BY 1,2 FORMAT JSONCompactEachRow`;
    try {
      const params = new URLSearchParams({ user: 'play', query });
      const response = await get(`https://play.clickhouse.com/?${params}`, 4 << 20, { method: 'GET' }, signal);
      const data: StarArchive['years'] = Object.fromEntries(names.map((name) => [name, {}]));
      for (const line of response.split('\n')) {
        if (!line) continue;
        const [name, month, count] = decodeRow(line);
        if (!Object.hasOwn(data, name) || month % 100 < 1 || month % 100 > 12) continue;
        const repo = pending.get(name);
        if (!repo || month < Number(repo.created.slice(0, 7).replace('-', ''))) continue;
        const key = Math.floor(month / 100);
        if (key >= 2011 && key <= year) data[name][key] = (data[name][key] || 0) + count;
      }
      for (const name of names) {
        const id = pending.get(name)?.id;
        if (!id) continue;
        result.years[id] = { ...data[name], ...saved?.years[id] };
        stale.delete(String(id));
      }
    } catch (error) {
      signal.throwIfAborted();
      console.warn(`Optional GitHub events archive: ${String(error)}`);
      // Do not mark last year's fallback as current. Retry on the next build.
      if (saved && saved.through < year) return { ...saved, years: result.years };
      break;
    }
  }
  if (stale.size) result.stale = [...stale];
  return result;
}
