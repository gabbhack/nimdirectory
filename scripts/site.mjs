import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
export const packageLink = p => `<a href="/pkg/${esc(p.id)}.html">${esc(p.name)}</a>`;

export function write(path, data) {
  if (!path.startsWith('/') || path.includes('\\') || path.split('/').includes('..')) throw Error('Invalid site path ' + path);
  const target = 'public' + path;
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, typeof data === 'string' || Buffer.isBuffer(data) ? data : JSON.stringify(data));
}

let layout;
export const previews = new Map();
export function page(path, title, description, content, { script, style, image } = {}) {
  layout ??= readFileSync('.cache/layout.html', 'utf8');
  if (image) previews.set(image, { name: title, description });
  const slots = {
    title: esc(title + ' · Nim Directory'), description: esc(description),
    path: esc(path.replace(/\/index\.html$/, '/')), image: esc(image || '/previews/directory.jpg'),
    head: (style ? `<link rel="stylesheet" href="${esc(style)}">` : '') +
          (script ? `<script type="module" src="${esc(script)}"></script>` : ''),
    content,
  };
  write(path, layout.replace(/@@(title|description|path|image|head|content)@@/g, (_, key) => slots[key]));
}
