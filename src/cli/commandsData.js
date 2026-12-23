import fs from 'node:fs';
import { ToolboxError } from '../core/errors.js';
import { formatJson, minifyJson, parseJsonSafe } from '../tools/jsonFormat.js';
import { canonicalizeJson, inspectJson } from '../tools/jsonCanonical.js';
import { diffJson } from '../tools/jsonDiff.js';
import { csvToJson, jsonToCsv } from '../tools/csvJson.js';
import { parseQueryString, stringifyQueryString } from '../tools/queryString.js';

function resolveInput(arg, stdin) {
  if (arg === '-' || arg === undefined) return stdin;
  return arg;
}

export function handleDataCommand(cmd, positionals, flags, stdin) {
  if (cmd === 'json') {
    const sub = positionals[0] ?? 'format';
    if (sub === 'diff') {
      const [fileA, fileB] = positionals.slice(1);
      if (!fileA || !fileB) throw new ToolboxError('MISSING_INPUT', 'Usage: devforge json diff <fileA> <fileB>');
      return diffJson(fs.readFileSync(fileA, 'utf8'), fs.readFileSync(fileB, 'utf8'));
    }
    const raw = resolveInput(positionals[1], stdin);
    if (!raw.trim()) throw new ToolboxError('MISSING_INPUT', 'Provide JSON input or pipe via stdin');
    if (sub === 'format') return formatJson(raw, { indent: Number(flags.indent ?? 2), sortKeys: Boolean(flags.sort) });
    if (sub === 'minify') return minifyJson(raw);
    if (sub === 'canonical') return canonicalizeJson(raw);
    if (sub === 'inspect') return inspectJson(raw);
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown json subcommand: ${sub}`);
  }
  if (cmd === 'csv') {
    const sub = positionals[0] ?? 'to-json';
    const raw = resolveInput(positionals[1], stdin);
    if (sub === 'to-json') return csvToJson(raw);
    if (sub === 'from-json') return jsonToCsv(parseJsonSafe(raw));
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown csv subcommand: ${sub}`);
  }
  if (cmd === 'query') {
    const sub = positionals[0] ?? 'parse';
    const raw = resolveInput(positionals[1], stdin);
    if (sub === 'parse') return parseQueryString(raw);
    if (sub === 'stringify') return stringifyQueryString(parseJsonSafe(raw));
    throw new ToolboxError('UNKNOWN_SUBCOMMAND', `Unknown query subcommand: ${sub}`);
  }
  return undefined;
}
