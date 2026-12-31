import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeNumbers } from '../src/tools/stats.js';

test('summarizeNumbers calculates accurate summary statistics', () => {
  const res = summarizeNumbers([2, 4, 4, 4, 5, 5, 7, 9]);
  assert.equal(res.count, 8);
  assert.equal(res.min, 2);
  assert.equal(res.max, 9);
  assert.equal(res.mean, 5);
  assert.equal(res.median, 4.5);
  assert.equal(res.stdDev, 2);
  assert.throws(() => summarizeNumbers([]), (err) => err.code === 'EMPTY_DATASET');
});
