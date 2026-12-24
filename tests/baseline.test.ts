import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { differences, inventory } from '../scripts/baseline.ts';

test('the reference detects a missing URL, anchor, tag, changed count and initial ordering', t => {
  const root = mkdtempSync(join(tmpdir(), 'nim-reference-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const write = (file: string, text: string) => writeFileSync(join(root, file), text);
  mkdirSync(join(root, 'api/v1/packages/Nim'), { recursive: true });
  mkdirSync(join(root, 'js'));
  write('index.html', '<p id="a">Test</p>');
  write('about.html', '');
  write('api/v1/packages.json', '[{"id":"Nim","stars":0}]');
  write('api/v1/packages/Nim/versions.json', '{"releases":[{"tag":"v1"}]}');
  write('js/initial.json', '{"all":[{"id":"Nim"}],"nimony":[]}');
  const before = inventory(root);
  write('index.html', "<p id='a'>  Test  </p>");
  assert.deepEqual(differences(before.facts, inventory(root).facts), []);
  rmSync(join(root, 'about.html'));
  write('index.html', '<p>Test</p>');
  write('api/v1/packages.json', '[{"id":"Nim","stars":null}]');
  write('api/v1/packages/Nim/versions.json', '{"releases":[]}');
  write('js/initial.json', '{"all":[],"nimony":[]}');
  assert.deepEqual(differences(before.facts, inventory(root).facts).map(d => d.key).sort(),
    ['/#a', '/about.html', 'package Nim stars', 'release Nim v1', 'search all']);
});
