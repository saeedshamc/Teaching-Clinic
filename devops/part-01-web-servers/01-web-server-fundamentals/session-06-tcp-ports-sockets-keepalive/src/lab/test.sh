#!/usr/bin/env bash
# Session 06 — TCP/ports/keep-alive: handshake, socket visibility, reuse.
set -euo pipefail
cd "$(dirname "$0")"
BASE=http://127.0.0.1:18080
pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "containers up"

echo "== TCP connect (nc) =="
docker compose exec -T net nc -vz web 80 2>&1 | grep -qi "succeeded\|open" \
  && pass "TCP connect to web:80 succeeded" || fail "nc failed"

echo "== HTTP works over TCP =="
BODY=$(curl -sS --max-time 5 "$BASE/")
[ "$BODY" = "tcp-lab" ] && pass "HTTP over TCP works" || fail "body: $BODY"

echo "== Established connection visible via ss (inside net container) =="
# Hold a TCP connection open for 20s using nc (stdin pipe keeps it alive)
docker compose exec -T net sh -c '(sleep 20) | nc web 80 >/dev/null 2>&1 &' 
sleep 2
docker compose exec -T net sh -c "ss -tn state established" 2>/dev/null | grep -q ":80" \
  && pass "ss shows established :80 connection" || fail "ss found nothing"

echo "== keep-alive: two requests, one connection =="
# curl reuses connection for multiple URLs in one invocation
TRACE=$(curl -sv "$BASE/" "$BASE/" 2>&1 | grep -c "TCP_NODELAY\|Re-using\|Connected to" || true)
echo "  connection events: $TRACE"
# Count 'Connected to' occurrences — should be 1 for two requests
CONN_COUNT=$(curl -sv "$BASE/" "$BASE/" 2>&1 | grep -c "Connected to" || true)
[ "$CONN_COUNT" -le 1 ] && pass "one TCP connection for two requests (keep-alive)" \
  || fail "multiple connections: $CONN_COUNT"

echo "== Port binding check =="
BIND=$(docker port lab-web-1 80 2>/dev/null || docker compose port web 80)
echo "  $BIND"
echo "$BIND" | grep -q "127.0.0.1" && pass "loopback-only" || fail "not loopback"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
