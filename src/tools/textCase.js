import { assertString } from '../core/validate.js';

/**
 * Splits arbitrary text into normalized lowercase words.
 * Handles camelCase, PascalCase, snake_case, kebab-case, acronyms, and spaces.
 * @param {string} input
 * @returns {string[]}
 */
export function splitWords(input) {
  const str = assertString(input, 'input').trim();
  if (!str) return [];
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-.\\/\s]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => word.toLowerCase())
    .filter(Boolean);
}

/** @param {string} input */
export function toCamelCase(input) {
  const words = splitWords(input);
  return words
    .map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1)))
    .join('');
}

/** @param {string} input */
export function toPascalCase(input) {
  return splitWords(input)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');
}

/** @param {string} input */
export function toSnakeCase(input) {
  return splitWords(input).join('_');
}

/** @param {string} input */
export function toKebabCase(input) {
  return splitWords(input).join('-');
}

/** @param {string} input */
export function toConstantCase(input) {
  return splitWords(input).join('_').toUpperCase();
}

/** @param {string} input */
export function convertAllCases(input) {
  return {
    camel: toCamelCase(input),
    pascal: toPascalCase(input),
    snake: toSnakeCase(input),
    kebab: toKebabCase(input),
    constant: toConstantCase(input),
  };
}
