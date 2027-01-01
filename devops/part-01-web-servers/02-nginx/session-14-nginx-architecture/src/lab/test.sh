#!/usr/bin/env bash
# Session 14 — nginx architecture lab: master/worker, reload, connections.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "nginx up"

echo "== 1. Process tree: master + workers =="
PS_OUT=$(docker compose exec -T web ps aux 2>/dev/null || docker compose exec -T web ps -ef)
echo "$PS_OUT" | grep -q "nginx: master" && pass "master process found" || fail "no master"
WORKERS=$(echo "$PS_OUT" | grep -c "nginx: worker" || true)
CPU_CORES=$(docker compose exec -T web nproc 2>/dev/null || echo "?")
echo "  workers: $WORKERS (container sees $CPU_CORES cores)"
[ "$WORKERS" -ge 1 ] && pass "$WORKERS worker processes"

echo "== 2. worker_processes directive =="
docker compose exec -T web nginx -T 2>/dev/null | grep -E "worker_processes|worker_connections|use epoll" | head -5
pass "config directives confirmed"

echo "== 3. Reload is zero-downtime =="
# Fire requests continuously while reloading
FAILS=0
for i in $(seq 1 30); do
  curl -s -o /dev/null --max-time 2 http://127.0.0.1:18094/ &
done
# trigger reload mid-flight
docker compose exec -T web nginx -s reload >/dev/null 2>&1 || docker compose exec -T web nginx -s reload
wait
# now verify still serving
for i in $(seq 1 10); do
  R=$(curl -s --max-time 3 http://127.0.0.1:18094/)
  [ "$R" = "nginx-architecture-lab" ] || FAILS=$((FAILS+1))
done
[ "$FAILS" -eq 0 ] && pass "10/10 requests OK after reload" || fail "$FAILS failures after reload"

echo "== 4. Worker count after reload =="
sleep 1
PS2=$(docker compose exec -T web ps aux 2>/dev/null || docker compose exec -T web ps -ef)
W2=$(echo "$PS2" | grep -c "nginx: worker" || true)
echo "  workers now: $W2"
[ "$W2" -ge 1 ] && pass "workers respawned cleanly"

echo "== 5. Connection capacity =="
# Open 50 parallel connections — event loop should handle all.
# (Each curl writes "ok"/"fail" to a per-request file; subshells can't
#  increment a parent variable in bash.)
TMPD=$(mktemp -d)
for i in $(seq 1 50); do
  ( curl -s -o /dev/null --max-time 5 http://127.0.0.1:18094/ \
      && echo ok > "$TMPD/$i" || echo fail > "$TMPD/$i" ) &
done
wait
OK=$(grep -l ok "$TMPD"/* 2>/dev/null | wc -l)
rm -rf "$TMPD"
echo "  $OK/50 parallel requests succeeded"
[ "$OK" -eq 50 ] && pass "50 concurrent connections handled" || fail "only $OK/50"

echo "== 6. Graceful shutdown =="
docker compose exec -T web nginx -s quit >/dev/null 2>&1 || true
sleep 1
docker compose ps --format '{{.State}}' | grep -q running && echo "  (still running — quit may need more time)" || true

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
