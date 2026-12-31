import { assertPlainObject, assertString } from '../core/validate.js';

/**
 * Parses `.env` text into a plain key/value object.
 * @param {string} input
 * @returns {Record<string, string>}
 */
export function parseEnv(input) {
  const result = {};
  const lines = assertString(input, 'input').split(/\r\n|\r|\n/);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const line = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed;
    const eq = line.indexOf('=');
    if (eq === -1) continue;

    const key = line.slice(0, eq).trim();
    if (!key) continue;
    let val = line.slice(eq + 1).trim();

    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      const quote = val[0];
      val = val.slice(1, -1);
      if (quote === '"') {
        val = val.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
      }
    } else {
      const commentIdx = val.indexOf(' #');
      if (commentIdx !== -1) val = val.slice(0, commentIdx).trim();
    }
    result[key] = val;
  }
  return result;
}

/**
 * Serializes a key/value object back into `.env` format.
 * @param {Record<string, unknown>} entries
 * @returns {string}
 */
export function stringifyEnv(entries) {
  const obj = assertPlainObject(entries, 'entries');
  return Object.entries(obj)
    .map(([key, value]) => {
      const str = value === null || value === undefined ? '' : String(value);
      const needsQuote = /[\s#"']/.test(str);
      const formatted = needsQuote
        ? `"${str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`
        : str;
      return `${key}=${formatted}`;
    })
    .join('\n');
}
