import { isPlainObject } from '../core/validate.js';
import { parseJsonSafe } from './jsonFormat.js';

/**
 * Recursively computes structural differences between two JSON values.
 * @param {string | unknown} leftInput
 * @param {string | unknown} rightInput
 * @returns {Array<{ path: string, type: 'added' | 'removed' | 'changed', before?: unknown, after?: unknown }>}
 */
export function diffJson(leftInput, rightInput) {
  const left = typeof leftInput === 'string' ? parseJsonSafe(leftInput) : leftInput;
  const right = typeof rightInput === 'string' ? parseJsonSafe(rightInput) : rightInput;
  const changes = [];

  function compare(a, b, path) {
    if (Object.is(a, b)) return;

    if (Array.isArray(a) && Array.isArray(b)) {
      const maxLen = Math.max(a.length, b.length);
      for (let i = 0; i < maxLen; i++) {
        const nextPath = `${path}[${i}]`;
        if (i >= a.length) {
          changes.push({ path: nextPath, type: 'added', after: b[i] });
        } else if (i >= b.length) {
          changes.push({ path: nextPath, type: 'removed', before: a[i] });
        } else {
          compare(a[i], b[i], nextPath);
        }
      }
      return;
    }

    if (isPlainObject(a) && isPlainObject(b)) {
      const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort();
      for (const key of keys) {
        const nextPath = path ? `${path}.${key}` : key;
        const inA = Object.hasOwn(a, key);
        const inB = Object.hasOwn(b, key);
        if (!inA) {
          changes.push({ path: nextPath, type: 'added', after: b[key] });
        } else if (!inB) {
          changes.push({ path: nextPath, type: 'removed', before: a[key] });
        } else {
          compare(a[key], b[key], nextPath);
        }
      }
      return;
    }

    changes.push({ path: path || '$', type: 'changed', before: a, after: b });
  }

  compare(left, right, '');
  return changes;
}
