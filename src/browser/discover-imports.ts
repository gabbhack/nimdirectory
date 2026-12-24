import { identifier } from './discover-search.ts';

// Public modules shipped with the catalogue's Nim 2.4 toolchain. A bare name
// can also belong to a package, while an explicit std/ path is unambiguous.
const standard = new Set(
  `algorithm appdirs assertions async asyncdispatch asyncfile asyncfutures
  asynchttpserver asyncjs asyncmacro asyncnet asyncstreams atomics base64 bitops browsers cgi chains
  cmdline colors compilesettings complex cookies coro cpuinfo cpuload critbits cstrutils decls deques
  dirs distros dom dynlib editdistance effecttraits encodings endians enumerate enumutils envvars epoll
  exitprocs fenv files formatfloat genasts hashcommon hashes heapqueue hotcodereloading htmlgen htmlparser
  httpclient httpcore importutils inotify intsets isolation jsbigints jsconsole jscore jsfetch jsffi
  jsformdata jsheaders json jsonutils jsre kqueue lenientops lexbase linux lists locks logging logic
  macrocache macros marshal math md5 memfiles mimetypes monotimes nativesockets net nimprof nre nre2
  objectdollar oids openssl options os oserrors osproc outparams packedsets parsecfg parsecsv parsejson
  parseopt parsesql parseutils parsexml pathnorm paths pcre pegs posix posix_utils prelude random
  rationals rdstdin re registry reservedmem rlocks ropes rtarrays segfaults selectors sequtils sets
  setutils sha1 sharedlist sharedtables socketstreams ssl_certs ssl_config stackframes staticos stats
  strbasics streams streamwrapper strformat strmisc strscans strtabs strutils sugar symlinks syncio
  sysatomics sysrand system tables tasks tempfiles terminal termios threadpool time_t times tinyc
  typedthreads typeinfo typetraits unicode unittest uri varints vmutils volatile widestrs winlean with
  wordwrap wrapnils xmlparser xmltree`
    .split(/\s+/)
    .map(identifier),
);

// Keep newlines so an import inside a comment or a quoted code sample cannot
// turn into an install command. Nim block comments may nest.
export function nimSource(code: string, keepPaths = false) {
  const literals = /##?\[|#[^\n]*|"""[\s\S]*?(?:"""|$)|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)'/g;
  let output = '',
    start = 0,
    token;
  while ((token = literals.exec(code))) {
    output += code.slice(start, token.index);
    if (keepPaths && /^"[\w./-]+"$/.test(token[0])) {
      output += token[0];
      start = literals.lastIndex;
      continue;
    }
    if (token[0] === '#[' || token[0] === '##[') {
      const delimiters = token[0] === '##[' ? /##\[|\]##/g : /#\[|\]#/g;
      delimiters.lastIndex = literals.lastIndex;
      let depth = 1,
        delimiter;
      while (depth && (delimiter = delimiters.exec(code))) depth += delimiter[0] === token[0] ? 1 : -1;
      literals.lastIndex = depth ? code.length : delimiters.lastIndex;
    }
    start = literals.lastIndex;
    output += code.slice(token.index, start).includes('\n') ? '\n' : ' ';
  }
  return output + code.slice(start);
}

export function importsIn(code: string) {
  const paths = new Set<string>();
  function add(path: string) {
    const name = path
      .split(/\s+(?:as|except)\b/)[0]
      .trim()
      .replace(/^"(.+)"$/, '$1')
      .replace(/\.nim$/, '');
    if (/^(?:[\w.-]+\/)*[\w.-]+$/.test(name)) paths.add(name);
  }
  const lines = nimSource(code, true)
    .replace(/\{\.[\s\S]*?\.\}/g, ' ')
    .replace(/\s*\/\s*/g, '/')
    .replace(/(\bimport|[,[])\s*\n\s*/g, '$1 ')
    .replace(/\n\s*\]/g, ']');
  for (const line of lines.split(/[;\n]/)) {
    const from = /^\s*from\s+(.+?)\s+import\b/.exec(line);
    if (from) {
      add(from[1]);
      continue;
    }
    const match = /^\s*import\s+(.+)/.exec(line);
    if (!match) continue;
    const rest = match[1]
      .split(/\s+except\b/)[0]
      .replace(/([\w./-]+\/)\s*\[([^\]]+)\]/g, (_, prefix: string, names: string) =>
        names
          .split(',')
          .filter((s) => s.trim())
          .map((name) => prefix + name.trim())
          .join(','),
      );
    for (const path of rest.split(',')) add(path);
  }
  return [...paths];
}

