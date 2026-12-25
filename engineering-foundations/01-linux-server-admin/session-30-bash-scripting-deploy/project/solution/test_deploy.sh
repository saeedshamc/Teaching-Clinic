#!/usr/bin/env bash
# Verify deploy script runs idempotently.
set -euo pipefail
cd "$(dirname "$0")"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT

# python deploy doesn't need external deps
./deploy-app.sh python python-app "$WORK/deploy"
./deploy-app.sh python python-app "$WORK/deploy"   # idempotent
test -f "$WORK/deploy/current/app.py" && echo "PASS: python deploy"

# node deploy — node exists in this env?
if command -v node >/dev/null 2>&1; then
  ./deploy-app.sh node node-app "$WORK/deploy-node"
  test -f "$WORK/deploy-node/current/server.js" && echo "PASS: node deploy"
else
  echo "SKIP: node not installed"
fi

# unknown type must fail
if ./deploy-app.sh bogus x "$WORK/x" 2>/dev/null; then
  echo "FAIL: bogus type accepted"; exit 1
else
  echo "PASS: bogus type rejected"
fi
