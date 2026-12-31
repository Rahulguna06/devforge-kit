import test from 'node:test';
import assert from 'node:assert/strict';
import { CRON_PRESETS, listCronPresets } from '../src/tools/cronPresets.js';

test('all cron presets parse and filter cleanly', () => {
  const all = listCronPresets();
  assert.equal(all.length, CRON_PRESETS.length);
  assert.ok(all.every((p) => typeof p.description === 'string' && p.description.length > 0));
  assert.equal(listCronPresets('weekdays')[0].expression, '0 9 * * 1-5');
});
