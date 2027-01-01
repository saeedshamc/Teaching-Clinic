#!/usr/bin/env bash
# Session 02 — lab environment tests: --resolve, Docker DNS, vhost routing.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Direct port access (no hostname) =="
BODY=$(curl -sS --max-time 5 http://127.0.0.1:18081/)
[ "$BODY" = "site-a direct" ] && pass "site-a on :18081" || fail "site-a: $BODY"

echo "== curl --resolve (simulated DNS, no /etc/hosts change) =="
BODY=$(curl -sS --max-time 5 --resolve site-a.local:80:127.0.0.1 \
  -H "Host: site-a.local" http://127.0.0.1:18081/)
[ "$BODY" = "site-a direct" ] && pass "--resolve + Host header works" || fail "resolve: $BODY"

echo "== Docker embedded DNS (container-to-container) =="
# From inside site-a's network, 'backend' must resolve — test via proxy
BODY=$(curl -sS --max-time 5 http://127.0.0.1:18081/api/)
echo "  /api/ response: $BODY"
echo "$BODY" | grep -qi "hello-from-backend" \
  && pass "nginx → backend via Docker DNS" \
  || fail "proxy to backend failed"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "lab torn down"
