import { assertNumber, assertString } from '../core/validate.js';

/**
 * Wraps prose lines cleanly at word boundaries to at most maxWidth characters.
 * @param {string} input
 * @param {number} [maxWidth=80]
 */
export function wordWrap(input, maxWidth = 80) {
  const text = assertString(input, 'input');
  const width = assertNumber(maxWidth, 'maxWidth', { min: 1, integer: true });
  return text
    .split(/\r\n|\r|\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      const words = trimmed.split(/\s+/);
      const out = [];
      let current = '';
      for (const word of words) {
        if (!current) current = word;
        else if (current.length + 1 + word.length <= width) current += ` ${word}`;
        else {
          out.push(current);
          current = word;
        }
      }
      if (current) out.push(current);
      return out.join('\n');
    })
    .join('\n');
}

/**
 * Removes common leading whitespace indentation from multi-line text blocks.
 * @param {string} input
 */
export function dedent(input) {
  const lines = assertString(input, 'input').replace(/\r\n|\r/g, '\n').split('\n');
  const indents = lines
    .filter((l) => l.trim().length > 0)
    .map((l) => (l.match(/^[ \t]*/) ?? [''])[0].length);
  const minIndent = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(minIndent)).join('\n');
}
