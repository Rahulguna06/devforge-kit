import { assertString } from '../core/validate.js';

/** @param {string} input */
export function normalizePosixPath(input) {
  const raw = assertString(input, 'path').replace(/\\/g, '/');
  const isAbs = raw.startsWith('/');
  const parts = [];
  for (const seg of raw.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      if (parts.length > 0 && parts[parts.length - 1] !== '..') parts.pop();
      else if (!isAbs) parts.push('..');
    } else {
      parts.push(seg);
    }
  }
  const joined = parts.join('/');
  return isAbs ? `/${joined}` : (joined || '.');
}

/** @param {...string} segments */
export function joinPosixPath(...segments) {
  return normalizePosixPath(segments.filter((s) => s !== undefined && s !== null && s !== '').join('/'));
}

/** @param {string} input */
export function getExtension(input) {
  const base = normalizePosixPath(input).split('/').pop() ?? '';
  const dot = base.lastIndexOf('.');
  if (dot <= 0) return '';
  return base.slice(dot).toLowerCase();
}
