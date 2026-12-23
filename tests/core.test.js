import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ToolboxError,
  tryResult,
  assertString,
  assertNonEmptyString,
  assertNumber,
  assertPlainObject,
  isPlainObject,
  utf8ByteLength,
  stringToUtf8Bytes,
  utf8BytesToString,
  truncateCodePoints,
  sortObjectKeys,
} from '../src/core/index.js';

test('validators accept valid inputs and throw ToolboxError on invalid ones', () => {
  assert.equal(assertString('abc'), 'abc');
  assert.equal(assertNonEmptyString(' hi '), ' hi ');
  assert.equal(assertNumber(5, 'n', { min: 1, max: 10, integer: true }), 5);
  assert.equal(isPlainObject({ a: 1 }), true);
  assert.equal(isPlainObject([]), false);
  assert.equal(isPlainObject(null), false);
  assert.deepEqual(assertPlainObject({ ok: true }), { ok: true });

  assert.throws(() => assertString(42), (err) => err instanceof ToolboxError && err.code === 'INVALID_TYPE');
  assert.throws(() => assertNonEmptyString('   '), (err) => err.code === 'EMPTY_INPUT');
  assert.throws(() => assertNumber(3.5, 'n', { integer: true }), (err) => err.code === 'INVALID_INTEGER');
  assert.throws(() => assertNumber(11, 'n', { max: 10 }), (err) => err.code === 'OUT_OF_RANGE');
  assert.throws(() => assertPlainObject([1, 2]), (err) => err.code === 'INVALID_OBJECT');
});

test('tryResult wraps values and ToolboxError instances', () => {
  assert.deepEqual(tryResult(() => 99), { ok: true, value: 99 });
  const failed = tryResult(() => {
    throw new ToolboxError('BAD_INPUT', 'boom', { line: 2 });
  });
  assert.equal(failed.ok, false);
  assert.deepEqual(failed.error, { code: 'BAD_INPUT', message: 'boom', details: { line: 2 } });

  const generic = tryResult(() => {
    throw new Error('generic');
  });
  assert.deepEqual(generic, { ok: false, error: { code: 'UNKNOWN_ERROR', message: 'generic' } });
});

test('UTF-8 helpers handle multi-byte characters and truncation', () => {
  const sample = 'café 🚀';
  const bytes = stringToUtf8Bytes(sample);
  assert.equal(utf8BytesToString(bytes), sample);
  assert.equal(utf8ByteLength(sample), 10);
  assert.equal(truncateCodePoints('hello world', 8), 'hello w…');
  assert.equal(truncateCodePoints('hi', 5), 'hi');
  assert.equal(truncateCodePoints('🚀🔥✨🎉', 3, '..'), '🚀..');
});

test('sortObjectKeys sorts nested plain objects deterministically and rejects cycles', () => {
  const input = { z: 1, a: { d: 4, b: [{ y: 2, x: 1 }] } };
  const sorted = sortObjectKeys(input);
  assert.deepEqual(Object.keys(sorted), ['a', 'z']);
  assert.deepEqual(Object.keys(sorted.a), ['b', 'd']);
  assert.deepEqual(Object.keys(sorted.a.b[0]), ['x', 'y']);

  const cyclic = {};
  cyclic.self = cyclic;
  assert.throws(() => sortObjectKeys(cyclic), TypeError);
});
