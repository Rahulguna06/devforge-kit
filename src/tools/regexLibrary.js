import { assertString } from '../core/validate.js';

/**
 * Escapes regex metacharacters so literal text matches safely inside new RegExp().
 * @param {string} input
 * @returns {string}
 */
export function escapeRegex(input) {
  return assertString(input, 'input').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Curated collection of practical validation regex patterns. */
export const COMMON_REGEX_PATTERNS = [
  { id: 'email', label: 'Email (basic)', pattern: String.raw`^[^\s@]+@[^\s@]+\.[^\s@]+$` },
  { id: 'url', label: 'HTTP(S) URL', pattern: String.raw`^https?:\/\/[^\s/$.?#].[^\s]*$` },
  { id: 'ipv4', label: 'IPv4 Address', pattern: String.raw`^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$` },
  { id: 'hex-color', label: 'Hex Color', pattern: String.raw`^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$` },
  { id: 'slug', label: 'URL Slug', pattern: String.raw`^[a-z0-9]+(?:-[a-z0-9]+)*$` },
  { id: 'iso-date', label: 'ISO Date (YYYY-MM-DD)', pattern: String.raw`^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$` },
];
