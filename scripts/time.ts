export function buildTime(timestamp = process.env.NIMDIR_AS_OF) {
  if (!timestamp) return new Date().toISOString();
  if (
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(timestamp) ||
    !Number.isFinite(Date.parse(timestamp)) ||
    new Date(timestamp).toISOString().slice(0, 19) !== timestamp.slice(0, 19)
  ) {
    throw Error('NIMDIR_AS_OF must be a valid UTC timestamp, e.g. 2026-12-24T00:00:00Z');
  }
  return timestamp;
}

export const asOf = buildTime();
export const day = asOf.slice(0, 10);
