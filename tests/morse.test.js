import test from 'node:test';
import assert from 'node:assert/strict';
import { textToMorse, morseToText } from '../src/tools/morse.js';

test('Morse code encoder and decoder round-trip messages', () => {
  assert.equal(textToMorse('SOS'), '... --- ...');
  assert.equal(textToMorse('HELLO WORLD'), '.... . .-.. .-.. --- / .-- --- .-. .-.. -..');
  assert.equal(morseToText('.... . .-.. .-.. --- / .-- --- .-. .-.. -..'), 'HELLO WORLD');
  assert.equal(morseToText(textToMorse('DEV 2026')), 'DEV 2026');
});
