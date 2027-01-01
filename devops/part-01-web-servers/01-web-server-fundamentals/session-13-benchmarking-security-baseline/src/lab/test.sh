#!/usr/bin/env bash
# Full session-13 lab: benchmark + baseline check.
set -euo pipefail
cd "$(dirname "$0")"

echo "===== 1. Start ====="
docker compose up -d >/dev/null 2>&1
sleep 2

echo "===== 2. Benchmark ====="
bash benchmark.sh

echo "===== 3. Baseline check ====="
bash baseline-check.sh

echo "===== 4. Compare: default vs hardened ====="
echo "Default nginx sends 'Server: nginx/x.y.z' and allows autoindex."
echo "Hardened config (this lab) hides version, sets security headers,"
echo "blocks dotfiles, restricts stub_status to localhost."
echo "Run: docker compose exec web nginx -T | grep -E 'server_tokens|autoindex'"
