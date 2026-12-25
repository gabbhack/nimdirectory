import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { Schema } from 'effect';
import { DomUtils, parseDocument } from 'htmlparser2';

type Facts = Record<string, string>;
type Summary = {
  id: string;
  tags: string[];
  aliases: string[];
  [field: string]: string | string[] | number | boolean | null;
};

const isVersions = Schema.is(Schema.Struct({ releases: Schema.Array(Schema.Struct({ tag: Schema.NonEmptyString })) }));

export function checkedReleases(versions: unknown, id: string) {
  if (!isVersions(versions)) throw Error('Invalid versions.json releases for ' + id);
  return versions.releases;
}

export function sizeReport(root: string, inspect?: (file: string) => void) {
  const bytes: Record<string, number> = Object.create(null);
  const search: Record<string, { bytes: number; gzip: number }> = {};
  let files = 0;
  for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' }).sort()) {
    const path = join(root, file);
    const stat = statSync(path);
    if (!stat.isFile()) continue;
    files++;
    const section = file.includes('/') ? file.split('/')[0] : '/';
    bytes[section] = (bytes[section] ?? 0) + stat.size;
    if (/^js\/\w+\.json$/.test(file)) search[file] = { bytes: stat.size, gzip: gzipSync(readFileSync(path)).length };
    inspect?.(file);
  }
  return { files, bytes, search };
}

// Compare public names and data, independently of layout whitespace and JSON key order.
export function inventory(root: string) {
  const facts: Facts = Object.create(null);
  const read = (file: string) => readFileSync(join(root, file), 'utf8');
  const sizes = sizeReport(root, (file) => {
    if (file.startsWith('pagefind/') && file !== 'pagefind/pagefind.js' && file !== 'pagefind/pagefind-entry.json')
      return;
    const url = ('/' + file).replace(/\/index\.html$/, '/');
    facts[url] = 'file';
    if (file.endsWith('.html')) {
      const doc = parseDocument(read(file));
      for (const el of DomUtils.findAll(() => true, doc.children)) {
        const { id, name, rel, href, property, content } = el.attribs;
        if (id) facts[url + '#' + id] = 'anchor';
        if (el.name === 'a' && name) facts[url + '#' + name] = 'anchor';
        if (el.name === 'link' && rel === 'canonical') facts[url + ' canonical'] = href;
        if (el.name === 'meta' && property === 'og:image') facts[url + ' image'] = content;
      }
    }
  });
  const packages: Summary[] = JSON.parse(read('api/v1/packages.json'));
  for (const row of packages) {
    for (const [field, value] of Object.entries(row)) {
      facts['package ' + row.id + ' ' + field] = JSON.stringify(Array.isArray(value) ? value.toSorted() : value);
    }
    const versions = JSON.parse(read('api/v1/packages/' + row.id + '/versions.json'));
    for (const { tag } of checkedReleases(versions, row.id)) facts['release ' + row.id + ' ' + tag] = 'tag';
  }
  const initial: { all: Summary[]; nimony: Summary[] } = JSON.parse(read('js/initial.json'));
  for (const key of ['all', 'nimony'] as const) facts['search ' + key] = JSON.stringify(initial[key].map((p) => p.id));
  return { facts, ...sizes };
}

export function differences(before: Facts, after: Facts) {
  return Object.keys(before)
    .filter((key) => after[key] !== before[key])
    .map((key) => ({ key, before: before[key], after: after[key] }));
}

if (import.meta.main) {
  const [, , root, output, reference] = process.argv;
  if (!root || !output || process.argv.length > 5)
    throw Error('Usage: node scripts/baseline.ts SITE OUTPUT.json [REFERENCE.json|--sizes]');
  const { facts, ...sizes } = reference === '--sizes' ? { ...sizeReport(root), facts: undefined } : inventory(root);
  console.log(sizes);
  writeFileSync(output, JSON.stringify({ ...sizes, facts }));
  if (reference && facts) {
    const baseline: { facts: Facts } = JSON.parse(readFileSync(reference, 'utf8'));
    const changes = differences(baseline.facts, facts);
    if (changes.length) {
      console.error(changes.length, 'differences', changes.slice(0, 10));
      process.exitCode = 1;
    }
  }
}
