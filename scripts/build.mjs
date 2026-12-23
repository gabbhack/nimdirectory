import { readFileSync, writeFileSync } from 'node:fs';
import { updatePackageHistory } from './history.mjs';

const packages = JSON.parse(readFileSync('.cache/packages.json'));
const stats = JSON.parse(readFileSync('public/stats.json'));
const byId = new Map(packages.map(p => [p.id, p]));
const day = new Date().toISOString().slice(0, 10);
const origin = 'https://' + readFileSync('public/CNAME', 'utf8').trim();
const context = { packages, byId, stats, day, origin };
updatePackageHistory(context);
writeFileSync('public/stats.json', JSON.stringify(stats));
