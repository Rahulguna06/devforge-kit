import test from 'node:test';
import assert from 'node:assert/strict';
import {
  splitWords,
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  toKebabCase,
  toConstantCase,
  convertAllCases,
} from '../src/tools/textCase.js';
import { toTitleCase, toSentenceCase, toToggleCase } from '../src/tools/textStyle.js';
import { slugify } from '../src/tools/slug.js';
import { getTextStats } from '../src/tools/textStats.js';
import { transformLines } from '../src/tools/lines.js';
import { diffLines } from '../src/tools/textDiff.js';
import { extractHeadings, buildMarkdownToc } from '../src/tools/markdownToc.js';

test('case converters handle mixed delimiters and acronyms', () => {
  assert.deepEqual(splitWords('XMLHttpRequest_v2-test'), ['xml', 'http', 'request', 'v2', 'test']);
  assert.equal(toCamelCase('hello_world-now'), 'helloWorldNow');
  assert.equal(toPascalCase('hello world'), 'HelloWorld');
  assert.equal(toSnakeCase('myApiEndpoint'), 'my_api_endpoint');
  assert.equal(toKebabCase('MyApiEndpoint'), 'my-api-endpoint');
  assert.equal(toConstantCase('defaultTimeoutMs'), 'DEFAULT_TIMEOUT_MS');
  assert.equal(convertAllCases('foo bar').kebab, 'foo-bar');
});

test('title, sentence, and toggle case work cleanly', () => {
  assert.equal(toTitleCase('lord of the rings'), 'Lord of the Rings');
  assert.equal(toSentenceCase('HELLO WORLD. second SENTENCE!'), 'Hello world. Second sentence!');
  assert.equal(toToggleCase('AbC12'), 'aBc12');
});

test('slugify transliterates diacritics and symbols', () => {
  assert.equal(slugify('Café & Crème Brûlée!'), 'cafe-and-creme-brulee');
  assert.equal(slugify('Straße 100 @ Berlin', { maxLength: 14 }), 'strasse-100-at');
  assert.equal(slugify('Foo Bar Baz', { separator: '_' }), 'foo_bar_baz');
});

test('getTextStats reports counts and reading time', () => {
  const stats = getTextStats('Hello world.\n\nHello again!');
  assert.equal(stats.words, 4);
  assert.equal(stats.uniqueWords, 3);
  assert.equal(stats.paragraphs, 2);
  assert.equal(stats.sentences, 2);
  assert.equal(stats.lines, 3);
  assert.equal(stats.readingMinutes, 1);
  assert.equal(getTextStats('').words, 0);
});

test('transformLines trims, deduplicates, and sorts lines', () => {
  const res = transformLines(' banana \napple\n\nApple\ncherry', {
    trim: true,
    removeEmpty: true,
    dedupe: true,
    caseSensitive: false,
    sort: 'asc',
    prefix: '- ',
  });
  assert.equal(res.output, '- apple\n- banana\n- cherry');
  assert.equal(res.removed, 2);
});

test('diffLines produces accurate LCS stats and unified diff', () => {
  const res = diffLines('a\nb\nc', 'a\nx\nc\nd');
  assert.deepEqual(res.stats, { added: 2, removed: 1, unchanged: 2 });
  assert.match(res.unified, /-b/);
  assert.match(res.unified, /\+x/);
  assert.match(res.unified, /\+d/);
});

test('markdownToc ignores fenced code blocks and deduplicates duplicate slugs', () => {
  const md = [
    '# Guide',
    '```md',
    '# Not a heading',
    '```',
    '## Setup',
    '## Setup',
  ].join('\n');
  const headings = extractHeadings(md);
  assert.equal(headings.length, 3);
  assert.equal(headings[2].slug, 'setup-1');
  assert.equal(
    buildMarkdownToc(md),
    '- [Guide](#guide)\n  - [Setup](#setup)\n  - [Setup](#setup-1)',
  );
});
