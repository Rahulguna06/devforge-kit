import { ToolboxError } from './errors.js';

/**
 * Ensures the given value is a string.
 * @param {unknown} value
 * @param {string} [name='input']
 * @returns {string}
 */
export function assertString(value, name = 'input') {
  if (typeof value !== 'string') {
    throw new ToolboxError('INVALID_TYPE', `Expected ${name} to be a string`);
  }
  return value;
}

/**
 * Ensures the given value is a non-empty string after trimming.
 * @param {unknown} value
 * @param {string} [name='input']
 * @returns {string}
 */
export function assertNonEmptyString(value, name = 'input') {
  const str = assertString(value, name);
  if (str.trim().length === 0) {
    throw new ToolboxError('EMPTY_INPUT', `Expected ${name} to be a non-empty string`);
  }
  return str;
}

/**
 * Ensures the given value is a finite number within optional bounds.
 * @param {unknown} value
 * @param {string} [name='value']
 * @param {{ min?: number, max?: number, integer?: boolean }} [bounds]
 * @returns {number}
 */
export function assertNumber(value, name = 'value', bounds = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new ToolboxError('INVALID_NUMBER', `Expected ${name} to be a finite number`);
  }
  if (bounds.integer && !Number.isInteger(value)) {
    throw new ToolboxError('INVALID_INTEGER', `Expected ${name} to be an integer`);
  }
  if (bounds.min !== undefined && value < bounds.min) {
    throw new ToolboxError('OUT_OF_RANGE', `Expected ${name} to be >= ${bounds.min}`);
  }
  if (bounds.max !== undefined && value > bounds.max) {
    throw new ToolboxError('OUT_OF_RANGE', `Expected ${name} to be <= ${bounds.max}`);
  }
  return value;
}

/**
 * Checks whether a value is a plain object (excluding null and arrays).
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
export function isPlainObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Ensures the given value is a plain object.
 * @param {unknown} value
 * @param {string} [name='object']
 * @returns {Record<string, unknown>}
 */
export function assertPlainObject(value, name = 'object') {
  if (!isPlainObject(value)) {
    throw new ToolboxError('INVALID_OBJECT', `Expected ${name} to be a plain object`);
  }
  return value;
}
