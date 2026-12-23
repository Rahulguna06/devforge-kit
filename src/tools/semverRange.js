import { ToolboxError } from '../core/errors.js';
import { parseSemver, compareSemver } from './semver.js';

/**
 * Increments a semantic version by major, minor, or patch.
 * @param {string} version
 * @param {'major' | 'minor' | 'patch'} release
 */
export function bumpSemver(version, release) {
  const v = parseSemver(version);
  if (release === 'major') return `${v.major + 1}.0.0`;
  if (release === 'minor') return `${v.major}.${v.minor + 1}.0`;
  if (release === 'patch') return `${v.major}.${v.minor}.${v.patch + 1}`;
  throw new ToolboxError('INVALID_RELEASE', `Unsupported bump type: "${release}"`);
}

function satisfiesClause(version, clause) {
  const trimmed = clause.trim();
  if (!trimmed || trimmed === '*') return true;
  if (trimmed.startsWith('^')) {
    const target = parseSemver(trimmed.slice(1));
    if (compareSemver(version, target.formatted) < 0) return false;
    const upper =
      target.major > 0
        ? `${target.major + 1}.0.0`
        : target.minor > 0
          ? `0.${target.minor + 1}.0`
          : `0.0.${target.patch + 1}`;
    return compareSemver(version, upper) < 0;
  }
  if (trimmed.startsWith('~')) {
    const target = parseSemver(trimmed.slice(1));
    if (compareSemver(version, target.formatted) < 0) return false;
    return compareSemver(version, `${target.major}.${target.minor + 1}.0`) < 0;
  }
  for (const [op, fn] of [
    ['>=', (c) => c >= 0],
    ['<=', (c) => c <= 0],
    ['>', (c) => c > 0],
    ['<', (c) => c < 0],
    ['=', (c) => c === 0],
  ]) {
    if (trimmed.startsWith(op)) {
      return fn(compareSemver(version, trimmed.slice(op.length)));
    }
  }
  return compareSemver(version, trimmed) === 0;
}

/**
 * Checks whether a version satisfies a space-delimited comparator range (supports ^, ~, >=, <=, >, <, =).
 * @param {string} version
 * @param {string} range
 */
export function satisfiesSemver(version, range) {
  const normalized = parseSemver(version).formatted;
  return range
    .split('||')
    .some((branch) => branch.trim().split(/\s+/).every((clause) => satisfiesClause(normalized, clause)));
}
