import { parseColor, rgbToHex } from './colorParse.js';
import { rgbToHsl, hslToRgb } from './colorSpace.js';

function shiftHue(hsl, delta) {
  return rgbToHex(hslToRgb({ h: (hsl.h + delta + 360) % 360, s: hsl.s, l: hsl.l }));
}

/**
 * Generates harmonious color palettes from a base color string.
 * @param {string} baseColor
 */
export function generatePalettes(baseColor) {
  const hsl = rgbToHsl(parseColor(baseColor));
  return {
    complementary: [shiftHue(hsl, 0), shiftHue(hsl, 180)],
    analogous: [shiftHue(hsl, -30), shiftHue(hsl, 0), shiftHue(hsl, 30)],
    triadic: [shiftHue(hsl, 0), shiftHue(hsl, 120), shiftHue(hsl, 240)],
    splitComplementary: [shiftHue(hsl, 0), shiftHue(hsl, 150), shiftHue(hsl, 210)],
    tetradic: [shiftHue(hsl, 0), shiftHue(hsl, 90), shiftHue(hsl, 180), shiftHue(hsl, 270)],
  };
}
