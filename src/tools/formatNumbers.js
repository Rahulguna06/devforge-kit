import { assertNumber } from '../core/validate.js';

/**
 * Formats a byte count using binary (KiB/MiB) or decimal (KB/MB) units.
 * @param {number} bytes
 * @param {{ binary?: boolean, decimals?: number }} [options]
 * @returns {string}
 */
export function formatBytes(bytes, options = {}) {
  const value = assertNumber(bytes, 'bytes', { min: 0 });
  const binary = options.binary ?? false;
  const decimals = options.decimals ?? 2;
  const base = binary ? 1024 : 1000;
  const units = binary
    ? ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB']
    : ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  if (value === 0) return '0 B';
  const exp = Math.min(units.length - 1, Math.floor(Math.log(value) / Math.log(base)));
  const scaled = value / base ** exp;
  const factor = 10 ** decimals;
  const rounded = exp === 0 ? Math.round(scaled) : Math.round((scaled + Number.EPSILON) * factor) / factor;
  return `${rounded} ${units[exp]}`;
}

/**
 * Formats numbers using compact SI suffixes (K, M, B, T).
 * Uses epsilon-adjusted rounding to avoid binary float artifacts such as 1.45 -> 1.4.
 * @param {number} num
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatCompactNumber(num, options = {}) {
  const value = assertNumber(num, 'num');
  const decimals = options.decimals ?? 1;
  const abs = Math.abs(value);
  const factor = 10 ** decimals;
  const tiers = [
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [threshold, suffix] of tiers) {
    if (abs >= threshold) {
      const scaled = value / threshold;
      const sign = scaled < 0 ? -1 : 1;
      const rounded = sign * (Math.round((Math.abs(scaled) + Number.EPSILON) * factor) / factor);
      return `${rounded}${suffix}`;
    }
  }
  return String(value);
}
