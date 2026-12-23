import test from 'node:test';
import assert from 'node:assert/strict';
import { testRegex } from '../src/tools/regex.js';
import { escapeRegex, COMMON_REGEX_PATTERNS } from '../src/tools/regexLibrary.js';
import { parseSemver, isValidSemver, compareSemver } from '../src/tools/semver.js';
import { bumpSemver, satisfiesSemver } from '../src/tools/semverRange.js';
import { lookupHttpStatus } from '../src/tools/httpStatus.js';
import { parseChmod } from '../src/tools/chmod.js';
import { renderMarkdownSafe } from '../src/tools/markdownPreview.js';

test('regex tester captures groups and handles zero-width matches safely', () => {
  const res = testRegex('(?<name>[a-z]+)=(\\d+)', 'a=1 b=22', 'g');
  assert.equal(res.count, 2);
  assert.deepEqual(res.matches[1].namedGroups, { name: 'b' });
  assert.equal(new RegExp(escapeRegex('a.b*c?')).test('a.b*c?'), true);
  assert.ok(COMMON_REGEX_PATTERNS.length >= 6);
});

test('semver parser, comparator, bumper, and range checks work accurately', () => {
  assert.equal(isValidSemver('v1.2.3-alpha.1+build.4'), true);
  assert.equal(isValidSemver('1.2'), false);
  assert.equal(parseSemver('1.2.3').minor, 2);
  assert.equal(compareSemver('1.0.0-alpha.1', '1.0.0'), -1);
  assert.equal(bumpSemver('1.2.3', 'minor'), '1.3.0');
  assert.equal(satisfiesSemver('1.4.2', '^1.2.0'), true);
  assert.equal(satisfiesSemver('2.0.0', '^1.2.0'), false);
  assert.equal(satisfiesSemver('1.2.9', '~1.2.3'), true);
});

test('HTTP lookup and chmod converter return expected structures', () => {
  assert.equal(lookupHttpStatus('429')[0].text, 'Too Many Requests');
  assert.ok(lookupHttpStatus('redirect').length >= 4);
  const mode = parseChmod('755');
  assert.equal(mode.symbolic, 'rwxr-xr-x');
  assert.deepEqual(parseChmod('rw-r--r--').octal, '644');
});

test('renderMarkdownSafe escapes unsafe HTML and blocks javascript URLs', () => {
  const html = renderMarkdownSafe('# Hi\n\n<script>alert(1)</script>\n[bad](javascript:alert(1))\n- item');
  assert.match(html, /<h1>Hi<\/h1>/);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /href="#"/);
  assert.match(html, /<ul>\n<li>item<\/li>\n<\/ul>/);
});
