#!/usr/bin/env bash
# Verify log-report.sh output contains expected facts.
set -euo pipefail
cd "$(dirname "$0")"
out=$(bash log-report.sh app.log)
echo "$out" | grep -q "ERROR" || { echo "FAIL: no errors"; exit 1; }
echo "$out" | grep -q "user=bob" || { echo "FAIL: bob missing"; exit 1; }
echo "$out" | grep -q "/api/users" || { echo "FAIL: endpoint missing"; exit 1; }
echo "$out" | grep -q "count=" || { echo "FAIL: stats missing"; exit 1; }
echo "ALL CHECKS PASSED"
