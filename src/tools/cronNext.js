import { parseCron } from './cronParse.js';

/**
 * Calculates the next N UTC run timestamps matching a 5-field cron expression.
 * @param {string} expression
 * @param {{ count?: number, from?: Date | string | number }} [options]
 * @returns {string[]}
 */
export function getNextCronRuns(expression, options = {}) {
  const { values, fields } = parseCron(expression);
  const count = Math.max(1, Math.min(20, Math.floor(options.count ?? 5)));
  const startDate = options.from ? new Date(options.from) : new Date();

  const minuteSet = new Set(values.minute);
  const hourSet = new Set(values.hour);
  const domSet = new Set(values.dayOfMonth);
  const monthSet = new Set(values.month);
  const dowSet = new Set(values.dayOfWeek);

  const cursor = new Date(startDate.getTime());
  cursor.setUTCSeconds(0, 0);
  cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);

  const results = [];
  const maxYear = cursor.getUTCFullYear() + 5;

  while (results.length < count && cursor.getUTCFullYear() <= maxYear) {
    if (!monthSet.has(cursor.getUTCMonth() + 1)) {
      cursor.setUTCMonth(cursor.getUTCMonth() + 1, 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }

    const domMatch = domSet.has(cursor.getUTCDate());
    const dowMatch = dowSet.has(cursor.getUTCDay());
    const dayMatches =
      fields.dayOfMonth !== '*' && fields.dayOfWeek !== '*'
        ? domMatch || dowMatch
        : domMatch && dowMatch;

    if (!dayMatches) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }
    if (!hourSet.has(cursor.getUTCHours())) {
      cursor.setUTCHours(cursor.getUTCHours() + 1, 0, 0, 0);
      continue;
    }
    if (!minuteSet.has(cursor.getUTCMinutes())) {
      cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);
      continue;
    }

    results.push(cursor.toISOString());
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);
  }

  return results;
}
