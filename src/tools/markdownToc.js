import { assertString } from '../core/validate.js';
import { slugify } from './slug.js';

/**
 * Extracts ATX headings from Markdown, ignoring fenced code blocks.
 * @param {string} markdown
 * @returns {Array<{ level: number, text: string, slug: string, line: number }>}
 */
export function extractHeadings(markdown) {
  const lines = assertString(markdown, 'markdown').split(/\r\n|\r|\n/);
  const headings = [];
  const slugCounts = new Map();
  let inFence = false;
  let fenceChar = '';

  lines.forEach((rawLine, index) => {
    const fenceMatch = rawLine.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = '';
      }
      return;
    }
    if (inFence) return;

    const match = rawLine.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) return;
    const level = match[1].length;
    const text = match[2].trim();
    const base = slugify(text) || 'section';
    const seen = slugCounts.get(base) ?? 0;
    slugCounts.set(base, seen + 1);
    const slug = seen === 0 ? base : `${base}-${seen}`;
    headings.push({ level, text, slug, line: index + 1 });
  });

  return headings;
}

/**
 * Generates a Markdown bullet table of contents from document headings.
 * @param {string} markdown
 * @param {{ minLevel?: number, maxLevel?: number }} [options]
 * @returns {string}
 */
export function buildMarkdownToc(markdown, options = {}) {
  const minLevel = options.minLevel ?? 1;
  const maxLevel = options.maxLevel ?? 6;
  const headings = extractHeadings(markdown).filter(
    (h) => h.level >= minLevel && h.level <= maxLevel,
  );
  if (headings.length === 0) return '';
  const baseLevel = Math.min(...headings.map((h) => h.level));
  return headings
    .map((h) => `${'  '.repeat(h.level - baseLevel)}- [${h.text}](#${h.slug})`)
    .join('\n');
}
