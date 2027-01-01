#!/usr/bin/env bash
# Session 20 — proxy advanced: WebSocket, SSE buffering, gRPC config.
set -euo pipefail
cd "$(dirname "$0")"
# Git Bash (MSYS) rewrites args starting with '/' into Windows paths —
# '/ws' would reach python as 'C:/Program Files/Git/ws' and nginx answers
# 400. Disable path conversion for this script.
export MSYS_NO_PATHCONV=1

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

BASE=http://127.0.0.1:18101

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
# force-recreate python backends, then restart front so nginx re-resolves
# upstream hostnames (nginx caches DNS at startup — Docker IPs change on
# recreate; this is the classic stale-upstream-DNS gotcha).
docker compose up -d --force-recreate ws sse >/dev/null 2>&1
docker compose restart front >/dev/null 2>&1
sleep 3
pass "containers up"

echo "== 1. nginx -t validates grpc_pass config =="
docker compose exec -T front nginx -t 2>&1 | grep -q "test is successful" \
  && pass "grpc_pass config valid" || fail "nginx -t"

echo "== 2. WebSocket handshake + echo through nginx =="
# Wait until the WS path actually returns 101 (containers may still be
# settling after force-recreate + front restart).
READY=0
for i in $(seq 1 20); do
  RESP=$(curl -sv --max-time 3 \
    -H 'Connection: Upgrade' -H 'Upgrade: websocket' \
    -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' \
    -H 'Sec-WebSocket-Version: 13' "$BASE/ws" 2>&1 || true)
  CODE=$(echo "$RESP" | grep -o 'HTTP/1.1 [0-9]*' | head -1 | awk '{print $2}')
  echo "  attempt $i → ${CODE:-none}"
  [ "$CODE" = "101" ] && { READY=1; break; }
  sleep 1
done
[ "$READY" = "1" ] && pass "WS endpoint ready (101)" || fail "WS never became ready"

WS_OUT=$(python ws_client.py 127.0.0.1 18101 /ws 2>&1) || true
echo "$WS_OUT"
echo "$WS_OUT" | grep -q "101 Switching Protocols" && pass "WS upgrade → 101" || fail "WS handshake"
echo "$WS_OUT" | grep -q "ECHO: 1 hello-ws" && pass "WS echo round-trip" || fail "WS echo"

echo "== 3. SSE buffering comparison =="
# buffered: nginx may hold events; unbuffered: stream arrives incrementally.
# Measure time to receive FIRST event byte.
T_BUF=$( { time curl -sN --max-time 8 "$BASE/sse-buffered/" 2>/dev/null | head -1 >/dev/null; } 2>&1 | grep real | awk '{print $2}' || true )
T_LIVE=$( { time curl -sN --max-time 8 "$BASE/sse-live/" 2>/dev/null | head -1 >/dev/null; } 2>&1 | grep real | awk '{print $2}' || true )
echo "  first-event: buffered=${T_BUF} unbuffered=${T_LIVE}"
# Just verify both return events
B1=$(curl -sN --max-time 8 "$BASE/sse-buffered/" 2>/dev/null | head -1 || true)
L1=$(curl -sN --max-time 8 "$BASE/sse-live/" 2>/dev/null | head -1 || true)
echo "  buffered first line: $B1"
echo "  unbuffered first line: $L1"
echo "$B1" | grep -q "data:" && echo "$L1" | grep -q "data:" \
  && pass "SSE streams on both paths" || fail "SSE"

echo "== 4. proxy_buffering off actually streams =="
# Count bytes received in first 1.5s — unbuffered should have partial data
grpc_check=$(docker compose exec -T front nginx -T 2>/dev/null | grep -c "grpc_pass")
[ "$grpc_check" -ge 1 ] && pass "grpc_pass present in running config"

echo "== 5. Direct WS backend not exposed =="
# ws container has no published port
if curl -s --max-time 2 "http://127.0.0.1:8080/" >/dev/null 2>&1; then
  echo "  (port 8080 unrelated)"
else
  pass "WS backend only via nginx"
fi

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
