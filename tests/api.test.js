import test from 'node:test';
import assert from 'node:assert/strict';
import * as kit from '../src/index.js';
import { fuzzySearchTools } from '../src/registrySearch.js';

test('public barrel exports core tools and catalog metadata', () => {
  assert.equal(typeof kit.slugify, 'function');
  assert.equal(typeof kit.formatJson, 'function');
  assert.equal(typeof kit.sha256Hex, 'function');
  assert.equal(typeof kit.checkContrast, 'function');
  assert.equal(typeof kit.describeCron, 'function');
  assert.equal(typeof kit.parseSemver, 'function');
  assert.equal(typeof kit.encodeBase32, 'function');
  assert.equal(typeof kit.parseCidr, 'function');
  assert.equal(typeof kit.textToMorse, 'function');
  assert.equal(typeof kit.intToRoman, 'function');
  assert.equal(typeof kit.convertLength, 'function');
  assert.equal(typeof kit.parseEnv, 'function');
  assert.equal(typeof kit.parseIni, 'function');
  assert.equal(typeof kit.wordWrap, 'function');
  assert.equal(typeof kit.listCronPresets, 'function');
  assert.equal(typeof kit.simulateColorBlindness, 'function');
  assert.equal(typeof kit.summarizeNumbers, 'function');
  assert.equal(typeof kit.normalizePosixPath, 'function');
  assert.ok(kit.TOOL_CATALOG.length >= 20);
  assert.ok(kit.TOOL_CATEGORIES.length === 6);
  assert.equal(kit.getToolById('jwt')?.name, 'JWT Decoder');
});

test('registry search and fuzzy search rank matching tools', () => {
  assert.ok(kit.searchTools('contrast', 'Color & CSS').some((t) => t.id === 'wcag-contrast'));
  assert.equal(fuzzySearchTools('jsn')[0].category, 'Data');
  assert.equal(fuzzySearchTools('wcag')[0].id, 'wcag-contrast');
  assert.equal(kit.searchTools('nonexistent-xyz-tool').length, 0);
});
