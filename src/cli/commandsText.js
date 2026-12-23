import fs from 'node:fs';
import { convertAllCases } from '../tools/textCase.js';
import { slugify } from '../tools/slug.js';
import { getTextStats } from '../tools/textStats.js';
import { diffLines } from '../tools/textDiff.js';
import { ToolboxError } from '../core/errors.js';

export function handleTextCommand(cmd, positionals, flags, stdin) {
  if (cmd === 'case') {
    const text = positionals.join(' ') || stdin.trim();
    if (!text) throw new ToolboxError('MISSING_INPUT', 'Provide text for case conversion');
    return convertAllCases(text);
  }
  if (cmd === 'slug') {
    const text = positionals.join(' ') || stdin.trim();
    if (!text) throw new ToolboxError('MISSING_INPUT', 'Provide text to slugify');
    const sep = typeof flags.separator === 'string' ? flags.separator : '-';
    return slugify(text, { separator: sep });
  }
  if (cmd === 'text') {
    const sub = positionals[0] ?? 'stats';
    const text = positionals.slice(1).join(' ') || stdin;
    if (sub === 'stats') return getTextStats(text);
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown text subcommand: ${sub}`);
  }
  if (cmd === 'diff') {
    const [fileA, fileB] = positionals;
    if (!fileA || !fileB) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge diff <fileA> <fileB>');
    const left = fs.readFileSync(fileA, 'utf8');
    const right = fs.readFileSync(fileB, 'utf8');
    return diffLines(left, right).unified;
  }
  return undefined;
}
