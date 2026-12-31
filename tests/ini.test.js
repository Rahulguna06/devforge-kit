import test from 'node:test';
import assert from 'node:assert/strict';
import { parseIni, stringifyIni } from '../src/tools/ini.js';

test('INI parser and serializer round-trip root and sectioned keys', () => {
  const raw = 'env=prod\n; comment\n[server]\nhost=127.0.0.1\nport=8080';
  const parsed = parseIni(raw);
  assert.deepEqual(parsed, { env: 'prod', server: { host: '127.0.0.1', port: '8080' } });
  assert.deepEqual(parseIni(stringifyIni(parsed)), parsed);
});
