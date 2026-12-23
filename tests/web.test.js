import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOL_CATALOG } from '../src/registry.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');

test('every catalog tool has a registered panel builder in public/', () => {
  const sources = ['panelsData.js', 'panelsText.js', 'panelsCrypto.js', 'panelsColor.js', 'panelsTimeDev.js']
    .map((file) => fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8'))
    .join('\n');

  for (const tool of TOOL_CATALOG) {
    const hasKey =
      sources.includes(`'${tool.id}'(`) ||
      new RegExp(`\\b${tool.id}\\s*\\(root\\)`).test(sources);
    assert.ok(hasKey, `Missing web panel builder for tool "${tool.id}"`);
  }
});
