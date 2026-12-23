import { assertString } from '../core/validate.js';
import { utf8ByteLength } from '../core/bytes.js';

/**
 * Computes structural statistics and reading-time estimate for text.
 * @param {string} input
 * @param {{ wordsPerMinute?: number }} [options]
 */
export function getTextStats(input, options = {}) {
  const text = assertString(input, 'input');
  const wpm = options.wordsPerMinute ?? 200;
  const trimmed = text.trim();

  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const lines = text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length;
  const paragraphs = trimmed
    ? trimmed.split(/(?:\r\n|\r|\n){2,}/).filter((p) => p.trim().length > 0).length
    : 0;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?:\s+|$)/).map((s) => s.trim()).filter(Boolean).length
    : 0;
  const readingMinutes = words.length === 0 ? 0 : Math.max(1, Math.ceil(words.length / wpm));
  const averageWordLength = words.length === 0
    ? 0
    : Number(
        (
          words.reduce((sum, w) => sum + w.replace(/[^\p{L}\p{N}]/gu, '').length, 0) /
          words.length
        ).toFixed(2),
      );

  return {
    characters: Array.from(text).length,
    charactersNoSpaces: Array.from(text.replace(/\s+/g, '')).length,
    bytes: utf8ByteLength(text),
    words: words.length,
    uniqueWords: new Set(
      words
        .map((w) => w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
        .filter(Boolean),
    ).size,
    lines,
    paragraphs,
    sentences,
    averageWordLength,
    readingMinutes,
  };
}
