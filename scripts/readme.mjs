import GithubSlugger from 'github-slugger';
import hljs from 'highlight.js';
import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

// A README is untrusted, even when it comes from a known repository. Render
// GFM first, then apply one allowlist to Markdown, embedded HTML and highlights.
export function renderReadme(file, source) {
  if (!file?.text) return '';
  const slugger = new GithubSlugger();
  const markdown = new Marked({ renderer: {
    heading({ tokens, depth }) {
      const title = this.parser.parseInline(tokens);
      const slug = slugger.slug(title.replace(/<[^>]*>|&\w+;/g, ''));
      return `<h${depth} id="${slug}">${title}</h${depth}>\n`;
    },
    code({ text, lang }) {
      const language = lang?.split(/\s/)[0];
      if (!language || !hljs.getLanguage(language) || text.length > 32000) return false;
      return `<pre><code>${hljs.highlight(text, { language }).value}</code></pre>\n`;
    },
  }});
  const html = /\.(rst|txt)$/i.test(file.name)
    ? `<pre>${file.text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</pre>`
    : markdown.parse(file.text);

  function resolve(value, base) {
    if (!value) return '';
    try {
      if (value.startsWith('//')) return new URL('https:' + value).href;
      if (value.startsWith('/')) return new URL(value.slice(1), base).href;
      return new URL(value, base && base + (source.path || '')).href;
    } catch { return ''; }
  }

  return sanitizeHtml(html, {
    allowedTags: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'hr', 'br', 'wbr', 'a', 'img',
      'b', 'i', 'em', 'strong', 's', 'sub', 'sup', 'kbd', 'mark', 'small', 'del', 'ins', 'u',
      'code', 'pre', 'samp', 'var', 'blockquote', 'details', 'summary', 'ol', 'ul', 'li', 'input',
      'dl', 'dt', 'dd', 'table', 'thead', 'tbody', 'tfoot', 'th', 'tr', 'td', 'caption',
    ],
    allowedAttributes: {
      '*': ['id'], a: ['href', 'title'], img: ['src', 'alt', 'title', 'loading', 'width'],
      input: ['type', 'checked', 'disabled'], ol: ['start'], span: ['class'],
      td: ['colspan', 'rowspan', 'align'], th: ['colspan', 'rowspan', 'align'],
      p: ['align'], div: ['align'], details: ['open'],
    },
    allowedClasses: { span: [/^hljs-/] },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['https', 'http'] },
    allowProtocolRelative: false,
    nestingLimit: 80,
    transformTags: {
      '*': (tagName, attrs) => {
        // Keep document fragment links working without allowing collisions with the page UI.
        if (attrs.id) attrs.id = 'readme-' + attrs.id;
        if (tagName === 'a') {
          if (attrs.name) attrs.id = 'readme-' + attrs.name;
          attrs.href = attrs.href?.startsWith('#') ? '#readme-' + attrs.href.slice(1) : resolve(attrs.href, source.blob);
        }
        if (tagName === 'img') {
          attrs.src = resolve(attrs.src, source.raw);
          attrs.loading = 'lazy';
        }
        if (tagName === 'input') {
          attrs.type = 'checkbox';
          attrs.disabled = 'disabled';
        }
        return { tagName, attribs: attrs };
      },
    },
  });
}
