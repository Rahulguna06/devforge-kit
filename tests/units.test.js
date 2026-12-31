import test from 'node:test';
import assert from 'node:assert/strict';
import { convertLength, convertMass, convertTemperature } from '../src/tools/units.js';

test('unit converters handle length, mass, and temperature accurately', () => {
  assert.equal(convertLength(1, 'km', 'm'), 1000);
  assert.equal(convertLength(1, 'in', 'cm'), 2.54);
  assert.equal(convertMass(1, 'kg', 'g'), 1000);
  assert.equal(convertTemperature(0, 'C', 'F'), 32);
  assert.equal(convertTemperature(100, 'C', 'K'), 373.15);
  assert.equal(convertTemperature(32, 'F', 'C'), 0);
});
