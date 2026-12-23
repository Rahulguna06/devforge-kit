/**
 * Returns ANSI color helpers that automatically disable styling when NO_COLOR is set or stdout is not a TTY.
 * @param {{ stream?: NodeJS.WriteStream }} [options]
 */
export function createFormatter(options = {}) {
  const stream = options.stream ?? process.stdout;
  const enabled = Boolean(stream?.isTTY) && !process.env.NO_COLOR && process.env.TERM !== 'dumb';

  const wrap = (code) => (text) => (enabled ? `\x1b[${code}m${text}\x1b[0m` : String(text));
  return {
    enabled,
    bold: wrap('1'),
    dim: wrap('2'),
    cyan: wrap('36'),
    green: wrap('32'),
    yellow: wrap('33'),
    red: wrap('31'),
    magenta: wrap('35'),
  };
}

/**
 * Formats structured values nicely for terminal output.
 * @param {unknown} value
 * @returns {string}
 */
export function formatOutputValue(value) {
  if (typeof value === 'string') return value;
  return JSON.stringify(value, null, 2);
}
