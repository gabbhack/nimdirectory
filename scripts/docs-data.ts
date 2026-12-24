import { DomUtils, parseDocument } from 'htmlparser2';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import type { AnyNode } from 'domhandler';
import type { Package } from './packages.ts';
import type { ApiSymbol } from '../src/browser/docs-search.ts';

export interface DocEntry {
  name: string;
  kind: string;
  signature: string;
  description: string;
  line: number;
}
export interface DocModule {
  path: string;
  example: string;
  description?: string;
  entries: DocEntry[];
}
export type DocStatus = 'full' | 'source' | 'failed';
export interface BuildResult {
  compiler: string;
  platform: string;
  docs: DocStatus;
  compiled: boolean | null;
  tests: boolean | null;
  test?: string;
}
export interface Revision {
  version: string;
  commit: string;
  extractionVersion?: number;
  compiler?: string;
  status: DocStatus;
  diagnostic?: string;
  requires: string[];
  modules: DocModule[];
  builds: BuildResult[];
}
interface Failure { commit: string; diagnostic: string }
export interface DocSnapshot {
  schema: 1;
  std?: Revision;
  projects: {
    id: string;
    repo: string;
    versions: Revision[];
    failures?: Record<string, Failure>;
  }[];
}
export type DocPackage = Pick<Package, 'id' | 'name' | 'url'> & Partial<Pick<Package, 'docs' | 'nimony'>>;

export const modulePath = /^(?:[\w][\w.-]*\/)*[\w][\w.-]*\.nim$/;
const kinds = /^(proc|func|method|iterator|template|macro|converter|type|var|let|const)$/;
const text = (value: unknown, max = 4096) => typeof value === 'string' ? value.slice(0, max).trim() : '';
const key = (name: string) => name.charAt(0) + name.slice(1).replaceAll('_', '').toLowerCase();

// Preserve code boundaries in compiler output without retaining any HTML.
function plain(html: unknown) {
  function visit(node: AnyNode): string {
    const name = 'name' in node && node.name;
    if (name === 'pre') return '\n```nim\n' + DomUtils.textContent(node) + '\n```\n';
    if (name === 'tt' || name === 'code') return '`' + DomUtils.textContent(node) + '`';
    return 'children' in node ? node.children.map(visit).join('') : DomUtils.textContent(node);
  }
  return visit(parseDocument(text(html, 8192))).trim();
}

function example(lines: string[]) {
  const block = lines.findIndex(line => /^\s*runnableExamples:\s*$/.test(line));
  if (block === -1) return '';
  const indent = lines[block + 1]?.match(/^\s+/)?.[0];
  if (!indent || indent.length <= lines[block].search(/\S/)) return '';
  const code = [];
  for (const line of lines.slice(block + 1)) {
    if (line.trim() && !line.startsWith(indent)) break;
    code.push(line.slice(indent.length));
  }
  const sample = code.join('\n').trimEnd();
  return sample.length <= 2400 ? sample : '';
}

// Keep doc comments separate from strings, block comments and procedure bodies.
function declarations(lines: string[]) {
  let blocks = 0, quoted = false;
  return lines.map(line => {
    const hidden = quoted || blocks > 0;
    let description = '';
    for (const match of line.matchAll(/"""|##?\[|\]##?|##?|"(?:[^"\\]|\\.)*"|`[^`]*`|'(?:[^'\\]|\\.)'/g)) {
      const token = match[0];
      if (!blocks && token === '"""') quoted = !quoted;
      else if (!quoted && token.endsWith('#[')) blocks++;
      else if (!quoted && blocks && token.startsWith(']#')) blocks--;
      else if (!quoted && !blocks && token.startsWith('#')) {
        if (token === '##') description = line.slice(match.index + 2).replace(/^ /, '').trimEnd();
        line = line.slice(0, match.index);
        break;
      }
    }
    return { code: hidden ? '' : line.trimEnd(), description };
  });
}

function header(signature: string) {
  let depth = 0;
  for (const match of signature.matchAll(/"(?:[^"\\]|\\.)*"|`[^`]*`|'(?:[^'\\]|\\.)'|[(){}[\]=]/g)) {
    if ('([{'.includes(match[0])) depth++;
    else if (')]}'.includes(match[0])) depth--;
    else if (!depth && match[0] === '=') return signature.slice(0, match.index).trimEnd();
  }
  return signature;
}

