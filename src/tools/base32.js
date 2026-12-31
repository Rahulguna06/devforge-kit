import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';
import { stringToUtf8Bytes, utf8BytesToString } from '../core/bytes.js';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

/**
 * Encodes UTF-8 text into RFC-4648 Base32.
 * @param {string} input
 * @param {{ padding?: boolean }} [options]
 * @returns {string}
 */
export function encodeBase32(input, options = {}) {
  const bytes = stringToUtf8Bytes(input);
  const padding = options.padding ?? true;
  if (bytes.length === 0) return '';

  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    out += ALPHABET[(value << (5 - bits)) & 31];
  }
  if (padding) {
    while (out.length % 8 !== 0) out += '=';
  }
  return out;
}

/**
 * Decodes RFC-4648 Base32 text back into UTF-8.
 * @param {string} input
 * @returns {string}
 */
export function decodeBase32(input) {
  const clean = assertString(input, 'input').trim().toUpperCase().replace(/\s+/g, '').replace(/=+$/, '');
  if (!clean) return '';

  let bits = 0;
  let value = 0;
  const out = [];
  for (const ch of clean) {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) {
      throw new ToolboxError('INVALID_BASE32', `Invalid Base32 character: "${ch}"`);
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return utf8BytesToString(Uint8Array.from(out));
}
