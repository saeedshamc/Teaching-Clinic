#!/usr/bin/env bash
# Session 21 — upstreams & load balancing algorithms + passive health checks.
set -euo pipefail
cd "$(dirname "$0")"
export MSYS_NO_PATHCONV=1

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

BASE=http://127.0.0.1:18201

backend_of() { curl -s --max-time 5 "$1" | python -c "import sys,json;print(json.load(sys.stdin)['backend'])"; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
# backends may still be booting; wait for nginx to answer
for i in $(seq 1 20); do
  curl -sf --max-time 2 "$BASE/rr/" >/dev/null 2>&1 && break
  sleep 1
done
sleep 1
pass "containers up"

echo "== 1. nginx -t =="
docker compose exec -T front nginx -t 2>&1 | grep -q "test is successful" \
  && pass "config valid" || fail "nginx -t"

echo "== 2. round-robin distribution =="
# 9 requests across 3 backends -> each should get ~3
counts=$(for i in $(seq 1 9); do backend_of "$BASE/rr/"; done | sort | uniq -c | awk '{print $2":"$1}' | sort | tr '\n' ' ')
echo "  distribution: $counts"
echo "$counts" | grep -q "b1:3" && echo "$counts" | grep -q "b2:3" && echo "$counts" | grep -q "b3:3" \
  && pass "round-robin: 3/3/3" || fail "round-robin uneven: $counts"

echo "== 3. ip_hash stickiness =="
first=$(backend_of "$BASE/ip/")
ok=1
for i in $(seq 1 6); do
  b=$(backend_of "$BASE/ip/")
  [ "$b" = "$first" ] || ok=0
done
[ "$ok" = "1" ] && pass "same client IP -> same backend ($first)" || fail "ip_hash not sticky"

echo "== 4. hash consistent: same URI -> same backend =="
h1=$(backend_of "$BASE/hs/stable-key")
h2=$(backend_of "$BASE/hs/stable-key")
h3=$(backend_of "$BASE/hs/stable-key")
[ "$h1" = "$h2" ] && [ "$h2" = "$h3" ] && pass "consistent hash stable ($h1)" || fail "hash inconsistent"

echo "== 5. least_conn serves traffic =="
lc=$(backend_of "$BASE/lc/?sleep=0.2")
echo "  least_conn answered by $lc"
[ -n "$lc" ] && pass "least_conn upstream works" || fail "least_conn"

echo "== 6. keepalive upstream serves traffic =="
ka=$(backend_of "$BASE/ka/")
echo "  keepalive answered by $ka"
[ -n "$ka" ] && pass "keepalive upstream works" || fail "keepalive"

echo "== 7. backup server present in config =="
docker compose exec -T front nginx -T 2>/dev/null | grep -A3 "upstream bk" | grep -q "backup" \
  && pass "backup directive active" || fail "backup missing"

echo "== 8. passive health check: stop b2, traffic must survive =="
docker compose stop b2 >/dev/null 2>&1
# Docker Desktop needs a few seconds to fully release the container's
# network; poll until nginx consistently answers 200 (up to ~60s).
STABLE=0
for i in $(seq 1 30); do
  ok=1
  for j in 1 2 3; do
    curl -sf --max-time 10 "$BASE/rr/" >/dev/null 2>&1 || ok=0
  done
  [ "$ok" = "1" ] && { STABLE=1; echo "  stable after ~$((i*2))s"; break; }
  sleep 2
done
[ "$STABLE" = "1" ] && pass "traffic survived b2 stop (nginx retries next upstream)" || fail "requests failed with b2 down"
# Generate enough traffic to trip max_fails=3 (RR hits b2 every ~3rd request),
# then verify the failure count plateaus while b2 is marked down.
for i in $(seq 1 12); do curl -sf --max-time 10 "$BASE/rr/" >/dev/null 2>&1 || true; done
sleep 1
fails_a=$(docker compose logs front 2>&1 | grep -cE "connect\(\) failed|upstream timed out" || true)
sleep 3
for i in $(seq 1 6); do curl -sf --max-time 10 "$BASE/rr/" >/dev/null 2>&1 || true; done
fails_b=$(docker compose logs front 2>&1 | grep -cE "connect\(\) failed|upstream timed out" || true)
echo "  upstream connect failures: $fails_a -> $fails_b (should plateau once b2 is marked down)"
[ "$fails_b" -le "$fails_a" ] && pass "passive health check engaged (failures plateaued)" || fail "failures still growing"

echo "== 9. recovery: restart b2, nginx must re-admit it =="
docker compose start b2 >/dev/null 2>&1
for i in $(seq 1 15); do
  docker compose ps b2 --format '{{.Status}}' 2>/dev/null | grep -q "Up" && break
  sleep 1
done
# nginx skips b2 for fail_timeout (30s); afterwards a request probes it and,
# on success, re-admits it to rotation. Poll until X-Backend shows b2 again.
seen=0
for i in $(seq 1 40); do
  b=$(backend_of "$BASE/rr/" || true)
  if [ "$b" = "b2" ]; then seen=1; echo "  b2 back in rotation after ~$((i*3))s of polling"; break; fi
  sleep 3
done
[ "$seen" = "1" ] && pass "b2 recovered and re-admitted by nginx" || fail "b2 never re-admitted"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
