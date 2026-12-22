import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const packages = JSON.parse(readFileSync('public/js/packages.json'));
const ids = new Set(packages.map(p => p.id));
assert.equal(ids.size, packages.length, 'Duplicate package pages');
const readmes = packages.filter(p => {
  const html = readFileSync(`public/pkg/${p.id}.html`, 'utf8');
  for (const [, target] of html.matchAll(/href="\/pkg\/([^"/]+)\.html"/g)) {
    assert(ids.has(target), `Missing package link: ${p.id} -> ${target}`);
  }
  return !html.includes('No README preview available.');
}).length;
const nimony = packages.filter(p => p.nimony).length;
const stats = packages.filter(p => p.stars != null).length;
console.log(`Verifying ${packages.length} packages, ${nimony} Nimony, ${stats} GitHub stats, ${readmes} READMEs`);
// Keep the last published site if a source failed or returned partial data.
assert(packages.length >= 2000, 'Registry is incomplete');
assert(nimony > 0, 'Missing Nimony projects');
assert(stats >= packages.length * 0.75, 'GitHub metadata unavailable');
assert(readmes >= packages.length * 0.65, 'Too many missing README previews');
assert(existsSync('public/pagefind/pagefind-entry.json'), 'Missing full-text index');
