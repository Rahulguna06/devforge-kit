import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

/**
 * Tests a regular expression pattern against sample text and returns structured matches.
 * Caps iteration count to guard against zero-length infinite loops.
 * @param {string} pattern
 * @param {string} text
 * @param {string} [flags='g']
 */
export function testRegex(pattern, text, flags = 'g') {
  const source = assertString(pattern, 'pattern');
  const sample = assertString(text, 'text');
  let compiled;
  try {
    compiled = new RegExp(source, flags);
  } catch (err) {
    throw new ToolboxError('INVALID_REGEX', err instanceof Error ? err.message : String(err));
  }

  const matches = [];
  if (!compiled.global && !compiled.sticky) {
    const m = compiled.exec(sample);
    if (m) {
      matches.push({
        match: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1),
        namedGroups: m.groups ? { ...m.groups } : null,
      });
    }
  } else {
    let m;
    let guard = 0;
    while ((m = compiled.exec(sample)) !== null && guard < 1000) {
      matches.push({
        match: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1),
        namedGroups: m.groups ? { ...m.groups } : null,
      });
      if (m[0].length === 0) compiled.lastIndex++;
      guard++;
    }
  }

  return { pattern: source, flags, count: matches.length, matches };
}
