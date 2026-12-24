import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { marked } from 'marked';

const read = path => readFileSync('public' + path, 'utf8');

// Runs on the small offline fixture as well as the production snapshot. Parse
// Markdown rather than matching apparent links inside third-party code fences.
export function verifyMarkdown() {
  const origin = 'https://' + read('/CNAME').trim();
  const checked = new Set();
  function check(path, html) {
    const text = read(path);
    assert.match(text, /^# .+\n/, path);
    if (html) {
      const head = read(html).split('</head>', 1)[0];
      const scope = path.match(/^\/(docs|nimony)\//)?.[0] || '/';
      assert(head.includes(`<link rel="describedby" href="${scope}llms.txt">`), html);
      assert(head.includes(`<link rel="alternate" type="text/markdown" href="${path}">`), html);
    }
    marked.walkTokens(marked.lexer(text), token => {
      // Ignore GFM auto-links such as an email address in a description.
      if (token.type !== 'link' || !token.raw.startsWith('[')) return;
      const url = new URL(token.href);
      assert(['http:', 'https:'].includes(url.protocol), `${path}: ${url}`);
      if (url.origin !== origin || checked.has(url.pathname)) return;
      const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
      assert(existsSync('public' + file), `Broken link: ${path} -> ${file}`);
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
  for (const file of globSync('public/categories/by-letter/*.md')) check(file.slice('public'.length));
  for (const file of globSync('public/docs/**/*.html')) {
    const path = file.slice('public'.length);
    check(path.replace(/\.html$/, '.md'), path);
  }
  for (const { id, examples } of JSON.parse(read('/api/v1/packages.json'))) {
    const info = JSON.parse(read(`/api/v1/packages/${id}.json`));
    assert.equal(info.markdown, `/pkg/${id}.md`);
    assert.equal(info.context, `/pkg/${id}/context.md`);
    const card = check(info.markdown, `/pkg/${id}.html`);
    assert(card.startsWith(`# ${id}\n`), info.markdown);
    assert(check(info.context).startsWith(`# ${id}\n`), info.context);
    if (examples) check(`/examples/${id}.md`);
    const versions = JSON.parse(read(`/api/v1/packages/${id}/versions.json`));
    for (const rev of versions.docs) {
      assert.equal(rev.markdown, rev.url + 'index.md');
      assert(card.includes(rev.markdown), `Missing API revision: ${id} ${rev.version}`);
    }
    for (const alt of info.alternatives) assert(card.includes(`/pkg/${alt.id}.md`), `Missing alternative: ${id} -> ${alt.id}`);
  }
  console.log(`Verified Markdown and ${checked.size} distinct local link targets.`);
}

if (import.meta.main) verifyMarkdown();
