// GitHub reports the current star count, not the dates of removed stars.
// Fetch public WatchEvent aggregates (never actor names) for completed years.
// Archive counts are independent of daily snapshots, not a reconstruction
// of the historical total. Refresh once a year, and retry missing batches.
export async function starEvents(repos, year, saved = {}) {
  const result = { through: year, years: {} };
  const pending = new Map();
  for (const { id, name, created } of repos) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(name) || Number(created.slice(0, 4)) > year) continue;
    if (saved.through === year && saved.years[id]) result.years[id] = saved.years[id];
    else pending.set(name, { id, created });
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
      const data = Object.fromEntries(names.map(name => [name, {}]));
      for (const line of (await response.text()).split('\n')) {
        if (!line) continue;
        const [name, month, count] = JSON.parse(line);
        if (!Object.hasOwn(data, name) || !Number.isSafeInteger(count) || count < 0) continue;
        if (month < Number(pending.get(name).created.slice(0, 7).replace('-', ''))) continue;
        const key = Math.floor(month / 100);
        if (key >= 2011 && key <= year) data[name][key] = (data[name][key] || 0) + count;
      }
      for (const name of names) result.years[pending.get(name).id] = data[name];
    } catch (error) {
      console.warn(`Optional GitHub events archive: ${error.message}`);
      break;
    }
  }
  // If the public mirror is down during rollover, retain earlier observations.
  for (const { id } of repos) {
    if (!result.years[id] && saved.years?.[id]) {
      result.years[id] = saved.years[id];
      // Do not mark last year's fallback as current. Retry on the next build.
      if (saved.through < year) result.through = saved.through;
    }
  }
  return result;
}
