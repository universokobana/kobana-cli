'use strict';

// Release-time step: node prepare.js <version> <artifacts-dir>
// Stamps the version into package.json and writes checksums.json from the
// binaries the build produced, then copies the LICENSE next to the package.

const fs = require('node:fs');
const path = require('node:path');
const { assetName, sha256 } = require('./lib');

const [version, artifacts] = process.argv.slice(2);
if (!version || !artifacts) {
  console.error('usage: node prepare.js <version> <artifacts-dir>');
  process.exit(2);
}

const ASSETS = [
  ['darwin', 'x64'],
  ['darwin', 'arm64'],
  ['linux', 'x64'],
  ['linux', 'arm64'],
  ['win32', 'x64'],
].map(([platform, arch]) => assetName(platform, arch));

const sums = {};
for (const asset of ASSETS) {
  const file = path.join(artifacts, asset, asset);
  sums[asset] = sha256(fs.readFileSync(file));
}
fs.writeFileSync(path.join(__dirname, 'checksums.json'), `${JSON.stringify(sums, null, 2)}\n`);

const pkgFile = path.join(__dirname, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
pkg.version = version.replace(/^v/, '');
fs.writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);

fs.copyFileSync(path.join(__dirname, '..', '..', 'LICENSE'), path.join(__dirname, 'LICENSE'));
console.log(`prepared kobana-cli ${pkg.version}`);
