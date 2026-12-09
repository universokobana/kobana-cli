'use strict';

// Downloads the kobana binary that matches this package's version from the
// GitHub release and checks it against checksums.json, which CI writes when it
// publishes (so the hashes travel inside the npm package, not next to the file).

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const REPO = 'universokobana/kobana-cli';
const VENDOR = path.join(__dirname, 'vendor');

// process.platform / process.arch -> release asset. Windows on ARM runs the
// x64 build through emulation: there is no native one.
function assetName(platform = process.platform, arch = process.arch) {
  const cpu = { x64: 'amd64', arm64: 'arm64' }[arch];
  if (platform === 'win32' && cpu) return 'kobana-cli-windows-amd64.exe';
  if ((platform === 'darwin' || platform === 'linux') && cpu) return `kobana-cli-${platform}-${cpu}`;
  return null;
}

function binaryPath(platform = process.platform) {
  return path.join(VENDOR, platform === 'win32' ? 'kobana.exe' : 'kobana');
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

// Fails closed: a package without a hash for this asset never installs a binary.
function expectedSha(asset, checksumsFile = path.join(__dirname, 'checksums.json')) {
  let sums;
  try {
    sums = readJson(checksumsFile);
  } catch {
    throw new Error('checksums.json is missing: this package was not built by the release workflow');
  }
  const sha = sums[asset];
  if (!/^[0-9a-f]{64}$/.test(sha || '')) throw new Error(`no SHA-256 for ${asset} in checksums.json`);
  return sha;
}

async function download(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`download failed (${res.status}) for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

// Installs vendor/kobana (or kobana.exe). Idempotent: does nothing when the
// binary is already there.
async function ensureBinary() {
  const dest = binaryPath();
  if (fs.existsSync(dest)) return dest;

  const asset = assetName();
  if (!asset) throw new Error(`unsupported platform: ${process.platform}/${process.arch}`);

  const version = readJson(path.join(__dirname, 'package.json')).version;
  const base = process.env.KOBANA_DOWNLOAD_BASE || `https://github.com/${REPO}/releases/download`;
  const url = `${base}/v${version}/${asset}`;

  const expected = expectedSha(asset);
  const body = await download(url);
  const actual = sha256(body);
  if (actual !== expected) {
    throw new Error(`SHA-256 mismatch for ${asset}: expected ${expected}, got ${actual}`);
  }

  // Write next to the target and rename, so an interrupted run never leaves a
  // half-written binary that ensureBinary() would take for a good one.
  fs.mkdirSync(VENDOR, { recursive: true });
  const tmp = `${dest}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, body, { mode: 0o755 });
  fs.renameSync(tmp, dest);
  return dest;
}

module.exports = { assetName, binaryPath, expectedSha, sha256, ensureBinary };
