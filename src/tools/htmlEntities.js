import { assertString } from '../core/validate.js';

const ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const NAMED_MAP = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  copy: '©',
  reg: '®',
  trade: '™',
  mdash: '—',
  ndash: '–',
  hellip: '…',
};

/**
 * Escapes HTML special characters to prevent XSS in text nodes and attributes.
 * @param {string} input
 * @returns {string}
 */
export function escapeHtml(input) {
  return assertString(input, 'input').replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);
}

/**
 * Unescapes common named and numeric HTML entities.
 * @param {string} input
 * @returns {string}
 */
export function unescapeHtml(input) {
  return assertString(input, 'input').replace(
    /&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g,
    (entity, body) => {
      if (body.startsWith('#x') || body.startsWith('#X')) {
        const code = Number.parseInt(body.slice(2), 16);
        return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
      }
      if (body.startsWith('#')) {
        const code = Number.parseInt(body.slice(1), 10);
        return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
      }
      return NAMED_MAP[body] ?? entity;
    },
  );
}
