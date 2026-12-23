import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { resolveStaticPath, startServer } from '../src/server.js';
import { getServerStatus } from '../src/serverHealth.js';

function get(url) {
  const parsed = new URL(url);
  return new Promise((resolve, reject) => {
    http.get({ hostname: parsed.hostname, port: parsed.port, path: parsed.pathname }, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

function getRawPath(baseUrl, rawPath) {
  const parsed = new URL(baseUrl);
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: parsed.hostname, port: parsed.port, path: rawPath, method: 'GET' }, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('resolveStaticPath blocks directory traversal attempts', () => {
  assert.equal(resolveStaticPath('/../../etc/passwd'), null);
  assert.equal(resolveStaticPath('/src/../../package.json'), null);
  assert.equal(resolveStaticPath('/%2e%2e/package.json'), null);
  assert.ok(resolveStaticPath('/index.html')?.endsWith('index.html'));
  assert.ok(resolveStaticPath('/src/registry.js')?.endsWith('registry.js'));
});

test('server serves index.html, shared ES modules, and rejects traversal', async () => {
  const app = await startServer({ port: 0 });
  try {
    const home = await get(`${app.url}/`);
    assert.equal(home.status, 200);
    assert.match(home.headers['content-type'], /text\/html/);
    assert.match(home.body, /devforge-kit/);

    const mod = await get(`${app.url}/src/registry.js`);
    assert.equal(mod.status, 200);
    assert.match(mod.headers['content-type'], /javascript/);

    const blocked = await getRawPath(app.url, '/%2e%2e/package.json');
    assert.equal(blocked.status, 403);

    const status = getServerStatus();
    assert.equal(status.name, 'devforge-kit');
    assert.ok(status.toolCount >= 20);
  } finally {
    await app.close();
  }
});
