import { assertPlainObject, assertString, isPlainObject } from '../core/validate.js';

/**
 * Parses INI text into nested objects keyed by section name.
 * @param {string} input
 */
export function parseIni(input) {
  const result = {};
  let section = null;
  for (const rawLine of assertString(input, 'input').split(/\r\n|\r|\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith(';') || line.startsWith('#')) continue;
    const secMatch = line.match(/^\[([^\]]+)\]$/);
    if (secMatch) {
      section = secMatch[1].trim();
      if (!result[section]) result[section] = {};
      continue;
    }
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    const target = section ? result[section] : result;
    target[key] = val;
  }
  return result;
}

/**
 * Serializes a flat or section-nested object into INI format.
 * @param {Record<string, unknown>} data
 */
export function stringifyIni(data) {
  const obj = assertPlainObject(data, 'data');
  const lines = [];
  const sections = [];

  for (const [key, val] of Object.entries(obj)) {
    if (isPlainObject(val)) sections.push([key, val]);
    else lines.push(`${key}=${val ?? ''}`);
  }
  for (const [secName, secObj] of sections) {
    if (lines.length > 0) lines.push('');
    lines.push(`[${secName}]`);
    for (const [key, val] of Object.entries(secObj)) {
      lines.push(`${key}=${val ?? ''}`);
    }
  }
  return lines.join('\n');
}
