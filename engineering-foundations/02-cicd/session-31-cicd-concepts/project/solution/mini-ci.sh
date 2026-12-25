#!/usr/bin/env bash
# Simulates a CI pipeline locally: lint → test → build → package.
set -euo pipefail
cd "$(dirname "$0")/app" || exit 1

stage() { printf '\n=== %s ===\n' "$1"; }

stage "lint"
node --check server.js && echo "lint ok"

stage "test"
node test.js

stage "build"
rm -rf dist && mkdir dist
cp server.js package.json dist/
echo '{"name":"mini","version":"1.0.0"}' > dist/package.json

stage "package"
tar -czf ../mini-app.tar.gz -C dist .
echo "artifact: mini-app.tar.gz"
ls -lh ../mini-app.tar.gz
