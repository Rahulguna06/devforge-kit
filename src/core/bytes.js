import { assertNumber, assertString } from './validate.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/**
 * Encodes a string into UTF-8 bytes.
 * @param {string} input
 * @returns {Uint8Array}
 */
export function stringToUtf8Bytes(input) {
  return encoder.encode(assertString(input, 'input'));
}

/**
 * Decodes UTF-8 bytes back into a string.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function utf8BytesToString(bytes) {
  return decoder.decode(bytes);
}

/**
 * Returns the UTF-8 byte length of a string.
 * @param {string} input
 * @returns {number}
 */
export function utf8ByteLength(input) {
  return stringToUtf8Bytes(input).byteLength;
}

/**
 * Truncates a string to at most maxLength code points, appending suffix when cut.
 * @param {string} input
 * @param {number} maxLength
 * @param {string} [suffix='…']
 * @returns {string}
 */
export function truncateCodePoints(input, maxLength, suffix = '…') {
  const str = assertString(input, 'input');
  const limit = assertNumber(maxLength, 'maxLength', { min: 0, integer: true });
  const points = Array.from(str);
  if (points.length <= limit) return str;
  const suffixPoints = Array.from(suffix);
  if (limit <= suffixPoints.length) {
    return suffixPoints.slice(0, limit).join('');
  }
  return points.slice(0, limit - suffixPoints.length).join('') + suffix;
}
