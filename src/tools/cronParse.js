import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

const FIELD_META = [
  { key: 'minute', min: 0, max: 59 },
  { key: 'hour', min: 0, max: 23 },
  { key: 'dayOfMonth', min: 1, max: 31 },
  { key: 'month', min: 1, max: 12 },
  { key: 'dayOfWeek', min: 0, max: 6 },
];

const MONTHS = {
  JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
  JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12,
};

const DAYS = {
  SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6,
};

function parseToken(raw, min, max, isDow) {
  const token = raw.toUpperCase();
  if (isDow && DAYS[token] !== undefined) return DAYS[token];
  if (!isDow && min === 1 && max === 12 && MONTHS[token] !== undefined) return MONTHS[token];
  if (!/^\d+$/.test(token)) {
    throw new ToolboxError('INVALID_CRON', `Invalid cron value "${raw}"`);
  }
  let num = Number(token);
  if (isDow && num === 7) num = 0;
  if (num < min || num > max) {
    throw new ToolboxError('INVALID_CRON', `Cron value ${num} is out of range [${min}, ${max}]`);
  }
  return num;
}

function expandField(expr, min, max, isDow) {
  const values = new Set();
  for (const part of expr.split(',')) {
    const [rangePart, stepPart] = part.split('/');
    if (part.split('/').length > 2) {
      throw new ToolboxError('INVALID_CRON', `Invalid step expression "${part}"`);
    }
    const step = stepPart === undefined ? 1 : Number(stepPart);
    if (!Number.isInteger(step) || step < 1) {
      throw new ToolboxError('INVALID_CRON', `Invalid step "${stepPart}" in "${part}"`);
    }

    let start;
    let end;
    if (rangePart === '*') {
      start = min;
      end = max;
    } else if (rangePart.includes('-')) {
      const bounds = rangePart.split('-');
      if (bounds.length !== 2) {
        throw new ToolboxError('INVALID_CRON', `Invalid range "${rangePart}"`);
      }
      start = parseToken(bounds[0], min, max, isDow);
      end = parseToken(bounds[1], min, max, isDow);
      if (start > end) {
        throw new ToolboxError('INVALID_CRON', `Range start exceeds end in "${rangePart}"`);
      }
    } else {
      start = parseToken(rangePart, min, max, isDow);
      end = stepPart !== undefined ? max : start;
    }

    for (let v = start; v <= end; v += step) {
      values.add(v);
    }
  }
  return Array.from(values).sort((a, b) => a - b);
}

/**
 * Parses a standard 5-field cron expression into expanded integer sets.
 * @param {string} expression
 */
export function parseCron(expression) {
  const raw = assertString(expression, 'cron').trim();
  const fields = raw.split(/\s+/);
  if (fields.length !== 5) {
    throw new ToolboxError('INVALID_CRON', 'Cron expression must have exactly 5 space-separated fields');
  }

  const parsed = { raw, fields: {}, values: {} };
  FIELD_META.forEach((meta, idx) => {
    parsed.fields[meta.key] = fields[idx];
    parsed.values[meta.key] = expandField(fields[idx], meta.min, meta.max, meta.key === 'dayOfWeek');
  });
  return parsed;
}
