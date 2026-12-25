import { Effect } from 'effect';
import { projects } from './docs-worker.ts';
import { readJson } from './snapshot.ts';
import { collect, decodeSources } from './sources.ts';
import { buildTime } from './time.ts';

function hasProjects() {
  try {
    return projects(decodeSources(readJson('.cache/sources.json'))).length > 0;
  } catch {
    return false;
  }
}

if (import.meta.main && !hasProjects()) {
  console.log('Collecting public metadata for the documentation worker');
  const stop = new AbortController();
  process.once('SIGINT', () => stop.abort());
  process.once('SIGTERM', () => stop.abort());
  const asOfUtc = buildTime(process.env.NIMDIR_AS_OF);
  await Effect.runPromise(collect(asOfUtc, process.env.NIMDIR_GITHUB === '1'), { signal: stop.signal });
}
