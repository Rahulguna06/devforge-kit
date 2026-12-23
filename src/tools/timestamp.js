import { ToolboxError } from '../core/errors.js';

/**
 * Formats relative time between targetMs and referenceMs.
 * @param {number} targetMs
 * @param {number} [referenceMs]
 * @returns {string}
 */
export function formatRelativeTime(targetMs, referenceMs = Date.now()) {
  const diffSec = Math.round((targetMs - referenceMs) / 1000);
  const absSec = Math.abs(diffSec);
  const suffix = diffSec >= 0 ? 'from now' : 'ago';

  if (absSec < 5) return 'just now';
  if (absSec < 60) return `${absSec} seconds ${suffix}`;
  const mins = Math.round(absSec / 60);
  if (mins < 60) return `${mins} ${mins === 1 ? 'minute' : 'minutes'} ${suffix}`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${suffix}`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} ${days === 1 ? 'day' : 'days'} ${suffix}`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'} ${suffix}`;
  const years = Math.round(days / 365);
  return `${years} ${years === 1 ? 'year' : 'years'} ${suffix}`;
}

/**
 * Converts a Unix timestamp (seconds or milliseconds) or ISO-8601 date string.
 * @param {string | number | Date} input
 * @param {{ referenceMs?: number }} [options]
 */
export function convertTimestamp(input, options = {}) {
  let ms;
  if (input instanceof Date) {
    ms = input.getTime();
  } else if (typeof input === 'number' || (typeof input === 'string' && /^-?\d+$/.test(input.trim()))) {
    const num = Number(input);
    ms = Math.abs(num) < 1e11 ? num * 1000 : num;
  } else if (typeof input === 'string') {
    ms = Date.parse(input.trim());
  } else {
    throw new ToolboxError('INVALID_TIMESTAMP', 'Unsupported timestamp input');
  }

  if (!Number.isFinite(ms)) {
    throw new ToolboxError('INVALID_TIMESTAMP', `Unable to parse timestamp: "${input}"`);
  }

  const date = new Date(ms);
  return {
    unixSeconds: Math.floor(ms / 1000),
    unixMillis: ms,
    iso: date.toISOString(),
    utc: date.toUTCString(),
    dateOnly: date.toISOString().slice(0, 10),
    relative: formatRelativeTime(ms, options.referenceMs),
  };
}
