import { assertNumber } from '../core/validate.js';

/**
 * Converts pixel values to rem and em strings relative to baseFontPx.
 * @param {number} px
 * @param {number} [baseFontPx=16]
 */
export function pxToRem(px, baseFontPx = 16) {
  const value = assertNumber(px, 'px');
  const base = assertNumber(baseFontPx, 'baseFontPx', { min: 1 });
  const converted = Number((value / base).toFixed(4));
  return { px: value, rem: `${converted}rem`, em: `${converted}em` };
}

/**
 * Generates a fluid CSS clamp() expression interpolating linearly between two viewports.
 * @param {{ minPx: number, maxPx: number, minViewportPx?: number, maxViewportPx?: number, baseFontPx?: number }} opts
 */
export function buildCssClamp(opts) {
  const minPx = assertNumber(opts.minPx, 'minPx');
  const maxPx = assertNumber(opts.maxPx, 'maxPx');
  const minVp = assertNumber(opts.minViewportPx ?? 360, 'minViewportPx', { min: 1 });
  const maxVp = assertNumber(opts.maxViewportPx ?? 1280, 'maxViewportPx', { min: minVp + 1 });
  const base = assertNumber(opts.baseFontPx ?? 16, 'baseFontPx', { min: 1 });

  const slope = (maxPx - minPx) / (maxVp - minVp);
  const intercept = minPx - slope * minVp;
  const minRem = (minPx / base).toFixed(3);
  const maxRem = (maxPx / base).toFixed(3);
  const interceptRem = (intercept / base).toFixed(3);
  const slopeVw = (slope * 100).toFixed(3);
  return `clamp(${minRem}rem, ${interceptRem}rem + ${slopeVw}vw, ${maxRem}rem)`;
}

/**
 * Formats a layered CSS box-shadow declaration string.
 * @param {{ x?: number, y?: number, blur?: number, spread?: number, color?: string, inset?: boolean }} opts
 */
export function buildBoxShadow(opts = {}) {
  const x = opts.x ?? 0;
  const y = opts.y ?? 8;
  const blur = opts.blur ?? 24;
  const spread = opts.spread ?? -4;
  const color = opts.color ?? 'rgba(15, 23, 42, 0.25)';
  const prefix = opts.inset ? 'inset ' : '';
  return `${prefix}${x}px ${y}px ${blur}px ${spread}px ${color}`;
}
