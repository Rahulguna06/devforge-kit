import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeBase64, encodeBase64Url, decodeBase64 } from '../src/tools/base64.js';
import { encodeUrlComponentStrict, decodeUrlComponentStrict } from '../src/tools/urlCodec.js';
import { escapeHtml, unescapeHtml } from '../src/tools/htmlEntities.js';
import { textToHex, hexToText, textToBinary, binaryToText } from '../src/tools/byteCodec.js';
import { decodeJwt } from '../src/tools/jwt.js';
import { sha256Hex, fnv1a32Hex } from '../src/tools/hash.js';
import { generateUuidV4, generateUuidBatch, isValidUuid } from '../src/tools/uuid.js';
import { generatePassword, generatePassphrase } from '../src/tools/password.js';

test('Base64 and Base64URL handle Unicode and reject malformed input', () => {
  const sample = 'devforge 🚀 café';
  const b64 = encodeBase64(sample);
  assert.equal(decodeBase64(b64), sample);
  const b64url = encodeBase64Url('subjects?_d=1+2/3');
  assert.doesNotMatch(b64url, /[+/=]/);
  assert.equal(decodeBase64(b64url), 'subjects?_d=1+2/3');
  assert.throws(() => decodeBase64('***invalid***'), (err) => err.code === 'INVALID_BASE64');
});

test('URL, HTML, hex, and binary codecs round-trip accurately', () => {
  assert.equal(encodeUrlComponentStrict("a'b!c"), 'a%27b%21c');
  assert.equal(decodeUrlComponentStrict('a%27b%21c'), "a'b!c");
  const html = `<a href="x">Tom & 'Jerry'</a>`;
  assert.equal(unescapeHtml(escapeHtml(html)), html);
  assert.equal(hexToText(textToHex('Hi! 🚀', ' ')), 'Hi! 🚀');
  assert.equal(binaryToText(textToBinary('OK')), 'OK');
});

test('decodeJwt inspects claims and expiration status', () => {
  const header = encodeBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = encodeBase64Url(JSON.stringify({ sub: 'user_1', iat: 1000, exp: 2000 }));
  const token = `${header}.${payload}.sig123`;
  const active = decodeJwt(token, { nowSeconds: 1500 });
  assert.equal(active.algorithm, 'HS256');
  assert.equal(active.isExpired, false);
  assert.equal(active.secondsUntilExpiry, 500);
  const expired = decodeJwt(token, { nowSeconds: 2500 });
  assert.equal(expired.isExpired, true);
});

test('sha256Hex matches known NIST/RFC vectors and fnv1a32Hex is deterministic', () => {
  assert.equal(
    sha256Hex(''),
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  );
  assert.equal(
    sha256Hex('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  );
  assert.equal(fnv1a32Hex('foobar'), 'bf9cf968');
});

test('UUID and password generators produce valid high-entropy values', () => {
  const id = generateUuidV4();
  assert.equal(isValidUuid(id, { version: 4 }), true);
  assert.equal(generateUuidBatch(3).length, 3);
  assert.equal(isValidUuid('not-a-uuid'), false);

  const pw = generatePassword({ length: 24 });
  assert.equal(pw.value.length, 24);
  assert.ok(pw.entropyBits > 120);
  const phrase = generatePassphrase({ words: 5 });
  assert.equal(phrase.value.split('-').length, 5);
});
