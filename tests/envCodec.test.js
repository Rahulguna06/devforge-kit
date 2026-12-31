import test from 'node:test';
import assert from 'node:assert/strict';
import { parseEnv, stringifyEnv } from '../src/tools/envCodec.js';

test('env parser handles comments, export prefix, quotes, and serialization', () => {
  const sample = [
    '# app config',
    'PORT=4173 # local port',
    'export APP_NAME="devforge kit"',
    "TOKEN='abc#123'",
    'MULTILINE="line1\\nline2"',
  ].join('\n');
  const parsed = parseEnv(sample);
  assert.deepEqual(parsed, {
    PORT: '4173',
    APP_NAME: 'devforge kit',
    TOKEN: 'abc#123',
    MULTILINE: 'line1\nline2',
  });
  assert.deepEqual(parseEnv(stringifyEnv(parsed)), parsed);
});
