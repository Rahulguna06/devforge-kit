import { assertNumber } from '../core/validate.js';

const CHARSETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}:;,.?',
};

const WORDLIST = [
  'amber', 'anchor', 'atlas', 'beacon', 'breeze', 'canyon', 'cedar', 'cipher',
  'comet', 'coral', 'crisp', 'delta', 'drift', 'ember', 'falcon', 'fjord',
  'flora', 'forge', 'frost', 'glacier', 'harbor', 'horizon', 'ivory', 'jasper',
  'kernel', 'lantern', 'maple', 'meadow', 'meteor', 'nebula', 'nimbus', 'oasis',
  'onyx', 'orbit', 'pebble', 'photon', 'prism', 'pulse', 'quartz', 'raven',
  'ridge', 'ripple', 'saffron', 'shadow', 'signal', 'silver', 'solar', 'spruce',
  'summit', 'timber', 'topaz', 'tundra', 'vector', 'velvet', 'violet', 'zenith',
];

function randomInt(max) {
  const arr = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let value;
  do {
    globalThis.crypto.getRandomValues(arr);
    value = arr[0];
  } while (value >= limit);
  return value % max;
}

/**
 * Generates a cryptographically strong password with unbiased rejection sampling.
 * @param {{ length?: number, lower?: boolean, upper?: boolean, digits?: boolean, symbols?: boolean }} [options]
 */
export function generatePassword(options = {}) {
  const length = assertNumber(options.length ?? 20, 'length', { min: 4, max: 256, integer: true });
  const activeSets = [];
  if (options.lower ?? true) activeSets.push(CHARSETS.lower);
  if (options.upper ?? true) activeSets.push(CHARSETS.upper);
  if (options.digits ?? true) activeSets.push(CHARSETS.digits);
  if (options.symbols ?? true) activeSets.push(CHARSETS.symbols);
  if (activeSets.length === 0) activeSets.push(CHARSETS.lower);

  const pool = activeSets.join('');
  const chars = [];
  for (const set of activeSets) {
    if (chars.length < length) {
      chars.push(set[randomInt(set.length)]);
    }
  }
  while (chars.length < length) {
    chars.push(pool[randomInt(pool.length)]);
  }
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  const value = chars.join('');
  const entropyBits = Number((length * Math.log2(pool.length)).toFixed(1));
  return { value, length, poolSize: pool.length, entropyBits };
}

/**
 * Generates a memorable hyphenated passphrase from a curated wordlist.
 * @param {{ words?: number, separator?: string }} [options]
 */
export function generatePassphrase(options = {}) {
  const words = assertNumber(options.words ?? 4, 'words', { min: 2, max: 12, integer: true });
  const separator = options.separator ?? '-';
  const chosen = Array.from({ length: words }, () => WORDLIST[randomInt(WORDLIST.length)]);
  const entropyBits = Number((words * Math.log2(WORDLIST.length)).toFixed(1));
  return { value: chosen.join(separator), words, entropyBits };
}
