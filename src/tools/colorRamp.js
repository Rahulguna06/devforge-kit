import { parseColor, rgbToHex } from './colorParse.js';
import { rgbToHsl, hslToRgb } from './colorSpace.js';
import { checkContrast } from './wcag.js';

/**
 * Generates a 9-step lightness ramp (100..900) centered on the seed color.
 * @param {string} seedColor
 * @returns {Array<{ step: number, hex: string, textColor: string }>}
 */
export function generateColorScale(seedColor) {
  const baseHsl = rgbToHsl(parseColor(seedColor));
  const stops = [
    { step: 100, l: 94 },
    { step: 200, l: 84 },
    { step: 300, l: 72 },
    { step: 400, l: 60 },
    { step: 500, l: baseHsl.l },
    { step: 600, l: Math.max(12, Math.round(baseHsl.l * 0.78)) },
    { step: 700, l: Math.max(10, Math.round(baseHsl.l * 0.6)) },
    { step: 800, l: Math.max(8, Math.round(baseHsl.l * 0.42)) },
    { step: 900, l: Math.max(6, Math.round(baseHsl.l * 0.28)) },
  ];
  return stops.map(({ step, l }) => {
    const hex = rgbToHex(hslToRgb({ h: baseHsl.h, s: baseHsl.s, l }));
    return {
      step,
      hex,
      textColor: pickAccessibleTextColor(hex),
    };
  });
}

/**
 * Picks whichever candidate foreground (#0f172a or #f8fafc) has stronger WCAG contrast.
 * @param {string} background
 * @returns {string}
 */
export function pickAccessibleTextColor(background) {
  const dark = '#0f172a';
  const light = '#f8fafc';
  return checkContrast(dark, background).ratio >= checkContrast(light, background).ratio
    ? dark
    : light;
}
