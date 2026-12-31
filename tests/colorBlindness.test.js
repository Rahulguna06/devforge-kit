import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateColorBlindness } from '../src/tools/colorBlindness.js';

test('CVD simulation handles all modes and preserves grayscale', () => {
  assert.equal(simulateColorBlindness('#808080', 'achromatopsia').hex, '#808080');
  assert.equal(simulateColorBlindness('#ff0000', 'protanopia').hex, '#918e00');
  assert.match(simulateColorBlindness('#2563eb', 'deuteranopia').hex, /^#[0-9a-f]{6}$/);
  assert.throws(() => simulateColorBlindness('#000000', 'unknown'), (err) => err.code === 'INVALID_MODE');
});
