import { ToolboxError } from '../core/errors.js';
import { assertNumber, assertString } from '../core/validate.js';

const PAIRS = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

const VALUES = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

/** @param {number} num */
export function intToRoman(num) {
  let rem = assertNumber(num, 'num', { min: 1, max: 3999, integer: true });
  let out = '';
  for (const [val, sym] of PAIRS) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

/** @param {string} roman */
export function romanToInt(roman) {
  const s = assertString(roman, 'roman').trim().toUpperCase();
  if (!s || !/^[IVXLCDM]+$/.test(s)) {
    throw new ToolboxError('INVALID_ROMAN', `Invalid Roman numeral: "${roman}"`);
  }
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = VALUES[s[i]];
    const next = VALUES[s[i + 1]] ?? 0;
    total += curr < next ? -curr : curr;
  }
  if (total < 1 || total > 3999 || intToRoman(total) !== s) {
    throw new ToolboxError('INVALID_ROMAN', `Non-canonical Roman numeral: "${roman}"`);
  }
  return total;
}
