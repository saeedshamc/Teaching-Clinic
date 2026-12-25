#!/usr/bin/env bash
# find/xargs drills on the fixture tree.
set -euo pipefail
ROOT="${1:-/tmp/ef-fixture}"
cd "$ROOT"

echo "== all .log files =="
find . -name '*.log' | wc -l

echo "== logs modified in last hour =="
find logs -mmin -60 -type f | wc -l

echo "== files larger than 0 bytes named *.tmp =="
find old -name '*.tmp' -size +0c

echo "== count by extension =="
find . -type f | sed 's/.*\.//' | sort | uniq -c | sort -rn

echo "== xargs: show first line of each backup =="
find backups -type f -print0 | xargs -0 -I{} sh -c 'echo "{}: $(head -1 {})"'

echo "== delete *.tmp older than fixture (DRY RUN only) =="
find old -name '*.tmp' -print
