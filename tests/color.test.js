import test from 'node:test';
import assert from 'node:assert/strict';
import { parseColor, rgbToHex } from '../src/tools/colorParse.js';
import { rgbToHsl, hslToRgb, convertColor } from '../src/tools/colorSpace.js';
import { checkContrast } from '../src/tools/wcag.js';
import { generateColorScale, pickAccessibleTextColor } from '../src/tools/colorRamp.js';
import { generatePalettes } from '../src/tools/palette.js';
import { pxToRem, buildCssClamp, buildBoxShadow } from '../src/tools/cssHelpers.js';

test('color parser and color space conversion round-trip cleanly', () => {
  assert.deepEqual(parseColor('#09f'), { r: 0, g: 153, b: 255 });
  assert.equal(rgbToHex(parseColor('rgb(15, 23, 42)')), '#0f172a');
  const hsl = rgbToHsl({ r: 255, g: 0, b: 0 });
  assert.deepEqual(hsl, { h: 0, s: 100, l: 50 });
  assert.deepEqual(hslToRgb(hsl), { r: 255, g: 0, b: 0 });
  assert.equal(convertColor('#2563eb').cssRgb, 'rgb(37, 99, 235)');
});

test('WCAG contrast ratio and accessible text selection match standards', () => {
  const bw = checkContrast('#000000', '#ffffff');
  assert.equal(bw.ratio, 21);
  assert.equal(bw.grade, 'AAA');
  const poor = checkContrast('#999999', '#aaaaaa');
  assert.equal(poor.aaNormal, false);
  assert.equal(pickAccessibleTextColor('#0f172a'), '#f8fafc');
  assert.equal(pickAccessibleTextColor('#f8fafc'), '#0f172a');
});

test('scale and palette generators emit valid hex swatches', () => {
  const scale = generateColorScale('#3b82f6');
  assert.equal(scale.length, 9);
  assert.ok(scale.every((s) => /^#[0-9a-f]{6}$/.test(s.hex)));
  const palettes = generatePalettes('#3b82f6');
  assert.equal(palettes.complementary.length, 2);
  assert.equal(palettes.triadic.length, 3);
  assert.equal(palettes.tetradic.length, 4);
});

test('CSS helpers compute rem, clamp(), and box-shadow declarations', () => {
  assert.equal(pxToRem(24).rem, '1.5rem');
  assert.match(buildCssClamp({ minPx: 16, maxPx: 32 }), /^clamp\(1\.000rem, .*vw, 2\.000rem\)$/);
  assert.equal(buildBoxShadow({ x: 0, y: 4, blur: 12, spread: 0, color: '#000', inset: true }), 'inset 0px 4px 12px 0px #000');
});
