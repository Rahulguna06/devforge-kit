import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';
import { stringToUtf8Bytes, utf8BytesToString } from '../core/bytes.js';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/**
 * Encodes raw bytes to Base64 without relying on browser-only or Node-only globals.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function bytesToBase64(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const triple = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHABET[(triple >> 18) & 63];
    out += ALPHABET[(triple >> 12) & 63];
    out += i + 1 < bytes.length ? ALPHABET[(triple >> 6) & 63] : '=';
    out += i + 2 < bytes.length ? ALPHABET[triple & 63] : '=';
  }
  return out;
}

/**
 * Decodes Base64 or Base64URL text into raw bytes.
 * @param {string} input
 * @returns {Uint8Array}
 */
export function base64ToBytes(input) {
  const cleaned = assertString(input, 'input')
    .trim()
    .replace(/\s+/g, '')
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  if (cleaned.length === 0) return new Uint8Array(0);
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 === 1) {
    throw new ToolboxError('INVALID_BASE64', 'Input is not valid Base64 data');
  }
  const padded = cleaned.padEnd(Math.ceil(cleaned.length / 4) * 4, '=');
  const out = [];
  for (let i = 0; i < padded.length; i += 4) {
    const c0 = ALPHABET.indexOf(padded[i]);
    const c1 = ALPHABET.indexOf(padded[i + 1]);
    const c2 = padded[i + 2] === '=' ? -1 : ALPHABET.indexOf(padded[i + 2]);
    const c3 = padded[i + 3] === '=' ? -1 : ALPHABET.indexOf(padded[i + 3]);
    const triple = (c0 << 18) | (c1 << 12) | ((c2 === -1 ? 0 : c2) << 6) | (c3 === -1 ? 0 : c3);
    out.push((triple >> 16) & 255);
    if (c2 !== -1) out.push((triple >> 8) & 255);
    if (c3 !== -1) out.push(triple & 255);
  }
  return Uint8Array.from(out);
}

/** @param {string} input */
export function encodeBase64(input) {
  return bytesToBase64(stringToUtf8Bytes(input));
}

/** @param {string} input */
export function encodeBase64Url(input) {
  return encodeBase64(input).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** @param {string} input */
export function decodeBase64(input) {
  return utf8BytesToString(base64ToBytes(input));
}
