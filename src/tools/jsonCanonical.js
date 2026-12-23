import { sortObjectKeys } from '../core/sortKeys.js';
import { parseJsonSafe } from './jsonFormat.js';

/**
 * Produces a deterministic canonical JSON string suitable for hashing or snapshot comparison.
 * @param {string | unknown} input
 * @returns {string}
 */
export function canonicalizeJson(input) {
  const value = typeof input === 'string' ? parseJsonSafe(input) : input;
  return JSON.stringify(sortObjectKeys(value));
}

/**
 * Returns quick structural metrics for a JSON payload (depth, keys, arrays, primitives).
 * @param {string | unknown} input
 */
export function inspectJson(input) {
  const value = typeof input === 'string' ? parseJsonSafe(input) : input;
  let keys = 0;
  let arrays = 0;
  let objects = 0;
  let primitives = 0;
  let maxDepth = 0;

  function walk(node, depth) {
    if (depth > maxDepth) maxDepth = depth;
    if (node === null || typeof node !== 'object') {
      primitives++;
      return;
    }
    if (Array.isArray(node)) {
      arrays++;
      for (const item of node) walk(item, depth + 1);
      return;
    }
    objects++;
    const entries = Object.entries(node);
    keys += entries.length;
    for (const [, val] of entries) walk(val, depth + 1);
  }

  walk(value, 1);
  return {
    rootType: Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value,
    maxDepth,
    objects,
    arrays,
    keys,
    primitives,
  };
}
