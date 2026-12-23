import { assertString } from '../core/validate.js';

/**
 * Computes an LCS-based line diff between two strings.
 * @param {string} leftText
 * @param {string} rightText
 * @returns {{
 *   ops: Array<{ type: 'equal' | 'add' | 'remove', line: string, leftLine: number | null, rightLine: number | null }>,
 *   unified: string,
 *   stats: { added: number, removed: number, unchanged: number },
 * }}
 */
export function diffLines(leftText, rightText) {
  const a = assertString(leftText, 'leftText').replace(/\r\n|\r/g, '\n');
  const b = assertString(rightText, 'rightText').replace(/\r\n|\r/g, '\n');
  const left = a.length === 0 ? [] : a.split('\n');
  const right = b.length === 0 ? [] : b.split('\n');

  const n = left.length;
  const m = right.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (left[i] === right[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const ops = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < n && j < m) {
    if (left[i] === right[j]) {
      ops.push({ type: 'equal', line: left[i], leftLine: i + 1, rightLine: j + 1 });
      unchanged++;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: 'remove', line: left[i], leftLine: i + 1, rightLine: null });
      removed++;
      i++;
    } else {
      ops.push({ type: 'add', line: right[j], leftLine: null, rightLine: j + 1 });
      added++;
      j++;
    }
  }

  while (i < n) {
    ops.push({ type: 'remove', line: left[i], leftLine: i + 1, rightLine: null });
    removed++;
    i++;
  }
  while (j < m) {
    ops.push({ type: 'add', line: right[j], leftLine: null, rightLine: j + 1 });
    added++;
    j++;
  }

  const header = `--- left\n+++ right\n@@ -1,${n} +1,${m} @@`;
  const body = ops.map((op) => {
    const marker = op.type === 'add' ? '+' : op.type === 'remove' ? '-' : ' ';
    return `${marker}${op.line}`;
  });

  return {
    ops,
    unified: [header, ...body].join('\n'),
    stats: { added, removed, unchanged },
  };
}
