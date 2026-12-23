import test from 'node:test';
import assert from 'node:assert/strict';
import { convertTimestamp, formatRelativeTime } from '../src/tools/timestamp.js';
import { parseDuration, formatDuration } from '../src/tools/duration.js';
import { parseCron } from '../src/tools/cronParse.js';
import { describeCron } from '../src/tools/cronDescribe.js';
import { getNextCronRuns } from '../src/tools/cronNext.js';
import { convertRadix } from '../src/tools/radix.js';
import { formatBytes, formatCompactNumber } from '../src/tools/formatNumbers.js';

test('timestamp conversion handles seconds, milliseconds, ISO, and relative labels', () => {
  const ref = Date.UTC(2026, 0, 1, 12, 0, 0);
  const fromSec = convertTimestamp(Math.floor(ref / 1000) - 120, { referenceMs: ref });
  assert.equal(fromSec.relative, '2 minutes ago');
  assert.equal(formatRelativeTime(ref + 3600_000, ref), '1 hour from now');
  assert.equal(convertTimestamp('2026-01-01T12:00:00Z').unixSeconds, Math.floor(ref / 1000));
});

test('duration parser and formatter round-trip accurately', () => {
  const ms = parseDuration('2h 30m 15s');
  assert.equal(ms, 9_015_000);
  assert.equal(formatDuration(ms), '2h 30m 15s');
  assert.equal(formatDuration(0), '0ms');
  assert.throws(() => parseDuration('5 lightyears'), (err) => err.code === 'INVALID_DURATION');
});

test('cron parser, description, and next-run calculation work reliably', () => {
  const parsed = parseCron('*/15 9-17 * * MON-FRI');
  assert.deepEqual(parsed.values.minute, [0, 15, 30, 45]);
  assert.deepEqual(parsed.values.dayOfWeek, [1, 2, 3, 4, 5]);
  assert.match(describeCron('30 8 * * 1'), /08:30 UTC/);
  const runs = getNextCronRuns('0 9 * * *', { count: 3, from: '2026-01-01T08:00:00Z' });
  assert.deepEqual(runs, [
    '2026-01-01T09:00:00.000Z',
    '2026-01-02T09:00:00.000Z',
    '2026-01-03T09:00:00.000Z',
  ]);
});

test('radix and number formatters handle arbitrary BigInt and byte sizes', () => {
  assert.deepEqual(convertRadix('ff', 16), {
    binary: '11111111',
    octal: '377',
    decimal: '255',
    hex: 'FF',
    base36: '73',
  });
  assert.equal(formatBytes(1536, { binary: true }), '1.5 KiB');
  assert.equal(formatBytes(2500), '2.5 KB');
  assert.equal(formatCompactNumber(1_450_000), '1.5M');
});
