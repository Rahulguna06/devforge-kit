import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeBase32, decodeBase32 } from '../src/tools/base32.js';

test('Base32 matches RFC-4648 vectors and round-trips Unicode', () => {
  assert.equal(encodeBase32(''), '');
  assert.equal(encodeBase32('f'), 'MY======');
  assert.equal(encodeBase32('foobar'), 'MZXW6YTBOI======');
  assert.equal(encodeBase32('foobar', { padding: false }), 'MZXW6YTBOI');
  assert.equal(decodeBase32('MZXW6YTBOI======'), 'foobar');
  assert.equal(decodeBase32(encodeBase32('devforge 🚀')), 'devforge 🚀');
  assert.throws(() => decodeBase32('189!'), (err) => err.code === 'INVALID_BASE32');
});
