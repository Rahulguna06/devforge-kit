import { assertString } from '../core/validate.js';
import { splitWords } from './textCase.js';

const SMALL_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'per', 'the', 'to', 'via',
]);

/**
 * Converts input text to typographic title case while preserving small interior words.
 * @param {string} input
 * @returns {string}
 */
export function toTitleCase(input) {
  const words = splitWords(input);
  return words
    .map((word, index) => {
      const isEdge = index === 0 || index === words.length - 1;
      if (!isEdge && SMALL_WORDS.has(word)) {
        return word;
      }
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(' ');
}

/**
 * Converts input text to sentence case, capitalizing the first letter after sentence boundaries.
 * @param {string} input
 * @returns {string}
 */
export function toSentenceCase(input) {
  const str = assertString(input, 'input').trim().toLowerCase();
  if (!str) return '';
  return str.replace(/(^|[.!?]\s+)([a-z])/g, (_, prefix, ch) => prefix + ch.toUpperCase());
}

/**
 * Toggles character casing between uppercase and lowercase.
 * @param {string} input
 * @returns {string}
 */
export function toToggleCase(input) {
  const str = assertString(input, 'input');
  let out = '';
  for (const ch of str) {
    const upper = ch.toUpperCase();
    out += ch === upper ? ch.toLowerCase() : upper;
  }
  return out;
}
