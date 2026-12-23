import { assertString } from '../core/validate.js';

/**
 * Transforms multi-line text with trim, empty-line removal, deduplication, and sorting.
 * @param {string} input
 * @param {{
 *   trim?: boolean,
 *   removeEmpty?: boolean,
 *   dedupe?: boolean,
 *   caseSensitive?: boolean,
 *   sort?: 'none' | 'asc' | 'desc' | 'length' | 'numeric',
 *   reverse?: boolean,
 *   prefix?: string,
 *   suffix?: string,
 * }} [options]
 * @returns {{ output: string, inputLines: number, outputLines: number, removed: number }}
 */
export function transformLines(input, options = {}) {
  const raw = assertString(input, 'input');
  let lines = raw.length === 0 ? [] : raw.split(/\r\n|\r|\n/);
  const inputLines = lines.length;

  if (options.trim) {
    lines = lines.map((line) => line.trim());
  }
  if (options.removeEmpty) {
    lines = lines.filter((line) => line.trim().length > 0);
  }
  if (options.dedupe) {
    const seen = new Set();
    const caseSensitive = options.caseSensitive ?? true;
    lines = lines.filter((line) => {
      const key = caseSensitive ? line : line.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  switch (options.sort) {
    case 'asc':
      lines = [...lines].sort((a, b) => a.localeCompare(b));
      break;
    case 'desc':
      lines = [...lines].sort((a, b) => b.localeCompare(a));
      break;
    case 'length':
      lines = [...lines].sort((a, b) => a.length - b.length || a.localeCompare(b));
      break;
    case 'numeric':
      lines = [...lines].sort((a, b) => parseFloat(a) - parseFloat(b));
      break;
    default:
      break;
  }

  if (options.reverse) {
    lines = [...lines].reverse();
  }
  if (options.prefix || options.suffix) {
    const prefix = options.prefix ?? '';
    const suffix = options.suffix ?? '';
    lines = lines.map((line) => `${prefix}${line}${suffix}`);
  }

  return {
    output: lines.join('\n'),
    inputLines,
    outputLines: lines.length,
    removed: inputLines - lines.length,
  };
}
