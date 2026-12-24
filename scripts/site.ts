import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { asOf } from './time.ts';
let timestamp = asOf;
export function startSite(asOfUtc: string) { timestamp = asOfUtc; previews.clear(); }
import { layout } from '../src/templates/base.ts';

export const origin = 'https://' + readFileSync(new URL('../static/CNAME', import.meta.url), 'utf8').trim();
export const esc = (value: unknown) => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
export const packageLink = (p: {id: string, name: string}) => `<a href="/pkg/${esc(p.id)}.html">${esc(p.name)}</a>`;

export function write(path: string, data: unknown) {
  if (!path.startsWith('/') || path.includes('\\') || path.split('/').includes('..')) throw Error('Invalid site path ' + path);
  const target = 'dist' + path;
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, typeof data === 'string' || Buffer.isBuffer(data) ? data : JSON.stringify(data));
}

export function previewPath(group: string, name: string) {
  if (!/^[\w-]*$/.test(group) || !/^[\w~-][\w~.-]*$/.test(name)) throw Error('Invalid preview path');
  return '/previews/' + (group ? group + '/' : '') + name + '.jpg';
}

export const previews = new Map<string, { name: string, description: string }>();
type Options = { script?: string, style?: string, image?: string, markdown?: boolean, head?: string, fullTitle?: boolean };

export function page(path: string, title: string, description: string, content: string,
                     { script, style, image, markdown, head = '', fullTitle }: Options = {}) {
  if (image && !fullTitle) previews.set(image, { name: title, description });
  const scope = path.match(/^\/(docs|nimony)\//)?.[0] || '/';
  const alternate = markdown ? esc(path.replace(/\.html$/, '.md')) : '';
  write(path, layout({
    title: esc(fullTitle ? title : title + ' · Nim Directory'), description: esc(description),
    canonical: esc(origin + path.replace(/\/index\.html$/, '/')), image: esc(origin + (image || '/previews/directory.jpg')),
    buildTime: timestamp.slice(0, 16).replace('T', ' ') + ' UTC',
    head: `<link rel="describedby" href="${scope}llms.txt">` +
          (alternate ? `<link rel="alternate" type="text/markdown" href="${alternate}">` : '') +
          (style ? `<link rel="stylesheet" href="${esc(style)}">` : '') +
          (script ? `<script type="module" src="${esc(script)}"></script>` : '') + head,
    content: content + (alternate && !fullTitle ? `<p class="md-link"><a href="${alternate}">View Markdown</a></p>` : ''),
  }));
}
