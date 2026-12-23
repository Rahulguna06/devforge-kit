import { ToolboxError } from '../core/errors.js';
import { assertNumber, assertString } from '../core/validate.js';

const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';

/**
 * Parses an integer string in bases 2..36 into a BigInt.
 * @param {string} raw
 * @param {number} base
 * @returns {bigint}
 */
export function parseBigIntRadix(raw, base) {
  const fromBase = assertNumber(base, 'fromBase', { min: 2, max: 36, integer: true });
  let text = assertString(raw, 'value').trim().toLowerCase().replace(/_/g, '');
  if (!text) {
    throw new ToolboxError('INVALID_NUMBER', 'Number input cannot be empty');
  }
  let negative = false;
  if (text.startsWith('-')) {
    negative = true;
    text = text.slice(1);
  } else if (text.startsWith('+')) {
    text = text.slice(1);
  }

  let acc = 0n;
  const bigBase = BigInt(fromBase);
  for (const ch of text) {
    const digit = DIGITS.indexOf(ch);
    if (digit === -1 || digit >= fromBase) {
      throw new ToolboxError('INVALID_NUMBER', `Invalid digit "${ch}" for base ${fromBase}`);
    }
    acc = acc * bigBase + BigInt(digit);
  }
  return negative ? -acc : acc;
}

/**
 * Converts a number string from one radix to common representations.
 * @param {string} value
 * @param {number} [fromBase=10]
 */
export function convertRadix(value, fromBase = 10) {
  const num = parseBigIntRadix(value, fromBase);
  return {
    binary: num.toString(2),
    octal: num.toString(8),
    decimal: num.toString(10),
    hex: num.toString(16).toUpperCase(),
    base36: num.toString(36).toUpperCase(),
  };
}