// Conservative source fallback. This does not resolve conditionals,
// expansions, re-exports or overload types like the compiler can.
export function fromSource(path: string, source: string): DocModule {
  const entries = [];
  const lines = source.split(/\r?\n/);
  const rows = declarations(lines);
  let group, groupIndent;
  for (const [i, { code: line }] of rows.entries()) {
    if (!line || line.length > 4096) continue;
    const indent = line.search(/\S/);
    if (!indent) {
      group = /^(type|var|let|const)$/.exec(line)?.[1];
      groupIndent = undefined;
    } else if (group) {
      groupIndent ??= indent;
      if (indent !== groupIndent) continue;
    }
    const declaration = group && groupIndent ? group + ' ' + line.trim() : line;
    const match = /^(\w+)\s+(`[^`]+`|\w+)\*/.exec(declaration);
    if (!match || !kinds.test(match[1])) continue;
    const [, kind, name] = match;
    let signature = declaration.replace(name + '*', () => name);
    let at = i;
    while (/[,(;]$/.test(signature) && at < i + 12 && rows[at + 1]?.code && signature.length + rows[at + 1].code.length < 4096) {
      signature += ' ' + rows[++at].code.trim();
    }
    if (!['type', 'const', 'var', 'let'].includes(kind)) signature = header(signature);
    let description = rows[at].description;
    while (/^\s*##/.test(lines[at + 1]) && description.length < 4096) {
      description += '\n' + rows[++at].description;
    }
    if (kind === 'type' && /\bobject\b/.test(signature)) {
      for (let j = at + 1; j < rows.length && signature.length < 4096; j++) {
        const field = rows[j].code;
        if (!field) continue;
        if (field.search(/\S/) <= indent) break;
        const parts = /^\s*(?:case\s+)?([^:]+):\s*(.+)$/.exec(field);
        if (!parts) continue;
        const exported = parts[1].split(',').map(s => s.trim()).filter(s => s.endsWith('*'));
        if (exported.length) signature += '\n  ' + exported.join(', ') + ': ' + parts[2];
      }
    }
    entries.push({ name: name.replaceAll('`', ''), kind, signature: text(signature), line: i + 1, description: text(description) });
  }
  return { path, example: example(lines), entries };
}

// Compiler output is untrusted. Only keep known source files and plain text.
export function fromJsondoc(record: { orig?: unknown; moduleDescription?: unknown; entries?: unknown }, files: Map<string, string>): DocModule | undefined {
  const path = typeof record?.orig === 'string' && record.orig.startsWith('/src/') ? record.orig.slice(5) : '';
  const source = files.get(path);
  if (!modulePath.test(path) || source === undefined || !Array.isArray(record.entries)) return;
  const entries = [];
  for (const entry of record.entries) {
    const kind = text(entry?.type).replace(/^sk/, '').toLowerCase();
    const name = text(entry?.name, 128), signature = text(entry?.code);
    if (!kinds.test(kind) || !name || !signature || !(Number.isSafeInteger(entry.line) && entry.line > 0)) continue;
    entries.push({ kind, name, signature, line: entry.line, description: plain(entry.description) });
  }
  return { path, example: example(source.split(/\r?\n/)), description: plain(record.moduleDescription), entries };
}

export const publicStd = (file: string) => /^(?:system\.nim$|(?:std|pure|core|impure|posix|js|wrappers)\/)/.test(file) &&
  !file.includes('/private/') && modulePath.test(file);

