#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
bash make-fixture.sh >/dev/null
out=$(bash find-drills.sh /tmp/ef-fixture)
echo "$out" | grep -q "30" || { echo "FAIL: expected 30 log files"; echo "$out"; exit 1; }
echo "$out" | grep -q "bak-" || { echo "FAIL: backups missing"; exit 1; }
echo "$out" | grep -q "file-1.tmp" || { echo "FAIL: tmp files missing"; exit 1; }
echo "FIND TESTS PASSED"
