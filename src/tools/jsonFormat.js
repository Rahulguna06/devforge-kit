import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';
import { sortObjectKeys } from '../core/sortKeys.js';

/**
 * Converts a character offset inside text to 1-based line and column coordinates.
 * @param {string} text
 * @param {number} offset
 * @returns {{ line: number, column: number }}
 */
function offsetToLineColumn(text, offset) {
  const safeOffset = Math.max(0, Math.min(offset, text.length));
  let line = 1;
  let lastNewline = -1;
  for (let i = 0; i < safeOffset; i++) {
    if (text[i] === '\n') {
      line++;
      lastNewline = i;
    }
  }
  return { line, column: safeOffset - lastNewline };
}

/**
 * Parses JSON strictly and throws a ToolboxError containing line/column metadata on syntax errors.
 * @param {string} input
 * @returns {unknown}
 */
export function parseJsonSafe(input) {
  const raw = assertString(input, 'input');
  try {
    return JSON.parse(raw);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const posMatch = message.match(/position\s+(\d+)/i);
    const details = {};
    if (posMatch) {
      const offset = Number(posMatch[1]);
      details.offset = offset;
      Object.assign(details, offsetToLineColumn(raw, offset));
    }
    throw new ToolboxError('INVALID_JSON', message, details);
  }
}

/**
 * Formats JSON with configurable indentation and optional recursive key sorting.
 * @param {string | unknown} input
 * @param {{ indent?: number | string, sortKeys?: boolean }} [options]
 * @returns {string}
 */
export function formatJson(input, options = {}) {
  const indent = options.indent ?? 2;
  const value = typeof input === 'string' ? parseJsonSafe(input) : input;
  const normalized = options.sortKeys ? sortObjectKeys(value) : value;
  return JSON.stringify(normalized, null, indent);
}

/**
 * Minifies JSON to a single compact string.
 * @param {string | unknown} input
 * @returns {string}
 */
export function minifyJson(input) {
  const value = typeof input === 'string' ? parseJsonSafe(input) : input;
  return JSON.stringify(value);
}
