import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { readHistory } from './history.ts';

// Expand the latest published sample at each cadence for a size and runtime benchmark only.
const [, , source, target] = process.argv;
assert(source && target, 'Expected source history and new model paths');
const model = readHistory(source);
assert(model?.schema === 2 && model.coverage && model.packages);
const end = Date.parse(model.coverage.day);
const days = Array.from({ length: 730 }, (_, i) => new Date(end - (729 - i) * 86400000).toISOString().slice(0, 10));
const weeks = days.filter((d, i) => !i || new Date(d).getUTCDay() === 1);
const months = days.filter((d, i) => !i || d.endsWith('-01'));
function expand(rows: [string, ...unknown[]][] | undefined, dates: string[]) {
  if (!rows?.length) return;
  const [, ...values] = rows[rows.length - 1];
  rows.length = 0;
  for (const date of dates) rows.push([date, ...values]);
}

for (const repo of Object.values(model.history)) {
  if (!repo.points.length) continue;
  repo.day = model.coverage.day;
  repo.monthly = [];
  expand(repo.points, days);
  repo.points[0][2] = null;
  expand(repo.weekly, weeks);
  expand(repo.development, weeks);
  assert.equal(repo.points.length, 730);
}
for (const pkg of Object.values(model.packages)) {
  expand(pkg.weekly, weeks);
  expand(pkg.graph, months);
}
expand(model.registry, days);
expand(model.categories, weeks);
expand(model.compilers, months);
writeFileSync(target, JSON.stringify({ ...model, synthetic: true }), { flag: 'wx' });
