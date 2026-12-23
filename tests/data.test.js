import test from 'node:test';
import assert from 'node:assert/strict';
import { ToolboxError } from '../src/core/errors.js';
import { parseJsonSafe, formatJson, minifyJson } from '../src/tools/jsonFormat.js';
import { canonicalizeJson, inspectJson } from '../src/tools/jsonCanonical.js';
import { flattenJson, unflattenJson } from '../src/tools/jsonFlatten.js';
import { diffJson } from '../src/tools/jsonDiff.js';
import { parseCsv, stringifyCsv } from '../src/tools/csv.js';
import { csvToJson, jsonToCsv } from '../src/tools/csvJson.js';
import { parseQueryString, stringifyQueryString, parseUrlParts } from '../src/tools/queryString.js';

test('JSON formatter, canonicalizer, and safe error reporting', () => {
  const input = '{"b":1,"a":[2,3]}';
  assert.equal(canonicalizeJson(input), '{"a":[2,3],"b":1}');
  assert.equal(minifyJson(formatJson(input, { indent: 2 })), input);
  assert.deepEqual(inspectJson(input), {
    rootType: 'object',
    maxDepth: 3,
    objects: 1,
    arrays: 1,
    keys: 2,
    primitives: 3,
  });
  assert.throws(() => parseJsonSafe('{\n  "a": \n}'), (err) => err instanceof ToolboxError && err.code === 'INVALID_JSON');
});

test('flattenJson and unflattenJson round-trip nested data and block prototype keys', () => {
  const nested = { user: { name: 'Ada', scores: [10, 20] }, active: true };
  const flat = flattenJson(nested);
  assert.deepEqual(flat, {
    'user.name': 'Ada',
    'user.scores.0': 10,
    'user.scores.1': 20,
    active: true,
  });
  assert.deepEqual(unflattenJson(flat), nested);
  assert.throws(() => unflattenJson({ '__proto__.polluted': true }), (err) => err.code === 'UNSAFE_KEY');
});

test('diffJson finds added, removed, and changed paths', () => {
  const changes = diffJson(
    { a: 1, b: 2, list: [1, 2] },
    { a: 1, c: 3, list: [1, 9, 3] },
  );
  assert.deepEqual(changes, [
    { path: 'b', type: 'removed', before: 2 },
    { path: 'c', type: 'added', after: 3 },
    { path: 'list[1]', type: 'changed', before: 2, after: 9 },
    { path: 'list[2]', type: 'added', after: 3 },
  ]);
});

test('CSV parser, serializer, and JSON conversion preserve quoted values', () => {
  const rows = [
    ['name', 'note'],
    ['Ada', 'hello, "world"'],
    ['Lin', 'line1\nline2'],
  ];
  const csv = stringifyCsv(rows);
  assert.deepEqual(parseCsv(csv), rows);
  const json = csvToJson(csv);
  assert.equal(json[0].note, 'hello, "world"');
  assert.equal(jsonToCsv(json), csv);
  assert.throws(() => parseCsv('"unclosed'), (err) => err.code === 'UNTERMINATED_QUOTE');
});

test('query string helpers handle repeated keys and full URLs', () => {
  const qs = stringifyQueryString({ q: 'dev', tag: ['js', 'cli'], skip: null });
  assert.equal(qs, 'q=dev&tag=js&tag=cli');
  assert.deepEqual(parseQueryString(`?${qs}`), { q: 'dev', tag: ['js', 'cli'] });
  const parts = parseUrlParts('https://example.com:8080/tools?mode=fast#top');
  assert.equal(parts.hostname, 'example.com');
  assert.equal(parts.port, '8080');
  assert.deepEqual(parts.params, { mode: 'fast' });
});
