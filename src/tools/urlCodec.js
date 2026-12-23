import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

/** @param {string} input */
export function encodeUrlComponentStrict(input) {
  return encodeURIComponent(assertString(input, 'input')).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/** @param {string} input */
export function decodeUrlComponentStrict(input) {
  const str = assertString(input, 'input');
  try {
    return decodeURIComponent(str);
  } catch {
    throw new ToolboxError('INVALID_PERCENT_ENCODING', 'Input contains malformed percent-encoding');
  }
}

/** @param {string} input */
export function encodeUrlFull(input) {
  return encodeURI(assertString(input, 'input'));
}

/** @param {string} input */
export function decodeUrlFull(input) {
  const str = assertString(input, 'input');
  try {
    return decodeURI(str);
  } catch {
    throw new ToolboxError('INVALID_PERCENT_ENCODING', 'Input URL contains malformed percent-encoding');
  }
}
