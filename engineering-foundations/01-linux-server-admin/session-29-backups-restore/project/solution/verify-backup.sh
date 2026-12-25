#!/usr/bin/env bash
# Verify a backup by restoring to a temp dir and diffing.
# Usage: ./verify-backup.sh <snapshot.tar.gz> <original_dir>
set -euo pipefail

SNAP="${1:?usage: verify-backup.sh <snapshot> <original>}"
ORIG="${2:?usage: verify-backup.sh <snapshot> <original>}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

tar -xzf "$SNAP" -C "$TMP"
if diff -r --brief "$ORIG" "$TMP" >/dev/null 2>&1; then
  echo "VERIFY OK: $SNAP matches $ORIG"
  exit 0
else
  echo "VERIFY FAIL: differences:"
  diff -r "$ORIG" "$TMP" | head -20
  exit 1
fi
