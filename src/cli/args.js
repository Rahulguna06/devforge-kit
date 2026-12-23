/**
 * Parses CLI argv into positional arguments and --flag / -f options.
 * Supports `--key=value`, `--key value`, boolean `--flag`, and `--` terminator.
 * @param {string[]} argv
 */
export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  let afterDoubleDash = false;

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (afterDoubleDash) {
      positionals.push(token);
      continue;
    }
    if (token === '--') {
      afterDoubleDash = true;
      continue;
    }
    if (token.startsWith('--')) {
      const body = token.slice(2);
      const eqIdx = body.indexOf('=');
      if (eqIdx !== -1) {
        flags[body.slice(0, eqIdx)] = body.slice(eqIdx + 1);
      } else {
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith('-')) {
          flags[body] = next;
          i++;
        } else {
          flags[body] = true;
        }
      }
      continue;
    }
    if (token.startsWith('-') && token.length > 1) {
      const short = token.slice(1);
      for (const ch of short) {
        flags[ch] = true;
      }
      continue;
    }
    positionals.push(token);
  }

  return { positionals, flags };
}

/**
 * Reads all data piped via stdin when stdin is not a TTY.
 * @returns {Promise<string>}
 */
export async function readStdinIfPiped() {
  if (process.stdin.isTTY) return '';
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}
