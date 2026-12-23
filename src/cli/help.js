import { TOOL_CATALOG, searchTools } from '../registry.js';
import { createFormatter } from './output.js';

export function renderHelp() {
  const fmt = createFormatter();
  return [
    `${fmt.bold('devforge')} — Zero-dependency developer toolbox`,
    '',
    fmt.bold('Usage:'),
    '  devforge <command> [subcommand] [input] [--flags]',
    '',
    fmt.bold('Commands:'),
    '  list                     List all built-in tools',
    '  search <query>           Search toolbox catalog',
    '  case <text>              Convert text to camel/pascal/snake/kebab/constant',
    '  slug <text>              Generate URL-safe slug',
    '  text stats [text]        Count words, bytes, sentences, reading time',
    '  diff <fileA> <fileB>     Unified line diff between two files',
    '  json <format|minify|inspect|canonical> [input]',
    '  json diff <fileA> <fileB>',
    '  csv <to-json|from-json> [input]',
    '  query <parse|stringify> <input>',
    '  base64 <encode|decode> [input]',
    '  jwt <token>              Decode JWT claims and expiry metadata',
    '  hash [input]             Compute SHA-256 and FNV-1a checksums',
    '  uuid [--count=N]         Generate UUID v4 values',
    '  password [--length=N]    Generate strong random password',
    '  passphrase [--words=N]   Generate memorable passphrase',
    '  color <hex|rgb>          Convert color across HEX/RGB/HSL/HSV',
    '  contrast <fg> <bg>       Check WCAG AA/AAA contrast ratio',
    '  palette <hex|rgb>        Generate harmonious color palettes',
    '  time [unix|iso]          Convert timestamp or show current time',
    '  cron "<expr>" [--next=N] Describe cron expression and preview next runs',
    '  base <val> [--from=10]   Convert number across binary/octal/dec/hex/base36',
    '  semver <v> [compare|bump|satisfies] [other]',
    '  chmod <mode>             Convert octal/symbolic Unix permissions',
    '  serve [--port=4173]      Start interactive local web toolbox',
    '  help                     Show this help message',
    '',
    fmt.dim('Tip: Pass "-" or pipe input via stdin for text/json/csv/base64/hash commands.'),
  ].join('\n');
}

export function runCatalogCommand(cmd, args) {
  const fmt = createFormatter();
  const list = cmd === 'search' ? searchTools(args.join(' ')) : TOOL_CATALOG;
  if (list.length === 0) return 'No matching tools found.';
  return list
    .map((t) => `${fmt.cyan(t.id.padEnd(18))} ${fmt.dim(`[${t.category}]`)} ${t.description}`)
    .join('\n');
}
