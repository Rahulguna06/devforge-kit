import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

/**
 * Parses a URL query string (with or without leading '?') into a key-value map.
 * Repeated keys are automatically promoted to arrays.
 * @param {string} input
 * @returns {Record<string, string | string[]>}
 */
export function parseQueryString(input) {
  const raw = assertString(input, 'input').trim();
  const stripped = raw.startsWith('?') ? raw.slice(1) : raw;
  const params = new URLSearchParams(stripped);
  const result = {};

  for (const [key, value] of params.entries()) {
    if (!Object.hasOwn(result, key)) {
      result[key] = value;
    } else if (Array.isArray(result[key])) {
      result[key].push(value);
    } else {
      result[key] = [result[key], value];
    }
  }
  return result;
}

/**
 * Serializes a parameter object into a query string (without leading '?').
 * Skips null and undefined values; expands array values.
 * @param {Record<string, unknown>} params
 * @returns {string}
 */
export function stringifyQueryString(params) {
  if (!params || typeof params !== 'object') {
    throw new ToolboxError('INVALID_OBJECT', 'Expected params to be an object');
  }
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== null && item !== undefined) sp.append(key, String(item));
      }
    } else {
      sp.append(key, String(value));
    }
  }
  return sp.toString();
}

/**
 * Parses a full URL into structured parts including parsed query parameters.
 * @param {string} urlString
 */
export function parseUrlParts(urlString) {
  const raw = assertString(urlString, 'urlString').trim();
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new ToolboxError('INVALID_URL', `Invalid URL: "${raw}"`);
  }
  return {
    href: url.href,
    protocol: url.protocol,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    params: parseQueryString(url.search),
  };
}
