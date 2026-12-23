import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, '../bin/devforge.js');

function runCli(args, input = undefined) {
  return execFileSync(process.execPath, [BIN, ...args], {
    input,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  }).trim();
}

test('CLI help, list, and search commands succeed', () => {
  assert.match(runCli(['help']), /Zero-dependency developer toolbox/);
  assert.match(runCli(['list']), /json-format/);
  assert.match(runCli(['search', 'wcag']), /wcag-contrast/);
});

test('CLI converts cases, slugs, JSON via stdin, hashes, contrast, and cron', () => {
  const cases = JSON.parse(runCli(['case', 'hello_world']));
  assert.equal(cases.camel, 'helloWorld');
  assert.equal(runCli(['slug', 'Hello & World!']), 'hello-and-world');

  const formatted = runCli(['json', 'format', '--sort'], '{"b":1,"a":2}');
  assert.equal(formatted, '{\n  "a": 2,\n  "b": 1\n}');

  const hashed = JSON.parse(runCli(['hash', 'abc']));
  assert.equal(hashed.sha256, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');

  const contrast = JSON.parse(runCli(['contrast', '#000000', '#ffffff']));
  assert.equal(contrast.grade, 'AAA');

  const cron = JSON.parse(runCli(['cron', '0 9 * * *', '--next=2']));
  assert.equal(cron.nextRuns.length, 2);
});
