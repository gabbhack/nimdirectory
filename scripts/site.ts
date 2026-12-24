import { execFileSync } from 'node:child_process';
import {
  constants,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname } from 'node:path';
import type { PageInput } from '../src/templates/page.ts';
import { asOf } from './time.ts';

const pages: string[] = [];
const outputs = new Set<string>();
let timestamp = asOf;

export function beginPages(asOfUtc = asOf) {
  timestamp = asOfUtc;
  previews.clear();
  outputs.clear();
  pages.length = 0;
  rmSync('.build/pages', { recursive: true, force: true });
}

function reserve(path: string) {
  if (!/^\/(?:[\w~.-]+\/)*[\w~.-]+$/.test(path) || path.split('/').some((part) => part === '.' || part === '..')) {
    throw Error('Invalid site path ' + path);
  }
  if (outputs.has(path) || existsSync('static' + path) || existsSync('dist' + path))
    throw Error('Duplicate site path ' + path);
  outputs.add(path);
}

export function renderPages() {
  if (!pages.length || existsSync('static/pages')) throw Error('Missing pages or reserved static/pages directory');
  writeFileSync('.build/routes.json', JSON.stringify(pages));
  execFileSync('node_modules/.bin/astro', ['build', '--silent'], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: 'inherit',
  });
  // Astro normalizes /index routes. Numeric build paths preserve both file and directory URLs.
  for (const [i, path] of pages.entries()) {
    const target = 'dist' + path;
    if (existsSync(target)) throw Error('Duplicate site path ' + path);
    mkdirSync(dirname(target), { recursive: true });
    renameSync('.build/html/pages/' + i + '.html', target);
  }
  copyAssets();
}

export function copyAssets() {
  // The destination already contains exports. Only files, not shared parent directories, collide.
  for (const file of readdirSync('.build/html', { recursive: true, encoding: 'utf8' })) {
    const source = '.build/html/' + file;
    if (!statSync(source).isFile()) continue;
    const target = 'dist/' + file;
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target, constants.COPYFILE_EXCL);
  }
}

export const origin = 'https://' + readFileSync(new URL('../static/CNAME', import.meta.url), 'utf8').trim();
export const esc = (value: string | number | null | undefined) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
export const packageLink = (p: { id: string; name: string }) => `<a href="/pkg/${esc(p.id)}.html">${esc(p.name)}</a>`;

export function write(path: string, data: unknown) {
  reserve(path);
  const target = 'dist' + path;
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, typeof data === 'string' || Buffer.isBuffer(data) ? data : JSON.stringify(data));
}

export function previewPath(group: string, name: string) {
  if (!/^[\w-]*$/.test(group) || !/^[\w~-][\w~.-]*$/.test(name)) throw Error('Invalid preview path');
  return '/previews/' + (group ? group + '/' : '') + name + '.jpg';
}

export const previews = new Map<string, { name: string; description: string }>();
type Options = {
  script?: string;
  style?: string;
  image?: string;
  markdown?: boolean;
  head?: string;
  fullTitle?: boolean;
};

export function page(
  path: string,
  title: string,
  description: string,
  content: string,
  { script, style, image, markdown, head = '', fullTitle }: Options = {},
) {
  if (image && !fullTitle) previews.set(image, { name: title, description });
  const scope = path.match(/^\/(docs|nimony)\//)?.[0] || '/';
  const alternate = markdown ? esc(path.replace(/\.html$/, '.md')) : '';
  reserve(path);
  const input: PageInput = {
    title: fullTitle ? title : title + ' · Nim Directory',
    description,
    canonical: origin + path.replace(/\/index\.html$/, '/'),
    image: origin + (image || '/previews/directory.jpg'),
    buildTime: timestamp.slice(0, 16).replace('T', ' ') + ' UTC',
    head:
      `<link rel="describedby" href="${scope}llms.txt">` +
      (alternate ? `<link rel="alternate" type="text/markdown" href="${alternate}">` : '') +
      (style ? `<link rel="stylesheet" href="${esc(style)}">` : '') +
      (script ? `<script type="module" src="${esc(script)}"></script>` : '') +
      head,
    content:
      content + (alternate && !fullTitle ? `<p class="md-link"><a href="${alternate}">View Markdown</a></p>` : ''),
  };
  const file = '.build/pages' + path + '.json';
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(input));
  pages.push(path);
}
