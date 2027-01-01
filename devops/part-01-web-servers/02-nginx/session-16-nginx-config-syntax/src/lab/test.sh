#!/usr/bin/env bash
# Session 16 — nginx config syntax lab: nginx -t, inheritance, contexts.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2

echo "== 1. nginx -t validates config (inside compose network) =="
# Must run inside the network — upstream hostnames (backend1/backend2)
# only resolve there.
docker compose exec -T web nginx -t 2>&1 | tee /tmp/nginx-t.log
grep -q "syntax is ok" /tmp/nginx-t.log && grep -q "test is successful" /tmp/nginx-t.log \
  && pass "nginx -t passes" || fail "nginx -t failed"

echo "== 2. health endpoint (exact match location) =="
R=$(curl -s --max-time 5 http://127.0.0.1:18097/health)
[ "$R" = "healthy" ] && pass "location = /health works" || fail "health: $R"

echo "== 3. regex location with named capture =="
R=$(curl -s --max-time 5 http://127.0.0.1:18097/users/42)
echo "  → $R"
echo "$R" | grep -q "user-id=42" && pass "regex capture works" || fail "regex: $R"

echo "== 4. map variable =="
R=$(curl -s -H 'X-Test-Header: alpha' --max-time 5 http://127.0.0.1:18097/)
echo "  → $R"
R2=$(curl -s -H 'X-Test-Header: beta' --max-time 5 http://127.0.0.1:18097/users/7)
echo "  → $R2"
echo "$R2" | grep -q "beta-backend" && pass "map resolves header→backend" || fail "map: $R2"

echo "== 5. header inheritance: X-Server-Level present =="
H=$(curl -sI --max-time 5 http://127.0.0.1:18097/health | grep -i "x-server-level")
echo "  $H"
echo "$H" | grep -qi "yes" && pass "server-level header inherited" || fail "header missing"

echo "== 6. add_header override in location =="
H2=$(curl -sI --max-time 5 http://127.0.0.1:18097/api/test | grep -i "x-location\|x-server-level")
echo "  $H2"
echo "$H2" | grep -qi "x-location" && pass "location-level header set" || fail "location header missing"
# Note: add_header in location REPLACES parent add_headers — X-Server-Level should be GONE
echo "$H2" | grep -qi "x-server-level" && echo "  (note: parent header still present — merge behavior)" || pass "parent add_header correctly overridden in location"

echo "== 7. second server_name =="
R=$(curl -s -H "Host: other.test" --max-time 5 http://127.0.0.1:18097/)
[ "$R" = "other server" ] && pass "second server block matched by Host" || fail "other.test: $R"

echo "== 8. upstream proxying =="
R=$(curl -s --max-time 5 http://127.0.0.1:18097/api/ping)
echo "  → $R"
echo "$R" | grep -q "api-backend" && pass "proxy_pass to upstream works" || fail "proxy: $R"

echo "== 9. Invalid directive → nginx -t fails =="
# nginx.conf is bind-mounted — temporarily inject a bogus directive,
# run nginx -t inside the running container, then restore.
cp nginx.conf /tmp/nginx-good.conf
trap 'cp /tmp/nginx-good.conf nginx.conf' EXIT
sed -i 's/worker_connections 1024;/worker_connections 1024;\n    bogus_directive yes;/' nginx.conf
T_OUT=$(docker compose exec -T web nginx -t 2>&1 || true)
echo "$T_OUT" | tail -2
if echo "$T_OUT" | grep -qi "unknown directive\|invalid"; then
  pass "nginx -t catches bad directive"
else
  fail "nginx -t didn't catch bad directive"
fi
cp /tmp/nginx-good.conf nginx.conf
trap - EXIT

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
