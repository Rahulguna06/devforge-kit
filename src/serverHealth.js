import { TOOL_CATALOG } from './registry.js';

/**
 * Returns lightweight runtime metadata for diagnostics and local tooling checks.
 */
export function getServerStatus() {
  return {
    name: 'devforge-kit',
    version: '1.0.0',
    toolCount: TOOL_CATALOG.length,
    nodeVersion: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  };
}
