import { TOOL_CATALOG, getToolById } from '/src/registry.js';

/**
 * Resolves the active tool ID from a URL hash string, falling back cleanly.
 * @param {string} hash
 * @param {string} [fallbackId]
 */
export function resolveToolFromHash(hash, fallbackId = TOOL_CATALOG[0].id) {
  const candidate = String(hash ?? '').replace(/^#\/?/, '').trim();
  if (candidate && getToolById(candidate)) return candidate;
  return getToolById(fallbackId) ? fallbackId : TOOL_CATALOG[0].id;
}

/**
 * Builds a shareable URL fragment pointing directly to a specific tool.
 * @param {string} toolId
 */
export function buildToolHash(toolId) {
  return `#${encodeURIComponent(toolId)}`;
}
