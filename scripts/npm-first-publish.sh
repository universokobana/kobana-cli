#!/usr/bin/env bash
# Publishes the first version of @kobana/cli to npm by hand.
#
# npm trusted publishing is configured on the package page, so the package has
# to exist before the release workflow can publish it. Run this once, logged in
# to npm (npm login) with your 2FA; after it, add the trusted publisher
# (universokobana/kobana-cli, workflow ci.yml) and the workflow takes over.
#
#   scripts/npm-first-publish.sh           # version in Cargo.toml
#   scripts/npm-first-publish.sh 0.16.0    # a specific released version
#   DRY_RUN=1 scripts/npm-first-publish.sh # everything but the publish itself
#
# The version must already be a GitHub release: the package downloads its
# binary from there, and the SHA-256 it pins is computed from those assets.

set -euo pipefail

REPO="universokobana/kobana-cli"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="${1:-$(grep '^version' "$ROOT/crates/kobana-cli/Cargo.toml" | head -1 | sed 's/.*"\(.*\)".*/\1/')}"
VERSION="${VERSION#v}"
ASSETS=(kobana-cli-darwin-amd64 kobana-cli-darwin-arm64 kobana-cli-linux-amd64 kobana-cli-linux-arm64 kobana-cli-windows-amd64.exe)

command -v node >/dev/null || { echo "node not found" >&2; exit 1; }
command -v npm >/dev/null || { echo "npm not found" >&2; exit 1; }

if [ -z "${DRY_RUN:-}" ]; then
  npm whoami >/dev/null 2>&1 || { echo "Not logged in to npm: run 'npm login' first" >&2; exit 1; }
  if npm view "@kobana/cli@$VERSION" version >/dev/null 2>&1; then
    echo "@kobana/cli@$VERSION is already on npm" >&2
    exit 1
  fi
fi

WORK="$(mktemp -d)"
# prepare.js stamps the version into package.json: put the original back on the
# way out (from a copy, so uncommitted edits to the file survive)
cp "$ROOT/packaging/npm/package.json" "$WORK/package.json.orig"
trap 'cp "$WORK/package.json.orig" "$ROOT/packaging/npm/package.json"; rm -rf "$WORK"' EXIT

echo "Downloading the v$VERSION assets..."
for asset in "${ASSETS[@]}"; do
  mkdir -p "$WORK/$asset"
  curl -fsSL -o "$WORK/$asset/$asset" "https://github.com/$REPO/releases/download/v$VERSION/$asset"
done

node "$ROOT/packaging/npm/prepare.js" "v$VERSION" "$WORK"

cd "$ROOT/packaging/npm"
if [ -n "${DRY_RUN:-}" ]; then
  npm publish --access public --dry-run
else
  npm publish --access public
  echo
  echo "Published @kobana/cli@$VERSION. Next: npmjs.com > @kobana/cli > Settings >"
  echo "Trusted publisher > GitHub Actions: owner universokobana, repository"
  echo "kobana-cli, workflow ci.yml (leave environment empty)."
fi
