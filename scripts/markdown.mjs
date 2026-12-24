import { DomUtils, parseDocument } from 'htmlparser2';
import { webUrl } from './sources.mjs';

// Package metadata must not create new sections, links or HTML in an index.
export function inline(value) {
  return String(value ?? '').replace(/\s+/gu, ' ').trim()
    .replace(/(https?|ftp):\/\//gi, '$1&#58;//').replace(/(www)\./gi, '$1&#46;')
    .replace(/<(?=[\w/!?])/g, '&lt;').replace(/[\\`*\[\]|]/g, '\\$&');
}

export function link(label, url) {
  const target = webUrl(url).replaceAll('(', '%28').replaceAll(')', '%29');
  return target ? `[${inline(label)}](${target})` : inline(label);
}

// A README, doc comment or snippet may itself contain Markdown fences.
export function block(text, language = 'text') {
  let fence = '```';
  for (const [run] of text.matchAll(/`{3,}/g)) if (run.length >= fence.length) fence = run + '`';
  return `${fence}${language}\n${text.trimEnd()}\n${fence}`;
}

// Only use the already sanitised README. Drop layout, badges and syntax spans,
// retaining line boundaries and indentation in examples, even for RST and TXT.
export function readmeText(html) {
  function visit(node) {
    if (node.name === 'pre') return '\n' + DomUtils.textContent(node) + '\n';
    if (!node.children) return DomUtils.textContent(node);
    if (node.name === 'tr') return '\n' + node.children.filter(n => n.name === 'td' || n.name === 'th')
      .map(n => DomUtils.textContent(n).trim()).join(' | ');
    const body = node.children.map(visit).join('');
    switch (node.name) {
      case 'br': case 'hr': return '\n';
      case 'li': return '\n- ' + body.trim();
      case 'p': case 'div': case 'ul': case 'ol': case 'blockquote':
      case 'h1': case 'h2': case 'h3': case 'h4': case 'h5': case 'h6': return '\n' + body + '\n';
      default: return body;
    }
  }
  return visit(parseDocument(html)).replace(/\n{3,}/g, '\n\n').trim();
}
