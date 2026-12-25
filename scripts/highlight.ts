import { readFileSync } from 'node:fs';
import hljs from 'highlight.js';
import { esc, write } from './site.ts';

export const nim = (code: string) => hljs.highlight(code, { language: 'nim' }).value;

// Keep documentation prose untrusted. Only the highlighter produces markup.
export function description(text?: string) {
  if (!text) return '';
  const prose = (value: string) =>
    value
      .split(/((?<!`)(?:``[^`\n]+``|`[^`\n]+`)(?!`))/)
      .map((part, i) => (i % 2 ? '<code>' + nim(part.replace(/^`+|`+$/g, '')) + '</code>' : esc(part)))
      .join('');
  // Markdown fences and reStructuredText directives occur in Nim doc comments.
  const blocks =
    /^ *```(\w*)[ \t]*\n([\s\S]*?)^ *```[ \t]*$|^([ \t]*)\.\. code-block:: nim[ \t]*\n\n?(\3[ \t]+[^\n]*(?:\n\3[ \t]+[^\n]*|\n(?=\n))*)/gim;
  let html = '',
    start = 0;
  for (const match of text.matchAll(blocks)) {
    html += prose(text.slice(start, match.index));
    const code = (match[2] ?? match[4]).trimEnd();
    const language = match[1] || 'nim';
    html += '<pre><code>' + (language.toLowerCase() === 'nim' ? nim(code) : esc(code)) + '</code></pre>';
    start = match.index + match[0].length;
  }
  return '<div class="docs-description">' + html + prose(text.slice(start)) + '</div>';
}

// Both pinned CommonJS files are standalone. Ship only core and the Nim grammar.
export function buildHighlighter() {
  const pkg = import.meta.resolve('highlight.js/package.json');
  const read = (path: string) => readFileSync(new URL(path, pkg), 'utf8');
  const module = (file: string) => `(() => { const module = {};\n${read(file)}\nreturn module.exports; })()`;
  write(
    '/js/highlight-nim.js',
    `/*! ${read('LICENSE')} */
const hljs = ${module('lib/core.js')};
hljs.registerLanguage('nim', ${module('lib/languages/nim.js')});
export default hljs;
`,
  );
}
