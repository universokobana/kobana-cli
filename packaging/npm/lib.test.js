'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { assetName, expectedSha, sha256 } = require('./lib');

test('assetName maps Node platforms to release assets', () => {
  assert.equal(assetName('darwin', 'arm64'), 'kobana-cli-darwin-arm64');
  assert.equal(assetName('darwin', 'x64'), 'kobana-cli-darwin-amd64');
  assert.equal(assetName('linux', 'x64'), 'kobana-cli-linux-amd64');
  assert.equal(assetName('linux', 'arm64'), 'kobana-cli-linux-arm64');
  assert.equal(assetName('win32', 'x64'), 'kobana-cli-windows-amd64.exe');
  assert.equal(assetName('win32', 'arm64'), 'kobana-cli-windows-amd64.exe');
  assert.equal(assetName('freebsd', 'x64'), null);
  assert.equal(assetName('linux', 'ia32'), null);
});

test('sha256 is lowercase hex', () => {
  assert.equal(sha256(Buffer.from('abc')), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('expectedSha fails closed', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kobana-npm-'));
  const file = path.join(dir, 'checksums.json');

  assert.throws(() => expectedSha('kobana-cli-linux-amd64', file), /checksums\.json is missing/);

  fs.writeFileSync(file, JSON.stringify({ 'kobana-cli-linux-amd64': 'nothex', 'kobana-cli-linux-arm64': 'a'.repeat(64) }));
  assert.throws(() => expectedSha('kobana-cli-linux-amd64', file), /no SHA-256/);
  assert.throws(() => expectedSha('kobana-cli-darwin-arm64', file), /no SHA-256/);
  assert.equal(expectedSha('kobana-cli-linux-arm64', file), 'a'.repeat(64));
});
