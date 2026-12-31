import { ToolboxError } from '../core/errors.js';

/**
 * Computes descriptive summary statistics for a non-empty array of finite numbers.
 * @param {number[]} values
 */
export function summarizeNumbers(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new ToolboxError('EMPTY_DATASET', 'Expected a non-empty array of numbers');
  }
  const nums = values.map((n) => {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new ToolboxError('INVALID_NUMBER', `Non-finite dataset value: ${n}`);
    }
    return n;
  });
  const sorted = [...nums].sort((a, b) => a - b);
  const count = sorted.length;
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / count;
  const mid = Math.floor(count / 2);
  const median = count % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const variance = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0) / count;
  const stdDev = Math.sqrt(variance);

  return {
    count,
    min: sorted[0],
    max: sorted[count - 1],
    range: sorted[count - 1] - sorted[0],
    sum: Number(sum.toFixed(6)),
    mean: Number(mean.toFixed(6)),
    median: Number(median.toFixed(6)),
    stdDev: Number(stdDev.toFixed(6)),
  };
}
