import { ToolboxError } from '../core/errors.js';
import { convertTimestamp } from '../tools/timestamp.js';
import { describeCron } from '../tools/cronDescribe.js';
import { getNextCronRuns } from '../tools/cronNext.js';
import { convertRadix } from '../tools/radix.js';
import { parseSemver, compareSemver } from '../tools/semver.js';
import { bumpSemver, satisfiesSemver } from '../tools/semverRange.js';
import { parseChmod } from '../tools/chmod.js';

export function handleMiscCommand(cmd, positionals, flags) {
  if (cmd === 'time') {
    const input = positionals.join(' ') || Date.now();
    return convertTimestamp(input);
  }
  if (cmd === 'cron') {
    const expr = positionals.join(' ');
    if (!expr) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge cron "*/15 * * * *" [--next=5]');
    return {
      expression: expr,
      description: describeCron(expr),
      nextRuns: getNextCronRuns(expr, { count: Number(flags.next ?? 5) }),
    };
  }
  if (cmd === 'base') {
    const val = positionals[0];
    if (!val) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge base <value> [--from=10]');
    return convertRadix(val, Number(flags.from ?? 10));
  }
  if (cmd === 'semver') {
    const [version, action, target] = positionals;
    if (!version) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge semver <version> [bump|compare|satisfies] [arg]');
    if (!action) return parseSemver(version);
    if (action === 'bump') return bumpSemver(version, target ?? 'patch');
    if (action === 'compare') return compareSemver(version, target);
    if (action === 'satisfies') return satisfiesSemver(version, target);
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown semver subcommand: ${action}`);
  }
  if (cmd === 'chmod') {
    const mode = positionals[0];
    if (!mode) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge chmod <755|rwxr-xr-x>');
    return parseChmod(mode);
  }
  return undefined;
}
