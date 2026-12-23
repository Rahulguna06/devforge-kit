import { isPlainObject } from './validate.js';

/**
 * Recursively creates a copy of a value with plain-object keys sorted lexicographically.
 * Handles arrays and protects against circular references using a WeakSet.
 * @param {unknown} value
 * @param {WeakSet<object>} [seen]
 * @returns {unknown}
 */
export function sortObjectKeys(value, seen = new WeakSet()) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (seen.has(value)) {
    throw new TypeError('Cannot sort keys of a circular structure');
  }
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      return value.map((item) => sortObjectKeys(item, seen));
    }
    if (!isPlainObject(value)) {
      return value;
    }
    const sorted = {};
    for (const key of Object.keys(value).sort((a, b) => a.localeCompare(b, 'en'))) {
      sorted[key] = sortObjectKeys(value[key], seen);
    }
    return sorted;
  } finally {
    seen.delete(value);
  }
}