export interface ModuleProvider {
  id: string;
  url?: string;
  hint?: boolean;
}
export interface ImportPackage {
  id: string;
  name: string;
  owner?: string;
  docs?: string;
  unlisted?: boolean;
  missingRepo?: string;
  pnakRequirements?: string[];
}

interface ModulePackage {
  id: string;
  name: string;
  aliases?: string[];
  examples: { imports: string[] }[];
}

export function moduleIndex(packages: ModulePackage[], symbols: { id: string; module: string; url?: string }[]) {
  const index = new Map<string, ModuleProvider[]>();
  function add(path: string, id: string, url?: string, hint = false) {
    const key = identifier(path);
    if (!index.has(key)) index.set(key, []);
    const rows = index.get(key)!;
    const old = rows.find((row) => row.id === id);
    if (!old) rows.push({ id, url: url || undefined, hint: hint || undefined });
    else if (!old.url && url) old.url = url;
  }
  for (const pkg of packages) {
    for (const name of [pkg.name, ...(pkg.aliases || [])]) add(name, pkg.id);
  }
  const ids = new Set(packages.map((p) => p.id));
  for (const symbol of symbols) {
    if (!symbol.module || (symbol.id !== 'std' && !ids.has(symbol.id))) continue;
    const path = symbol.module.replace(/\.nim$/, '');
    const url = symbol.url?.split('#')[0];
    add(path, symbol.id, url);
    if (symbol.id === 'std') add(path.replace(/^std\//, ''), 'std', url);
  }
  // An import seen in a README is evidence of use, not proof of ownership.
  for (const pkg of packages) {
    for (const example of pkg.examples) {
      for (const path of example.imports) {
        const [root] = path.split('/');
        if (root === 'std' || root === 'pkg' || root.startsWith('.') || standard.has(identifier(root))) continue;
        if (
          !index.get(identifier(root))?.some((row) => !row.hint) &&
          !index.get(identifier(path))?.some((row) => !row.hint)
        )
          add(path, pkg.id, '', true);
      }
    }
  }
  return index;
}

export function resolveImport(path: string, index: Map<string, ModuleProvider[]>): ModuleProvider[] {
  if (path.startsWith('.')) return [];
  const explicit = path.startsWith('pkg/');
  const name = path.replace(/^pkg\//, '');
  const [root] = name.split('/');
  const rows = index.get(identifier(name)) || [];
  const std = rows.find((row) => row.id === 'std');
  const builtin = std || (standard.has(identifier(name.replace(/^std\//, ''))) && { id: 'std' });
  if (root === 'std') return builtin && !explicit ? [builtin] : [];
  const candidates = rows.filter((row) => row.id !== 'std');
  if (builtin && !explicit) return [builtin, ...candidates];
  if (rows.length || name === root) return candidates;
  // A package prefix is a provider hint. Only an exact module has a docs URL.
  return (index.get(identifier(root)) || []).filter((row) => row.id !== 'std').map(({ id, hint }) => ({ id, hint }));
}

export function installCommands(packages: ImportPackage[]) {
  const names = new Set<string>(),
    requirements = new Set<string>();
  for (const p of packages) {
    if (!p.unlisted) names.add(p.name);
    for (const line of p.pnakRequirements || []) requirements.add(line);
  }
  return {
    Nimble: [...names].map((name) => 'nimble install ' + name),
    Atlas: [...names].map((name) => 'atlas use ' + name),
    '.nimble': [...names].map((name) => 'requires "' + name + '"'),
    pnak: requirements.size ? [...requirements, 'pnak fetch'] : [],
  };
}
