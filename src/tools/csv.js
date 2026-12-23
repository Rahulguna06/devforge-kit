import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

/**
 * Parses CSV text into a 2D array of string cells following RFC-4180 quoting rules.
 * @param {string} input
 * @param {{ delimiter?: string }} [options]
 * @returns {string[][]}
 */
export function parseCsv(input, options = {}) {
  const text = assertString(input, 'input');
  const delimiter = options.delimiter ?? ',';
  if (delimiter.length !== 1) {
    throw new ToolboxError('INVALID_DELIMITER', 'CSV delimiter must be a single character');
  }
  if (text.length === 0) return [];

  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"' && cell.length === 0) {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (inQuotes) {
    throw new ToolboxError('UNTERMINATED_QUOTE', 'CSV input has an unclosed quoted field');
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

/**
 * Escapes and serializes a single CSV cell value.
 * @param {unknown} value
 * @param {string} delimiter
 * @returns {string}
 */
function formatCsvCell(value, delimiter) {
  const str = value === null || value === undefined ? '' : String(value);
  if (str.includes('"') || str.includes(delimiter) || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Serializes a 2D array of cells into CSV text.
 * @param {unknown[][]} rows
 * @param {{ delimiter?: string, lineEnding?: string }} [options]
 * @returns {string}
 */
export function stringifyCsv(rows, options = {}) {
  if (!Array.isArray(rows)) {
    throw new ToolboxError('INVALID_TYPE', 'Expected rows to be an array');
  }
  const delimiter = options.delimiter ?? ',';
  const lineEnding = options.lineEnding ?? '\n';
  return rows
    .map((row) => row.map((cell) => formatCsvCell(cell, delimiter)).join(delimiter))
    .join(lineEnding);
}
