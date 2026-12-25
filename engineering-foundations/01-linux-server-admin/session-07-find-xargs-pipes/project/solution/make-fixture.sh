#!/usr/bin/env bash
# Build a fixture tree in /tmp/ef-fixture for find/xargs drills.
set -euo pipefail
ROOT=/tmp/ef-fixture
rm -rf "$ROOT"; mkdir -p "$ROOT"
cd "$ROOT"
mkdir -p logs/{nginx,app} backups old
for i in $(seq 1 20); do
  echo "log line $i" > "logs/app/app-$i.log"
  [ $((i % 2)) -eq 0 ] && echo "nginx $i" > "logs/nginx/nginx-$i.log" || true
done
for i in $(seq 1 5); do echo "backup $i" > "backups/bak-$i.tar.gz"; done
for i in $(seq 1 3); do echo "old $i" > "old/file-$i.tmp"; done
echo "README" > README.md
echo "fixture ready at $ROOT"
