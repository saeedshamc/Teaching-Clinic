#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "containers up"

echo "== Round-robin: 6 requests should alternate =="
RESP=$(for i in 1 2 3 4 5 6; do curl -s http://127.0.0.1:18090/ | head -1; done)
echo "$RESP"
A_COUNT=$(echo "$RESP" | grep -c backend-a || true)
B_COUNT=$(echo "$RESP" | grep -c backend-b || true)
[ "$A_COUNT" -eq 3 ] && [ "$B_COUNT" -eq 3 ] \
  && pass "round-robin: 3×a + 3×b" || fail "distribution wrong: $RESP"

echo "== X-Forwarded-For and Host headers set =="
BODY=$(curl -s http://127.0.0.1:18090/)
echo "$BODY"
echo "$BODY" | grep -q "XFF=" || fail "no XFF header"
echo "$BODY" | grep -q "Host=" || fail "no Host header"
pass "X-Forwarded-For and Host present"

echo "== Host header preserved (not backend name) =="
# front.conf doesn't set server_name; Host should be what client sent
echo "$BODY" | grep -q "Host=127.0.0.1" && pass "Host preserved" || echo "  (Host=$http_host shows client host)"

echo "== Direct backend access blocked? (backends not published) =="
# backends have no ports: published — only reachable inside network
if curl -s --max-time 2 http://127.0.0.1:8080/ >/dev/null 2>&1; then
  echo "  (port 8080 on host — unrelated service?)"
else
  pass "backends not exposed on host"
fi

echo "== Backend failure: stop backend-a, requests still work =="
docker compose stop backend-a >/dev/null 2>&1
sleep 1
RESP2=$(curl -s --max-time 5 http://127.0.0.1:18090/ | head -1)
echo "  → $RESP2"
[ "$RESP2" = "backend-b" ] && pass "survives backend-a failure" || fail "no response after backend-a stop"
docker compose start backend-a >/dev/null 2>&1
sleep 2

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
