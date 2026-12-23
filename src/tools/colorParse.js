import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/**
 * Parses a HEX (#rgb, #rrggbb) or rgb(r, g, b) color string into RGB channels.
 * @param {string} input
 * @returns {{ r: number, g: number, b: number }}
 */
export function parseColor(input) {
  const raw = assertString(input, 'color').trim();
  const hexMatch = raw.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex.split('').map((ch) => ch + ch).join('');
    }
    return {
      r: Number.parseInt(hex.slice(0, 2), 16),
      g: Number.parseInt(hex.slice(2, 4), 16),
      b: Number.parseInt(hex.slice(4, 6), 16),
    };
  }

  const rgbMatch = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*[\d.]+)?\s*\)$/i);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    if (r > 255 || g > 255 || b > 255) {
      throw new ToolboxError('INVALID_COLOR', 'RGB channels must be between 0 and 255');
    }
    return { r, g, b };
  }

  throw new ToolboxError('INVALID_COLOR', `Unsupported color format: "${raw}"`);
}

/** @param {{ r: number, g: number, b: number }} rgb */
export function rgbToHex({ r, g, b }) {
  return `#${[r, g, b].map((c) => clampByte(c).toString(16).padStart(2, '0')).join('')}`;
}

/** @param {{ r: number, g: number, b: number }} rgb */
export function formatRgb({ r, g, b }) {
  return `rgb(${clampByte(r)}, ${clampByte(g)}, ${clampByte(b)})`;
}

/** @param {{ h: number, s: number, l: number }} hsl */
export function formatHsl({ h, s, l }) {
  return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}
