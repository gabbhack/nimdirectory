import type { AnyNode } from 'domhandler';
import { DomUtils, parseDocument } from 'htmlparser2';
import { webUrl } from './sources.ts';

// Package metadata must not create new sections, links or HTML in an index.
export function inline(value: string | number | null | undefined) {
  return String(value ?? '')
    .replace(/\s+/gu, ' ')
    .trim()
    .replace(/(https?|ftp):\/\//gi, '$1&#58;//')
    .replace(/(www)\./gi, '$1&#46;')
    .replace(/<(?=[\w/!?])/g, '&lt;')
    .replace(/[\\`*_~[\]|]/g, '\\$&');
}

export function link(label: string, url: string) {
  const target = webUrl(url).replaceAll('(', '%28').replaceAll(')', '%29');
  return target ? `[${inline(label)}](${target})` : inline(label);
}

// A README, doc comment or snippet may itself contain Markdown fences.
export function block(text: string, language = 'text') {
  let fence = '```';
  for (const [run] of text.matchAll(/`{3,}/g)) if (run.length >= fence.length) fence = run + '`';
  return `${fence}${language}\n${text}\n${fence}`;
}

// Only use the already sanitised README. Drop layout, badges and syntax spans,
// retaining line boundaries and indentation in examples, even for RST and TXT.
export function readmeText(html: string) {
  const chunks: string[] = [];
  let prose = '';
  function flush() {
    const text = prose.replace(/\n{3,}/g, '\n\n').trim();
    if (text) chunks.push(text);
    prose = '';
  }
  function visit(node: AnyNode) {
    const name = 'name' in node ? node.name : '';
    if (name === 'pre') {
      flush();
      chunks.push(DomUtils.textContent(node));
      return;
    }
    if (!('children' in node)) {
      prose += DomUtils.textContent(node);
      return;
    }
    if (name === 'tr') {
      prose += '\n';
      const cells = node.children.filter((n) => 'name' in n && (n.name === 'td' || n.name === 'th'));
      for (const [i, cell] of cells.entries()) {
        if (i) prose += ' | ';
        visit(cell);
      }
      return;
    }
    const paragraph = /^(p|div|ul|ol|blockquote|h[1-6])$/.test(name);
    if (paragraph || name === 'br' || name === 'hr') prose += '\n';
    if (name === 'li') prose += '\n- ';
    node.children.forEach(visit);
    if (paragraph) prose += '\n';
  }
  visit(parseDocument(html));
  flush();
  return chunks.join('\n\n');
}
