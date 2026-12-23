import { TOOL_CATALOG } from './registry.js';

function subsequenceScore(query, target) {
  let qi = 0;
  let score = 0;
  let streak = 0;
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti] === query[qi]) {
      qi++;
      streak++;
      score += 2 + streak;
    } else {
      streak = 0;
    }
  }
  return qi === query.length ? score : 0;
}

/**
 * Fuzzy-ranks tools against a query string using prefix, substring, and subsequence matching.
 * @param {string} query
 * @param {{ category?: string }} [options]
 */
export function fuzzySearchTools(query, options = {}) {
  const q = String(query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const pool = category === 'All'
    ? TOOL_CATALOG
    : TOOL_CATALOG.filter((t) => t.category === category);
  if (!q) return pool;

  return pool
    .map((tool) => {
      const name = tool.name.toLowerCase();
      const keywords = tool.keywords.join(' ').toLowerCase();
      let score = 0;
      if (name === q || tool.id === q) score += 100;
      else if (name.startsWith(q)) score += 60;
      else if (name.includes(q)) score += 40;
      if (keywords.includes(q)) score += 25;
      score += subsequenceScore(q, `${name} ${keywords}`);
      return { tool, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .map((item) => item.tool);
}
