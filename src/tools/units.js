import { ToolboxError } from '../core/errors.js';
import { assertNumber } from '../core/validate.js';

const LENGTH_TO_METERS = {
  mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344,
};

const MASS_TO_KG = {
  mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237,
};

/** @param {number} value @param {string} from @param {string} to */
export function convertLength(value, from, to) {
  const v = assertNumber(value, 'value');
  if (!(from in LENGTH_TO_METERS) || !(to in LENGTH_TO_METERS)) {
    throw new ToolboxError('INVALID_UNIT', `Unsupported length unit: ${from} -> ${to}`);
  }
  return Number(((v * LENGTH_TO_METERS[from]) / LENGTH_TO_METERS[to]).toFixed(6));
}

/** @param {number} value @param {string} from @param {string} to */
export function convertMass(value, from, to) {
  const v = assertNumber(value, 'value');
  if (!(from in MASS_TO_KG) || !(to in MASS_TO_KG)) {
    throw new ToolboxError('INVALID_UNIT', `Unsupported mass unit: ${from} -> ${to}`);
  }
  return Number(((v * MASS_TO_KG[from]) / MASS_TO_KG[to]).toFixed(6));
}

/** @param {number} value @param {'C'|'F'|'K'} from @param {'C'|'F'|'K'} to */
export function convertTemperature(value, from, to) {
  const v = assertNumber(value, 'value');
  const f = from.toUpperCase();
  const t = to.toUpperCase();
  let celsius;
  if (f === 'C') celsius = v;
  else if (f === 'F') celsius = ((v - 32) * 5) / 9;
  else if (f === 'K') celsius = v - 273.15;
  else throw new ToolboxError('INVALID_UNIT', `Unsupported temperature unit: ${from}`);

  if (t === 'C') return Number(celsius.toFixed(4));
  if (t === 'F') return Number(((celsius * 9) / 5 + 32).toFixed(4));
  if (t === 'K') return Number((celsius + 273.15).toFixed(4));
  throw new ToolboxError('INVALID_UNIT', `Unsupported temperature unit: ${to}`);
}