export function standardLibrary(): Revision {
  const dump = JSON.parse(execFileSync('nim', ['dump', '--dump.format:json', '--skipParentCfg', '--skipUserCfg',
    '--skipProjCfg', '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  const version = dump.version;
  const modules = readdirSync(dump.libpath, { recursive: true, withFileTypes: true })
    .filter(file => file.isFile() && file.name.endsWith('.nim'))
    .map(file => join(file.parentPath, file.name).slice(dump.libpath.length + 1).replaceAll('\\', '/'))
    .filter(publicStd)
    .sort().map(file => fromSource('lib/' + file, readFileSync(join(dump.libpath, file), 'utf8')))
    .filter(mod => mod.entries.length);
  const commit = /git hash: ([0-9a-f]{40})/.exec(execFileSync('nim', ['--version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }))?.[1] || '';
  return { version, commit, compiler: version, status: 'source', modules, requires: [], builds: [] };
}

type Api = Pick<Revision, 'modules' | 'requires'>;
export function apiDiff(before: Api, after: Api) {
  function collect(modules: DocModule[]) {
    return modules.flatMap(mod => mod.entries.map(entry => ({
      id: [mod.path, entry.kind, key(entry.name)].join(':'), path: mod.path, signature: entry.signature,
    })));
  }
  const bySymbol = (rows: ReturnType<typeof collect>) => Map.groupBy(rows, row => row.id);
  const old = bySymbol(collect(before.modules)), current = bySymbol(collect(after.modules));
  type Item = ReturnType<typeof collect>[number];
  const added: Item[] = [], removed: Item[] = [], changed: [Item, Item][] = [];
  for (const [id, list] of current) {
    const candidates = old.get(id) || [];
    const unmatched = [];
    for (const entry of list) {
      const match = candidates.findIndex(item => item.signature === entry.signature);
      if (match >= 0) candidates.splice(match, 1);
      else unmatched.push(entry);
    }
    for (const entry of unmatched) {
      const previous = candidates.shift();
      if (previous) changed.push([previous, entry]);
      else added.push(entry);
    }
  }
  removed.push(...[...old.values()].flat());
  const newRequirements = after.requires.filter(dep => !before.requires.includes(dep));
  const oldRequirements = before.requires.filter(dep => !after.requires.includes(dep));
  return { added, removed, changed, newRequirements, oldRequirements };
}

export const snapshotPath = '.cache/docs.json';

export function readSnapshot(): DocSnapshot {
  if (!existsSync(snapshotPath)) return { schema: 1, projects: [] };
  const cache: DocSnapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
  if (cache?.schema !== 1 || !Array.isArray(cache.projects)) throw Error('Unsupported docs snapshot');
  function validate(v: Revision) {
    if (!/^(?:devel|\d+(?:\.\d+){1,3})$/.test(v.version) || !/^[0-9a-f]{40}$/.test(v.commit) ||
        !['full', 'source', 'failed'].includes(v.status) || !Array.isArray(v.requires) || !Array.isArray(v.builds) ||
        !Array.isArray(v.modules) || v.modules.some(m => !modulePath.test(m.path) || !Array.isArray(m.entries) ||
          m.entries.some(e => !kinds.test(e.kind) || !e.name || !e.signature || !Number.isSafeInteger(e.line) || e.line < 1))) {
      throw Error('Invalid documentation revision: ' + v.version);
    }
  }
  if (cache.std) validate(cache.std);
  for (const project of cache.projects) {
    if (!project.id || !project.repo || !Array.isArray(project.versions)) throw Error('Invalid documentation project');
    for (const v of project.versions) {
      validate(v);
      // Older snapshots stored the failure of a branch on a previously successful commit.
      const legacy = v as Revision & { failure?: Failure };
      if (legacy.failure) {
        (project.failures ??= {})[v.version] = legacy.failure;
        delete legacy.failure;
      }
    }
  }
  return cache;
}

export function coverage(entries: DocEntry[]) {
  const count = entries.filter(entry => entry.description?.trim()).length;
  return { documented: count, coverage: entries.length ? Math.round(100 * count / entries.length) : null };
}

export const versionPath = (pkg: DocPackage, version: string) => '/docs/' + pkg.id + '/' + version + '/';
const hash = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 12);

function prepareRevision(pkg: DocPackage, revision: Revision, failure?: Failure) {
  const base = versionPath(pkg, revision.version);
  const source = pkg.url + '/blob/' + (revision.commit || 'v' + revision.version) + '/';
  const modules = revision.modules.map(mod => {
    const name = pkg.id === 'std' ? 'std/' + mod.path.slice(mod.path.lastIndexOf('/') + 1).slice(0, -4) : mod.path.replace(/^src\//, '').slice(0, -4);
    const url = base + 'm-' + hash(mod.path) + '.html';
    const entries = mod.entries.map(entry => ({ ...entry, anchor: 's-' + hash(entry.line + ':' + entry.name + ':' + entry.signature) }));
    return { ...mod, name, url, entries, source: source + mod.path };
  }).sort((a, b) => a.name.localeCompare(b.name));
  const symbols: ApiSymbol[] = modules.flatMap(mod => mod.entries.map(({ name, kind, signature, anchor }) =>
    ({ id: pkg.id, name, kind, module: mod.name, signature, url: mod.url + '#' + anchor })));
  const entries = modules.flatMap(mod => mod.entries);
  const kinds = Array.from(Map.groupBy(entries, e => e.kind), ([kind, rows]) =>
    ({ kind, documented: coverage(rows).documented, total: rows.length }));
  return { ...revision, failure, modules, ...coverage(entries), url: base, symbols, kinds };
}

export type Reference = ReturnType<typeof prepareRevision>;
export type ReferenceModule = Reference['modules'][number];
export type { ApiSymbol };

export function documentation(pkg: DocPackage, revisions: Revision[], failures?: Record<string, Failure>) {
  const versions = revisions.map(r => prepareRevision(pkg, r, failures?.[r.version]))
    .sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }));
  const current = versions.find(v => v.version !== 'devel' && v.symbols.length) || versions.find(v => v.symbols.length) || versions[0];
  const docVersions = versions.map(({ version, commit, url, coverage, status }) =>
    ({ version, commit, url, markdown: url + 'index.md', coverage, status }));
  const builds = versions.flatMap(v => v.builds.map(b => ({ ...b, version: v.version, commit: v.commit, coverage: v.coverage })));
  return { versions, current, docVersions, builds };
}

// The oldest usable revision has no predecessor. Show its changes towards
// the newest revision instead, in the same direction in HTML and Markdown.
export function revisionDiff(versions: Reference[], index: number) {
  const revision = versions[index];
  if (!revision.symbols.length) return;
  const older = versions.slice(index + 1).find(v => v.symbols.length);
  const previous = older || revision;
  const current = older ? revision : versions[0];
  if (previous === current || !current.symbols.length) return;
  return { previous, current, ...apiDiff(previous, current) };
}

export type RevisionDiff = NonNullable<ReturnType<typeof revisionDiff>>;
