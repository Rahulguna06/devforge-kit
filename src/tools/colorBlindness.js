import { ToolboxError } from '../core/errors.js';
import { parseColor, rgbToHex } from './colorParse.js';

const MATRICES = {
  protanopia: [
    [0.567, 0.433, 0],
    [0.558, 0.442, 0],
    [0, 0.242, 0.758],
  ],
  deuteranopia: [
    [0.625, 0.375, 0],
    [0.7, 0.3, 0],
    [0, 0.3, 0.7],
  ],
  tritanopia: [
    [0.95, 0.05, 0],
    [0, 0.433, 0.567],
    [0, 0.475, 0.525],
  ],
  achromatopsia: [
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114],
  ],
};

/**
 * Simulates how a color appears under common forms of color vision deficiency.
 * @param {string} color
 * @param {'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia'} mode
 */
export function simulateColorBlindness(color, mode) {
  const matrix = MATRICES[mode];
  if (!matrix) {
    throw new ToolboxError('INVALID_MODE', `Unsupported CVD mode: "${mode}"`);
  }
  const { r, g, b } = parseColor(color);
  const apply = (row) => Math.max(0, Math.min(255, Math.round(row[0] * r + row[1] * g + row[2] * b)));
  const sim = { r: apply(matrix[0]), g: apply(matrix[1]), b: apply(matrix[2]) };
  return { mode, input: rgbToHex({ r, g, b }), rgb: sim, hex: rgbToHex(sim) };
}
