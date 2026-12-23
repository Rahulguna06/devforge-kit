import { ToolboxError } from '../core/errors.js';
import { assertPlainObject, isPlainObject } from '../core/validate.js';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Flattens nested objects and arrays into dot-separated key paths.
 * @param {unknown} input
 * @param {{ delimiter?: string, includeArrays?: boolean }} [options]
 * @returns {Record<string, unknown>}
 */
export function flattenJson(input, options = {}) {
  const delimiter = options.delimiter ?? '.';
  const includeArrays = options.includeArrays ?? true;
  const result = {};

  function visit(node, prefix) {
    if (node === null || typeof node !== 'object') {
      if (prefix) result[prefix] = node;
      return;
    }
    if (Array.isArray(node)) {
      if (!includeArrays || node.length === 0) {
        if (prefix) result[prefix] = node;
        return;
      }
      node.forEach((item, index) => {
        const nextKey = prefix ? `${prefix}${delimiter}${index}` : String(index);
        visit(item, nextKey);
      });
      return;
    }
    const entries = Object.entries(node);
    if (entries.length === 0) {
      if (prefix) result[prefix] = {};
      return;
    }
    for (const [key, value] of entries) {
      const nextKey = prefix ? `${prefix}${delimiter}${key}` : key;
      visit(value, nextKey);
    }
  }

  if (input === null || typeof input !== 'object') {
    throw new ToolboxError('INVALID_OBJECT', 'flattenJson expects an object or array');
  }
  visit(input, '');
  return result;
}

/**
 * Reconstructs nested objects (and arrays when path segments are contiguous integers) from flat paths.
 * @param {Record<string, unknown>} flat
 * @param {{ delimiter?: string }} [options]
 * @returns {Record<string, unknown>}
 */
export function unflattenJson(flat, options = {}) {
  const obj = assertPlainObject(flat, 'flat');
  const delimiter = options.delimiter ?? '.';
  const root = {};

  for (const [pathKey, value] of Object.entries(obj)) {
    const parts = pathKey.split(delimiter);
    if (parts.some((p) => FORBIDDEN_KEYS.has(p))) {
      throw new ToolboxError('UNSAFE_KEY', `Refusing unsafe prototype key in path "${pathKey}"`);
    }
    let cursor = root;
    for (let i = 0; i < parts.length - 1; i++) {
      const key = parts[i];
      const nextIsIndex = /^\d+$/.test(parts[i + 1]);
      if (cursor[key] === undefined) {
        cursor[key] = nextIsIndex ? [] : {};
      }
      cursor = cursor[key];
    }
    const last = parts[parts.length - 1];
    cursor[last] = isPlainObject(value) ? { ...value } : value;
  }

  return root;
}
