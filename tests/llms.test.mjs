import assert from 'node:assert/strict';
import test from 'node:test';
import { marked } from 'marked';
import { packageMarkdown } from '../scripts/llms.mjs';
import { block, inline, link, readmeText } from '../scripts/markdown.mjs';
import { renderReadme } from '../scripts/readme.mjs';

const context = { origin: 'https://directory.example', day: '2026-03-01' };
const pkg = {
  name: 'one', id: 'one', summary: 'A Nim package', tags: ['C++'], url: 'https://example.org/one',
  aliases: [], dependencies: [], dependents: [], docVersions: [], alternatives: [], examples: [],
  docStatus: 'unavailable', stable: 'v1', version: '2', nimRequirement: '>= 2.0', readme: '',
};

test('brief context bounds the README; download includes the complete text and one indexed revision', () => {
  const p = { ...pkg, reference: '# one 1.0 API\n', readme: '<p>' + 'example '.repeat(2000) + 'END</p>' };
  const { brief, full, contextUrl } = packageMarkdown(context, p);
  assert.match(brief, /nimble install one/);
  assert.match(brief, /Stable release: v1\n- Development manifest: 2\n- Requires Nim: >= 2.0/);
  assert.match(brief, /https:\/\/directory.example\/categories\/x~[a-f0-9]+\.md/);
  assert.ok(brief.includes(context.origin + contextUrl));
  assert.doesNotMatch(brief, /END|one 1\.0 API/);
  assert.match(full, /END\n```\n\n# one 1\.0 API/);
});

test('unlisted Nimony projects never suggest the registry package with the same name', () => {
  const p = { ...pkg, id: 'nimony~author~one', unlisted: true, nimony: true, pnakRequirements: [] };
  const text = packageMarkdown(context, p).brief;
  assert.doesNotMatch(text, /nimble install|atlas use|pnak fetch|\/examples\/nimony/);
  assert.match(text, /nimk add https:\/\/example.org\/one/);
  assert.match(text, /Manifest unavailable/);
  p.pnakRequirements = ['requires "https://example.org/one#v1"'];
  const verified = packageMarkdown(context, p).brief;
  assert.match(verified, /pnak fetch/);
  assert.ok(verified.includes(p.pnakRequirements[0]));
  assert.doesNotMatch(verified, /nimk add|nimble install/);
});

test('alternatives preserve compiler requirements alongside Nimony support', () => {
  const candidates = [
    { ...pkg, id: 'nimony~author~two', nimony: true, nimRequirement: '>= 0.6.5' },
    { ...pkg, id: 'nimony~author~three', nimony: true, nimRequirement: '' },
    { ...pkg, id: 'four', nimRequirement: '' },
  ];
  const byId = new Map(candidates.map(p => [p.id, p]));
  const alternatives = candidates.map(({ id }) => ({ id, reason: 'Shared tag' }));
  const { brief } = packageMarkdown({ ...context, byId }, { ...pkg, alternatives });
  const table = marked.lexer(brief).find(t => t.type === 'table');
  assert.deepEqual(table.rows.map(row => row[3].text), ['>= 2.0', 'Nimony >= 0.6.5', 'Nimony', '—']);
});

test('GFM preserves Nimony IDs in headings and link labels without changing their destinations', () => {
  const id = 'nimony~other~canvas';
  const p = { ...pkg, id, nimony: true, unlisted: true, pnakRequirements: [], dependencies: [{ id, text: id }] };
  const { brief, full } = packageMarkdown(context, p);
  for (const text of [brief, full]) {
    const html = marked.parse(text);
    assert.ok(html.includes(`<h1>${id}</h1>`));
    assert.ok(html.includes(`<a href="${context.origin}/pkg/${id}.md">${id}</a>`));
    assert.doesNotMatch(html, /<del>/);
  }
});

test('README exports preserve blank lines inside Nim literals and indentation at pre boundaries', () => {
  const code = '  let s = """a\n\n\nb"""\n  doAssert s.len == 5';
  const readme = renderReadme({ name: 'README.md', text: '```nim\n' + code + '\n```' }, {});
  assert.equal(readmeText(readme), code);
  assert.equal(readmeText(`<p>Intro</p>\n\n\n<p>Usage</p>${readme}<pre>  end  </pre>`),
    `Intro\n\nUsage\n\n${code}\n\n  end  `);
  const { full } = packageMarkdown(context, { ...pkg, readme });
  assert.equal(marked.lexer(full).find(t => t.type === 'code').text, code);
});

test('inline text cannot inject headings or Markdown links and nested fences remain data', () => {
  const label = inline('name\n## New section [link](https://other.invalid) <img src=x> |');
  assert.doesNotMatch(marked.parse(label), /<h2|<a |<img/);
  assert.equal(link('Example', 'javascript:alert(1)'), 'Example');
  assert.equal(link('Example', 'https://example.org/a(b)'), '[Example](https://example.org/a%28b%29)');
  const code = 'echo "ok"\n````\n## Bad\n```';
  const tokens = marked.lexer(block(code, 'nim'));
  assert.equal(tokens.length, 1);
  assert.equal(tokens[0].text, code);
});

test('package text omits active HTML and highlight spans but keeps code, indentation and special characters', () => {
  const html = renderReadme({ name: 'README.md', text: '## Example\n\n```nim\nif true:\n  echo "<&>"\n```\n\n<script>bad()</script>' }, {});
  const text = readmeText(html);
  assert.match(text, /Example\n+if true:\n  echo "<&>"/);
  assert.doesNotMatch(text, /script|bad\(\)|<span/);
});
