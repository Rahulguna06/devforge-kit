import { ToolboxError } from '../core/errors.js';
import { parseCsv, stringifyCsv } from './csv.js';

/**
 * Converts CSV text with a header row into an array of objects.
 * Skips trailing blank lines cleanly while preserving quoted multi-line fields.
 * @param {string} csvText
 * @param {{ delimiter?: string, trimHeaders?: boolean, skipEmptyRows?: boolean }} [options]
 * @returns {Array<Record<string, string>>}
 */
export function csvToJson(csvText, options = {}) {
  const skipEmptyRows = options.skipEmptyRows ?? true;
  const rows = parseCsv(csvText, options);
  if (rows.length === 0) return [];
  const trimHeaders = options.trimHeaders ?? true;
  const headers = rows[0].map((h) => (trimHeaders ? h.trim() : h));
  return rows
    .slice(1)
    .filter((row) => !(skipEmptyRows && row.length === 1 && row[0].trim() === ''))
    .map((row) => {
      const obj = {};
      headers.forEach((header, idx) => {
        obj[header] = row[idx] ?? '';
      });
      return obj;
    });
}

/**
 * Converts an array of plain objects into CSV text.
 * @param {Array<Record<string, unknown>>} records
 * @param {{ delimiter?: string, headers?: string[], lineEnding?: string }} [options]
 * @returns {string}
 */
export function jsonToCsv(records, options = {}) {
  if (!Array.isArray(records)) {
    throw new ToolboxError('INVALID_TYPE', 'Expected an array of records');
  }
  if (records.length === 0) return '';
  const headerSet = new Set(options.headers ?? []);
  if (!options.headers) {
    for (const rec of records) {
      if (rec && typeof rec === 'object') {
        for (const key of Object.keys(rec)) headerSet.add(key);
      }
    }
  }
  const headers = Array.from(headerSet);
  const rows = [
    headers,
    ...records.map((rec) =>
      headers.map((key) => {
        const val = rec?.[key];
        return val !== null && typeof val === 'object' ? JSON.stringify(val) : val;
      }),
    ),
  ];
  return stringifyCsv(rows, options);
}
