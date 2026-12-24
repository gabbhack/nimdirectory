import type { Source } from './sources.ts';
import type { SourceFile } from './files.ts';
import GithubSlugger from 'github-slugger';
import hljs from 'highlight.js';
import { DomUtils, parseDocument } from 'htmlparser2';
import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export function renderReadme(file: SourceFile | undefined, source: Source) {
  if (!file?.text) return '';
  try {
    return preview(file.name, file.text, source);
  } catch (error) {
    console.warn('Cannot render README for', source.url ?? file.name, error instanceof Error ? error.message : error);
    return '';
  }
}

// Apply one allowlist to Markdown, embedded HTML and highlights.
function preview(name: string, text: string, source: Source) {
  const slugger = new GithubSlugger();
  const headings = new Set<string>();
  const unnumbered = new Map<string, string | null>();
  const simplified = new Map<string, string | null>();
  const key = (slug: string) => slug.replaceAll('-', '').replaceAll('\ufe0f', '');
  const markdown = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const title = this.parser.parseInline(tokens);
        const plain = /[<&]/.test(title) ? DomUtils.textContent(parseDocument(title)) : title;
        const slug = slugger.slug(plain);
        headings.add(slug);
        const shortKey = key(slug);
        if (shortKey) simplified.set(shortKey, simplified.has(shortKey) ? null : slug);
        // Some tables of contents omit the section numbers (1.2. Setup).
        if (/^\d+(?:\.\d+)*\.\s/.test(plain)) {
          const short = slug.replace(/^\d+-/, '');
          unnumbered.set(short, unnumbered.has(short) ? null : slug);
        }
        return `<h${depth} id="${slug}">${title}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = lang?.split(/\s/)[0];
        if (!language || !hljs.getLanguage(language) || text.length > 32000) return false;
        return `<pre><code>${hljs.highlight(text, { language }).value}</code></pre>\n`;
      },
    },
  });
  const html = /\.(rst|txt)$/i.test(name)
    ? `<pre>${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</pre>`
    : markdown.parse(text, { async: false });

  let explicit: Set<string> | undefined;
  function localAnchor(value: string) {
    let id;
    try {
      id = decodeURIComponent(value.slice(1));
    } catch {
      return '';
    }
    if (!id) return '#readme';
    const lower = id.toLowerCase();
    if (headings.has(lower)) return '#readme-' + encodeURIComponent(lower);
    // Raw HTML can define a target after the table of contents.
    explicit ??= new Set(
      DomUtils.findAll(
        (el) => !!(el.attribs.id || (el.name === 'a' && el.attribs.name)),
        parseDocument(html).children,
      ).map((el) => (el.name === 'a' && el.attribs.name) || el.attribs.id),
    );
    if (explicit.has(id)) return '#readme-' + encodeURIComponent(id);
    const heading = unnumbered.get(lower) || simplified.get(key(lower));
    if (heading) return '#readme-' + encodeURIComponent(heading);
    return lower === 'top' ? '#readme' : '';
  }

  function resolve(value: string, base?: string) {
    if (!value) return '';
    try {
      if (value.startsWith('//')) return new URL('https:' + value).href;
      if (value.startsWith('/')) return new URL(value.slice(1), base).href;
      return new URL(value, base && base + (source.path || '')).href;
    } catch {
      return '';
    }
  }

  return sanitizeHtml(html, {
    allowedTags: [
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'div',
      'span',
      'hr',
      'br',
      'wbr',
      'a',
      'img',
      'b',
      'i',
      'em',
      'strong',
      's',
      'sub',
      'sup',
      'kbd',
      'mark',
      'small',
      'del',
      'ins',
      'u',
      'code',
      'pre',
      'samp',
      'var',
      'blockquote',
      'details',
      'summary',
      'ol',
      'ul',
      'li',
      'input',
      'dl',
      'dt',
      'dd',
      'table',
      'thead',
      'tbody',
      'tfoot',
      'th',
      'tr',
      'td',
      'caption',
    ],
    allowedAttributes: {
      '*': ['id'],
      a: ['href', 'title'],
      img: ['src', 'alt', 'title', 'loading', 'width'],
      input: ['type', 'checked', 'disabled'],
      ol: ['start'],
      span: ['class'],
      td: ['colspan', 'rowspan', 'align'],
      th: ['colspan', 'rowspan', 'align'],
      p: ['align'],
      div: ['align'],
      details: ['open'],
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
          attrs.href = attrs.href?.startsWith('#') ? localAnchor(attrs.href) : resolve(attrs.href, source.blob);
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
