import test from 'node:test';
import assert from 'node:assert/strict';
import { wordWrap, dedent } from '../src/tools/wordWrap.js';

test('wordWrap wraps lines cleanly at boundaries and dedent strips common indent', () => {
  assert.equal(wordWrap('one two three four five', 10), 'one two\nthree four\nfive');
  assert.equal(dedent('    line1\n      line2\n\n    line3'), 'line1\n  line2\n\nline3');
});
