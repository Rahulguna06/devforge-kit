import { assertString } from '../core/validate.js';

const CHAR_TO_MORSE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '-': '-....-', '/': '-..-.',
};

const MORSE_TO_CHAR = Object.fromEntries(Object.entries(CHAR_TO_MORSE).map(([k, v]) => [v, k]));

/** @param {string} text */
export function textToMorse(text) {
  return assertString(text, 'text')
    .toUpperCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => Array.from(word).map((ch) => CHAR_TO_MORSE[ch] ?? '').filter(Boolean).join(' '))
    .filter(Boolean)
    .join(' / ');
}

/** @param {string} morse */
export function morseToText(morse) {
  return assertString(morse, 'morse')
    .trim()
    .split(/\s*\/\s*/)
    .filter(Boolean)
    .map((word) => word.trim().split(/\s+/).map((code) => MORSE_TO_CHAR[code] ?? '').join(''))
    .join(' ');
}
