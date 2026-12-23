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
  return `${exp === 0 ? Math.round(scaled) : Number(scaled.toFixed(decimals))} ${units[exp]}`;
}

/**
 * Formats numbers using compact SI suffixes (K, M, B, T).
 * @param {number} num
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatCompactNumber(num, options = {}) {
  const value = assertNumber(num, 'num');
  const decimals = options.decimals ?? 1;
  const abs = Math.abs(value);
  const tiers = [
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [threshold, suffix] of tiers) {
    if (abs >= threshold) {
      return `${Number((value / threshold).toFixed(decimals))}${suffix}`;
    }
  }
  return String(value);
}
