import {
  constants,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname } from 'node:path';
import { layout, type PageInput } from '../src/templates/page.ts';
import { asOf } from './time.ts';

const outputs = new Set<string>();
let timestamp = asOf;

export function beginPages(asOfUtc = asOf) {
  timestamp = asOfUtc;
  previews.clear();
  outputs.clear();
}

function reserve(path: string) {
  if (!/^\/(?:[\w~.-]+\/)*[\w~.-]+$/.test(path) || path.split('/').some((part) => part === '.' || part === '..')) {
    throw Error('Invalid site path ' + path);
  }
  if (outputs.has(path) || existsSync('static' + path) || existsSync('dist' + path))
    throw Error('Duplicate site path ' + path);
  outputs.add(path);
}

export function copyAssets() {
  // The destination already contains exports. Only files, not shared parent directories, collide.
  for (const file of readdirSync('static', { recursive: true, encoding: 'utf8' })) {
    const source = 'static/' + file;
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
  const input: PageInput = {
    title: esc(fullTitle ? title : title + ' · Nim Directory'),
    description: esc(description),
    canonical: esc(origin + path.replace(/\/index\.html$/, '/')),
    image: esc(origin + (image || '/previews/directory.jpg')),
    buildTime: esc(timestamp.slice(0, 16).replace('T', ' ') + ' UTC'),
    head:
      `<link rel="describedby" href="${scope}llms.txt">` +
      (alternate ? `<link rel="alternate" type="text/markdown" href="${alternate}">` : '') +
      (style ? `<link rel="stylesheet" href="${esc(style)}">` : '') +
      (script ? `<script type="module" src="${esc(script)}"></script>` : '') +
      head,
    content:
      content + (alternate && !fullTitle ? `<p class="md-link"><a href="${alternate}">View Markdown</a></p>` : ''),
  };
  write(path, layout(input));
}
