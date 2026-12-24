import type { GitHubRepository } from './sources.ts';

export interface StarArchive {
  through: number;
  years: Record<string, Record<string, number>>;
}

// GitHub reports the current star count, not the dates of removed stars.
// Fetch public WatchEvent aggregates (never actor names) for completed years.
// Keep observed years even for missing and renamed repositories.
export async function starEvents(repos: Pick<GitHubRepository, 'id' | 'name' | 'created'>[], year: number, saved?: StarArchive) {
  const result: StarArchive = { through: year, years: { ...saved?.years } };
  const pending = new Map<string, {id: number, created: string}>();
  for (const { id, name, created } of repos) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(name) || Number(created.slice(0, 4)) > year) continue;
    if (saved?.through === year && saved.years[id]) continue;
    pending.set(name, { id, created });
  }
  const entries = [...pending.keys()];
  for (let i = 0; i < entries.length; i += 110) {
    const names = entries.slice(i, i + 110);
    const query = `SELECT repo_name,toYYYYMM(created_at),count() FROM github_events
      WHERE event_type='WatchEvent' AND toYear(created_at)<=${year}
      AND repo_name IN (${names.map(name => `'${name}'`).join(',')}) GROUP BY 1,2 FORMAT JSONCompactEachRow`;
    try {
      const params = new URLSearchParams({ user: 'play', query });
      const response = await fetch(`https://play.clickhouse.com/?${params}`, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: StarArchive['years'] = Object.fromEntries(names.map(name => [name, {}]));
      for (const line of (await response.text()).split('\n')) {
        if (!line) continue;
        const [name, month, count] = JSON.parse(line);
        if (!Object.hasOwn(data, name) || !Number.isSafeInteger(count) || count < 0) continue;
        const repo = pending.get(name);
        if (!repo || month < Number(repo.created.slice(0, 7).replace('-', ''))) continue;
        const key = Math.floor(month / 100);
        if (key >= 2011 && key <= year) data[name][key] = (data[name][key] || 0) + count;
      }
      for (const name of names) {
        const id = pending.get(name)?.id;
        if (!id) continue;
        result.years[id] = { ...data[name], ...saved?.years[id] };
      }
    } catch (error) {
      console.warn(`Optional GitHub events archive: ${String(error)}`);
      // Do not mark last year's fallback as current. Retry on the next build.
      if (saved && saved.through < year) result.through = saved.through;
      break;
    }
  }
  return result;
}
