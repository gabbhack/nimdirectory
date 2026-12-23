import { DomUtils, parseDocument } from 'htmlparser2';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const modulePath = /^(?:[\w][\w.-]*\/)*[\w][\w.-]*\.nim$/;
const kinds = /^(proc|func|method|iterator|template|macro|converter|type|var|let|const)$/;
const text = (value, max = 4096) => typeof value === 'string' ? value.slice(0, max).trim() : '';
const key = name => name.charAt(0) + name.slice(1).replaceAll('_', '').toLowerCase();

// Preserve code boundaries in compiler output without retaining any HTML.
function plain(html) {
  function visit(node) {
    if (node.name === 'pre') return '\n```nim\n' + DomUtils.textContent(node) + '\n```\n';
    if (node.name === 'tt' || node.name === 'code') return '`' + DomUtils.textContent(node) + '`';
    return node.children ? node.children.map(visit).join('') : DomUtils.textContent(node);
  }
  return visit(parseDocument(text(html, 8192))).trim();
}

function example(lines) {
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
function declarations(lines) {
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

function header(signature) {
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
export function fromSource(path, source) {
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
export function fromJsondoc(record, files) {
  const path = typeof record?.orig === 'string' && record.orig.startsWith('/src/') ? record.orig.slice(5) : '';
  if (!modulePath.test(path) || !files.has(path) || !Array.isArray(record.entries)) return;
  const entries = [];
  for (const entry of record.entries) {
    const kind = text(entry?.type).replace(/^sk/, '').toLowerCase();
    const name = text(entry?.name, 128), signature = text(entry?.code);
    if (!kinds.test(kind) || !name || !signature || !(Number.isSafeInteger(entry.line) && entry.line > 0)) continue;
    entries.push({ kind, name, signature, line: entry.line, description: plain(entry.description) });
  }
  return { path, example: example(files.get(path).split(/\r?\n/)), description: plain(record.moduleDescription), entries };
}

export const publicStd = file => /^(?:system\.nim$|(?:std|pure|core|impure|posix|js|wrappers)\/)/.test(file) &&
  !file.includes('/private/') && modulePath.test(file);

export function standardLibrary() {
  const dump = JSON.parse(execFileSync('nim', ['dump', '--dump.format:json', '--skipParentCfg', '--skipUserCfg',
    '--skipProjCfg', 'src/nimidirectory.nim'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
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

export function apiDiff(before, after) {
  function collect(modules) {
    return modules.flatMap(mod => mod.entries.map(entry => ({
      id: [mod.path, entry.kind, key(entry.name)].join(':'), path: mod.path, signature: entry.signature,
    })));
  }
  const bySymbol = rows => Map.groupBy(rows, row => row.id);
  const old = bySymbol(collect(before.modules)), current = bySymbol(collect(after.modules));
  const added = [], removed = [], changed = [];
  for (const [id, list] of current) {
    const candidates = old.get(id) || [];
    const unmatched = [];
    for (const entry of list) {
      const match = candidates.findIndex(item => item.signature === entry.signature);
      if (match >= 0) candidates.splice(match, 1);
      else unmatched.push(entry);
    }
    for (const entry of unmatched) {
      if (candidates.length) changed.push([candidates.shift(), entry]);
      else added.push(entry);
    }
  }
  removed.push(...[...old.values()].flat());
  const newRequirements = after.requires.filter(dep => !before.requires.includes(dep));
  const oldRequirements = before.requires.filter(dep => !after.requires.includes(dep));
  return { added, removed, changed, newRequirements, oldRequirements };
}
