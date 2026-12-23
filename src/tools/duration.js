import { ToolboxError } from '../core/errors.js';
import { assertNumber, assertString } from '../core/validate.js';

const UNIT_MS = {
  ms: 1,
  s: 1000,
  sec: 1000,
  m: 60_000,
  min: 60_000,
  h: 3_600_000,
  hr: 3_600_000,
  d: 86_400_000,
  day: 86_400_000,
  w: 604_800_000,
  wk: 604_800_000,
};

/**
 * Parses compact human durations such as "2h 30m 15s" or "1d 4hr" into milliseconds.
 * @param {string} input
 * @returns {number}
 */
export function parseDuration(input) {
  const str = assertString(input, 'duration').trim().toLowerCase();
  if (!str) {
    throw new ToolboxError('INVALID_DURATION', 'Duration string cannot be empty');
  }
  const tokenRegex = /(\d+(?:\.\d+)?)\s*(ms|sec|min|hr|day|wk|s|m|h|d|w)\b/g;
  let total = 0;
  let consumed = '';
  let match;
  while ((match = tokenRegex.exec(str)) !== null) {
    total += Number(match[1]) * UNIT_MS[match[2]];
    consumed += match[0];
  }
  if (consumed.replace(/\s+/g, '') !== str.replace(/\s+/g, '')) {
    throw new ToolboxError('INVALID_DURATION', `Invalid duration syntax: "${input}"`);
  }
  return Math.round(total);
}

/**
 * Formats milliseconds into a compact human-readable duration string.
 * @param {number} milliseconds
 * @returns {string}
 */
export function formatDuration(milliseconds) {
  const msTotal = Math.round(assertNumber(milliseconds, 'milliseconds', { min: 0 }));
  if (msTotal === 0) return '0ms';

  let rem = msTotal;
  const parts = [];
  const table = [
    ['w', 604_800_000],
    ['d', 86_400_000],
    ['h', 3_600_000],
    ['m', 60_000],
    ['s', 1000],
    ['ms', 1],
  ];
  for (const [label, size] of table) {
    if (rem >= size) {
      const qty = Math.floor(rem / size);
      rem %= size;
      parts.push(`${qty}${label}`);
    }
  }
  return parts.join(' ');
}
