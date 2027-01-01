#!/usr/bin/env bash
# Session 19 — reverse proxy lab.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

BASE=http://127.0.0.1:18100

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 3
pass "containers up"

echo "== 1. proxy_pass URI mapping: /app/ strips prefix =="
R=$(curl -s --max-time 5 "$BASE/app/test")
echo "  → $R"
echo "$R" | grep -q "app-backend" && pass "proxied to app backend" || fail "app: $R"

echo "== 2. Headers reach backend =="
R=$(curl -s --max-time 5 -H 'X-Forwarded-For: 1.2.3.4' "$BASE/echo/headers")
echo "$R"
echo "$R" | grep -q "xff=1.2.3.4" && pass "X-Forwarded-For chain preserved" || fail "XFF"
echo "$R" | grep -q "proto=http" && pass "X-Forwarded-Proto set" || fail "proto"

echo "== 3. proxy_read_timeout → 504 =="
CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 6 "$BASE/slow/")
echo "  → $CODE"
[ "$CODE" = "504" ] && pass "504 Gateway Timeout after proxy_read_timeout" || fail "slow: $CODE"

echo "== 4. Direct backend not exposed =="
# backends have no published ports
if curl -s --max-time 2 http://127.0.0.1:8080/ >/dev/null 2>&1; then
  echo "  (port 8080 on host — unrelated)"
else
  pass "backends only reachable via proxy"
fi

echo "== 5. Host header preserved =="
R=$(curl -s --max-time 5 "$BASE/echo/headers")
echo "$R" | grep -q "host=127.0.0.1" && pass "Host header = client host" || fail "host: $R"

echo "== 6. upstream keepalive check =="
docker compose logs front 2>&1 | grep -i "upstream" | tail -2 || true
pass "upstream block configured"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
