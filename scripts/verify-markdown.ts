import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { DomUtils, parseDocument } from 'htmlparser2';
import { marked } from 'marked';
import { checkedReleases } from './baseline.ts';

const read = (path: string) => readFileSync('dist' + path, 'utf8');
const title = (text: string) =>
  DomUtils.textContent(parseDocument(marked.parseInline(text.slice(2, text.indexOf('\n')), { async: false })));

// Runs on the small offline fixture as well as the production snapshot. Parse
// Markdown rather than matching apparent links inside third-party code fences.
export function verifyMarkdown() {
  const origin = 'https://' + read('/CNAME').trim();
  const checked = new Set<string>();
  function check(path: string, html?: string) {
    const text = read(path);
    assert.match(text, /^# .+\n/, path);
    const tokens = marked.lexer(text);
    if (html) {
      const page = read(html);
      const head = page.split('</head>', 1)[0];
      if (path.startsWith('/docs/') && path.endsWith('/index.md')) {
        const diff = tokens.some((t) => t.type === 'heading' && t.depth === 2 && t.text === 'API diff');
        assert.equal(diff, page.includes('id="diff"'), `Mismatched API diff: ${path}`);
      }
      const scope = path.match(/^\/(docs|nimony)\//)?.[0] || '/';
      assert(head.includes(`<link rel="describedby" href="${scope}llms.txt">`), html);
      assert(head.includes(`<link rel="alternate" type="text/markdown" href="${path}">`), html);
    }
    void marked.walkTokens(tokens, (token): undefined => {
      // Ignore GFM auto-links such as an email address in a description.
      if (token.type !== 'link' || !token.raw.startsWith('[')) return;
      const url = new URL(token.href);
      assert(['http:', 'https:'].includes(url.protocol), `${path}: ${url}`);
      if (url.origin !== origin || checked.has(url.pathname)) return;
      const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
      assert(existsSync('dist' + file), `Broken link: ${path} -> ${file}`);
      checked.add(url.pathname);
    });
    return text;
  }
  assert(read('/index.html').includes('<link rel="describedby" href="/llms.txt">'));
  for (const prefix of ['', '/docs', '/nimony']) {
    const text = check(prefix + '/llms.txt');
    assert.match(text, /^# .+\n\n> .+\n\nBase URL: https:\/\//);
    assert.match(text, /\n## .+\n\n- \[.+\]\(https:\/\//);
  }
  for (const name of ['analytics', 'developers/index', 'nimony/index', 'categories/index']) {
    check(`/${name}.md`, `/${name}.html`);
  }
  for (const { slug, url } of JSON.parse(read('/api/v1/tags.json'))) check(`/categories/${slug}.md`, url);
  for (const file of globSync('dist/categories/by-letter/*.md')) check(file.slice('dist'.length));
  for (const file of globSync('dist/docs/**/*.html')) {
    const path = file.slice('dist'.length);
    check(path.replace(/\.html$/, '.md'), path);
  }
  for (const { id, examples } of JSON.parse(read('/api/v1/packages.json'))) {
    const info = JSON.parse(read(`/api/v1/packages/${id}.json`));
    assert.equal(info.markdown, `/pkg/${id}.md`);
    assert.equal(info.context, `/pkg/${id}/context.md`);
    const card = check(info.markdown, `/pkg/${id}.html`);
    assert.equal(title(card), id, info.markdown);
    assert.equal(title(check(info.context)), id, info.context);
    if (examples) check(`/examples/${id}.md`);
    const versions = JSON.parse(read(`/api/v1/packages/${id}/versions.json`));
    checkedReleases(versions, id);
    for (const rev of versions.docs) {
      assert.equal(rev.markdown, rev.url + 'index.md');
      assert(card.includes(rev.markdown), `Missing API revision: ${id} ${rev.version}`);
    }
    for (const alt of info.alternatives)
      assert(card.includes(`/pkg/${alt.id}.md`), `Missing alternative: ${id} -> ${alt.id}`);
  }
  console.log(`Verified Markdown and ${checked.size} distinct local link targets.`);
}

if (import.meta.main) verifyMarkdown();
