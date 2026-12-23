import { assertString } from '../core/validate.js';

const EXTRA_MAP = {
  '&': ' and ',
  '@': ' at ',
  'ß': 'ss',
  'ø': 'o',
  'Ø': 'o',
  'ł': 'l',
  'Ł': 'l',
  'đ': 'd',
  'Đ': 'd',
  'æ': 'ae',
  'Æ': 'ae',
  'œ': 'oe',
  'Œ': 'oe',
};

/**
 * Generates a URL-safe slug from arbitrary text.
 * @param {string} input
 * @param {{ separator?: string, maxLength?: number, lower?: boolean }} [options]
 * @returns {string}
 */
export function slugify(input, options = {}) {
  const separator = options.separator ?? '-';
  const lower = options.lower ?? true;
  let str = assertString(input, 'input');

  str = str.replace(/[&@ßøØłŁđĐæÆœŒ]/g, (ch) => EXTRA_MAP[ch] ?? ch);
  str = str.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  if (lower) str = str.toLowerCase();

  const escapedSep = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  str = str
    .replace(/[^a-zA-Z0-9]+/g, separator)
    .replace(new RegExp(`^${escapedSep}+|${escapedSep}+$`, 'g'), '');

  if (options.maxLength !== undefined && str.length > options.maxLength) {
    str = str
      .slice(0, options.maxLength)
      .replace(new RegExp(`${escapedSep}+$`), '');
  }
  return str;
}
