import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';
import { stringToUtf8Bytes, utf8BytesToString } from '../core/bytes.js';

/** @param {string} text @param {string} [separator=''] */
export function textToHex(text, separator = '') {
  return Array.from(stringToUtf8Bytes(text))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(separator);
}

/** @param {string} hex */
export function hexToText(hex) {
  const clean = assertString(hex, 'hex').replace(/[\s:_-]+/g, '');
  if (clean.length === 0) return '';
  if (!/^[0-9a-fA-F]+$/.test(clean) || clean.length % 2 !== 0) {
    throw new ToolboxError('INVALID_HEX', 'Expected an even-length hexadecimal string');
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = Number.parseInt(clean.slice(i, i + 2), 16);
  }
  return utf8BytesToString(bytes);
}

/** @param {string} text @param {string} [separator=' '] */
export function textToBinary(text, separator = ' ') {
  return Array.from(stringToUtf8Bytes(text))
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(separator);
}

/** @param {string} binary */
export function binaryToText(binary) {
  const clean = assertString(binary, 'binary').replace(/\s+/g, '');
  if (clean.length === 0) return '';
  if (!/^[01]+$/.test(clean) || clean.length % 8 !== 0) {
    throw new ToolboxError('INVALID_BINARY', 'Expected binary string in 8-bit groups');
  }
  const bytes = new Uint8Array(clean.length / 8);
  for (let i = 0; i < clean.length; i += 8) {
    bytes[i / 8] = Number.parseInt(clean.slice(i, i + 8), 2);
  }
  return utf8BytesToString(bytes);
}
