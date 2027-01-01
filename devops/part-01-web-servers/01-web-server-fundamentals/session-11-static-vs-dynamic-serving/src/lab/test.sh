#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 3
pass "containers up"

echo "== GET / (JSON echo via PHP-FPM) =="
BODY=$(curl -sS http://127.0.0.1:18091/ --max-time 5)
echo "$BODY" | head -20
echo "$BODY" | grep -q '"sapi": "fpm-fcgi"' && pass "SAPI is fpm-fcgi (FastCGI confirmed)" || fail "not FPM"
echo "$BODY" | grep -q '"php"' && pass "PHP version reported"

echo "== POST with body =="
BODY2=$(curl -sS -X POST -d '{"hello":"world"}' -H 'Content-Type: application/json' \
  http://127.0.0.1:18091/api --max-time 5)
echo "$BODY2" | grep -q 'hello' && pass "POST body echoed" || fail "POST body"

echo "== X-Forwarded-For header reaches PHP =="
BODY3=$(curl -sS -H 'X-Forwarded-For: 203.0.113.99' http://127.0.0.1:18091/ --max-time 5)
echo "$BODY3" | grep -q '203.0.113.99' && pass "XFF visible to PHP" || fail "XFF missing"

echo "== try_files: /api routes to index.php =="
CODE=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18091/api --max-time 5)
[ "$CODE" = "200" ] && pass "front-controller routing works" || fail "route /api → $CODE"

echo "== hidden file blocked =="
CODE2=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18091/.env --max-time 5)
[ "$CODE2" = "403" ] || [ "$CODE2" = "404" ] && pass "hidden file denied ($CODE2)" || fail "hidden file → $CODE2"

echo "== PHP-FPM pool status =="
docker compose exec -T php-fpm sh -c 'ps aux | grep -c "[p]hp-fpm"' | xargs -I{} echo "  php-fpm processes: {}"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
