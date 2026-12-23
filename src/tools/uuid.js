import { assertString } from '../core/validate.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const UUID_V4_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Generates an RFC-4122 version 4 UUID using CSPRNG bytes.
 * @returns {string}
 */
export function generateUuidV4() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * Generates a list of UUID v4 identifiers.
 * @param {number} count
 * @returns {string[]}
 */
export function generateUuidBatch(count = 5) {
  const safeCount = Math.max(1, Math.min(100, Math.floor(count)));
  return Array.from({ length: safeCount }, () => generateUuidV4());
}

/**
 * Validates whether a string is a properly formatted UUID (optionally restricted to v4).
 * @param {string} value
 * @param {{ version?: 4 | 'any' }} [options]
 * @returns {boolean}
 */
export function isValidUuid(value, options = {}) {
  if (typeof value !== 'string') return false;
  const candidate = assertString(value).trim();
  return options.version === 4 ? UUID_V4_REGEX.test(candidate) : UUID_REGEX.test(candidate);
}
