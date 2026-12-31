import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePosixPath, joinPosixPath, getExtension } from '../src/tools/posixPath.js';

test('POSIX path helpers normalize segments and extract extensions', () => {
  assert.equal(normalizePosixPath('/a/b/../c//./d'), '/a/c/d');
  assert.equal(normalizePosixPath('../x/y/../z'), '../x/z');
  assert.equal(joinPosixPath('src', 'tools/', '../core/errors.js'), 'src/core/errors.js');
  assert.equal(getExtension('/dir/archive.TAR.GZ'), '.gz');
  assert.equal(getExtension('.gitignore'), '');
});
