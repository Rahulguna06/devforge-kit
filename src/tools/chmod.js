import { ToolboxError } from '../core/errors.js';

function digitToRwx(digit) {
  return `${digit & 4 ? 'r' : '-'}${digit & 2 ? 'w' : '-'}${digit & 1 ? 'x' : '-'}`;
}

function rwxToDigit(chunk) {
  if (!/^[r-][w-][x-]$/.test(chunk)) {
    throw new ToolboxError('INVALID_CHMOD', `Invalid permission triad "${chunk}"`);
  }
  return (chunk[0] === 'r' ? 4 : 0) + (chunk[1] === 'w' ? 2 : 0) + (chunk[2] === 'x' ? 1 : 0);
}

/**
 * Parses either an octal mode ("755", "0644") or symbolic mode ("rwxr-xr-x").
 * @param {string} mode
 */
export function parseChmod(mode) {
  const raw = String(mode ?? '').trim();
  let digits;

  if (/^0?[0-7]{3}$/.test(raw)) {
    const clean = raw.slice(-3);
    digits = clean.split('').map(Number);
  } else if (/^[rwx-]{9}$/.test(raw)) {
    digits = [
      rwxToDigit(raw.slice(0, 3)),
      rwxToDigit(raw.slice(3, 6)),
      rwxToDigit(raw.slice(6, 9)),
    ];
  } else {
    throw new ToolboxError('INVALID_CHMOD', `Unsupported chmod format: "${raw}"`);
  }

  const [owner, group, others] = digits;
  return {
    octal: `${owner}${group}${others}`,
    symbolic: `${digitToRwx(owner)}${digitToRwx(group)}${digitToRwx(others)}`,
    owner: { read: Boolean(owner & 4), write: Boolean(owner & 2), execute: Boolean(owner & 1) },
    group: { read: Boolean(group & 4), write: Boolean(group & 2), execute: Boolean(group & 1) },
    others: { read: Boolean(others & 4), write: Boolean(others & 2), execute: Boolean(others & 1) },
  };
}
