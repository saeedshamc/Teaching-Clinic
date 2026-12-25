#!/usr/bin/env bash
# Verify a session folder has the required structure before commit.
# Usage: ./commit-check.sh engineering-foundations/01-linux-server-admin/session-04-shell-basics
set -euo pipefail
D="${1:?usage: commit-check.sh <session-dir>}"
for f in README.md exercises/EXERCISES.md solutions/SOLUTION.md project/PROJECT.md; do
  [ -f "$D/$f" ] || { echo "MISSING: $D/$f"; exit 1; }
done
echo "STRUCTURE OK: $D"
