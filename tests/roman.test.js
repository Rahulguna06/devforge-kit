import test from 'node:test';
import assert from 'node:assert/strict';
import { intToRoman, romanToInt } from '../src/tools/roman.js';

test('Roman numeral conversion validates canonical forms', () => {
  assert.equal(intToRoman(1994), 'MCMXCIV');
  assert.equal(intToRoman(2026), 'MMXXVI');
  assert.equal(romanToInt('mcmxciv'), 1994);
  assert.equal(romanToInt('XLII'), 42);
  assert.throws(() => romanToInt('IIII'), (err) => err.code === 'INVALID_ROMAN');
  assert.throws(() => intToRoman(4000), (err) => err.code === 'OUT_OF_RANGE');
});
