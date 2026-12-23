export const TOOL_CATEGORIES = [
  'Data',
  'Text',
  'Encoding & Security',
  'Color & CSS',
  'Time & Numbers',
  'Dev Reference',
];

export const TOOL_CATALOG = [
  { id: 'json-format', name: 'JSON Formatter', category: 'Data', description: 'Validate, pretty-print, minify, and sort JSON keys with line/column errors.', keywords: ['json', 'format', 'pretty', 'minify', 'sort'], cli: 'devforge json format' },
  { id: 'json-diff', name: 'JSON Diff', category: 'Data', description: 'Compare two JSON payloads structurally and inspect added/removed/changed paths.', keywords: ['json', 'diff', 'compare'], cli: 'devforge json diff' },
  { id: 'csv-json', name: 'CSV ↔ JSON', category: 'Data', description: 'Convert RFC-4180 CSV tables to JSON objects and back.', keywords: ['csv', 'json', 'table', 'convert'], cli: 'devforge csv to-json' },
  { id: 'query-string', name: 'URL & Query Parser', category: 'Data', description: 'Parse URL components and repeated query string parameters.', keywords: ['url', 'query', 'params'], cli: 'devforge query parse' },
  { id: 'case-convert', name: 'Case Converter', category: 'Text', description: 'Convert identifiers between camel, Pascal, snake, kebab, CONSTANT, and Title Case.', keywords: ['case', 'camel', 'snake', 'kebab', 'pascal'], cli: 'devforge case' },
  { id: 'slug', name: 'Slug Generator', category: 'Text', description: 'Create clean URL slugs with diacritic transliteration.', keywords: ['slug', 'url', 'seo'], cli: 'devforge slug' },
  { id: 'text-stats', name: 'Text Stats & Lines', category: 'Text', description: 'Count words, bytes, sentences, reading time, and deduplicate/sort lines.', keywords: ['words', 'stats', 'lines', 'dedupe', 'sort'], cli: 'devforge text stats' },
  { id: 'text-diff', name: 'Text Line Diff', category: 'Text', description: 'Generate unified LCS diffs between two text blocks.', keywords: ['diff', 'patch', 'compare', 'lines'], cli: 'devforge diff' },
  { id: 'base64', name: 'Base64 & URL Codec', category: 'Encoding & Security', description: 'Encode/decode UTF-8 Base64, Base64URL, URL components, and HTML entities.', keywords: ['base64', 'url', 'html', 'encode', 'decode'], cli: 'devforge base64 encode' },
  { id: 'jwt', name: 'JWT Decoder', category: 'Encoding & Security', description: 'Inspect JWT headers, claims, issued-at, and expiration status.', keywords: ['jwt', 'token', 'auth', 'decode'], cli: 'devforge jwt' },
  { id: 'hash', name: 'SHA-256 & FNV-1a Hash', category: 'Encoding & Security', description: 'Pure JavaScript SHA-256 and FNV-1a checksums.', keywords: ['sha256', 'hash', 'checksum', 'fnv1a'], cli: 'devforge hash' },
  { id: 'uuid-password', name: 'UUID & Password Gen', category: 'Encoding & Security', description: 'Generate CSPRNG UUID v4 batches, passwords, and passphrases.', keywords: ['uuid', 'password', 'passphrase', 'token'], cli: 'devforge uuid' },
  { id: 'color-convert', name: 'Color Converter', category: 'Color & CSS', description: 'Convert HEX/RGB colors across HSL, HSV, scale ramps, and palettes.', keywords: ['color', 'hex', 'rgb', 'hsl', 'palette'], cli: 'devforge color convert' },
  { id: 'wcag-contrast', name: 'WCAG Contrast Checker', category: 'Color & CSS', description: 'Verify AA/AAA contrast ratios and compute accessible text colors.', keywords: ['wcag', 'contrast', 'accessibility', 'a11y'], cli: 'devforge contrast' },
  { id: 'timestamp', name: 'Timestamp Converter', category: 'Time & Numbers', description: 'Convert Unix seconds/milliseconds and ISO-8601 dates with relative labels.', keywords: ['time', 'timestamp', 'unix', 'iso', 'date'], cli: 'devforge time' },
  { id: 'cron', name: 'Cron Explainer', category: 'Time & Numbers', description: 'Parse, describe, and preview the next scheduled UTC runs of 5-field cron jobs.', keywords: ['cron', 'schedule', 'utc', 'timer'], cli: 'devforge cron' },
  { id: 'regex', name: 'Regex Tester', category: 'Dev Reference', description: 'Match regular expressions with capture groups, named groups, and presets.', keywords: ['regex', 'regexp', 'match', 'pattern'], cli: 'devforge list' },
  { id: 'semver', name: 'SemVer Checker', category: 'Dev Reference', description: 'Validate, compare, bump, and evaluate ^/~ SemVer ranges.', keywords: ['semver', 'version', 'range', 'bump'], cli: 'devforge semver' },
  { id: 'http-status', name: 'HTTP Status Lookup', category: 'Dev Reference', description: 'Search HTTP status codes, categories, and short explanations.', keywords: ['http', 'status', 'code', 'api'], cli: 'devforge list' },
  { id: 'chmod', name: 'Chmod Calculator', category: 'Dev Reference', description: 'Convert Unix octal and symbolic file permissions interactively.', keywords: ['chmod', 'unix', 'permissions', 'octal'], cli: 'devforge chmod' },
  { id: 'markdown-preview', name: 'Markdown Preview', category: 'Dev Reference', description: 'Render Markdown safely to HTML and extract headings/TOC.', keywords: ['markdown', 'html', 'toc', 'preview'], cli: 'devforge list' },
];

/**
 * Finds a tool descriptor by its exact ID.
 * @param {string} id
 */
export function getToolById(id) {
  return TOOL_CATALOG.find((tool) => tool.id === id) ?? null;
}

/**
 * Searches tools by text query and optional category filter.
 * @param {string} [query='']
 * @param {string} [category='All']
 */
export function searchTools(query = '', category = 'All') {
  const q = String(query ?? '').trim().toLowerCase();
  return TOOL_CATALOG.filter((tool) => {
    if (category && category !== 'All' && tool.category !== category) return false;
    if (!q) return true;
    const haystack = [tool.id, tool.name, tool.category, tool.description, ...tool.keywords]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}
