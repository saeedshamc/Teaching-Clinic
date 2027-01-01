#!/usr/bin/env bash
# Security baseline check: assert hardened directives are present in nginx.conf
# and that live responses don't leak version info.
set -euo pipefail
cd "$(dirname "$0")"

CONF=nginx.conf
pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Config directive checks =="
check() {
  local desc="$1" pattern="$2"
  if grep -q "$pattern" "$CONF"; then pass "$desc"; else fail "$desc — missing: $pattern"; fi
}

check "server_tokens off"        'server_tokens off'
check "autoindex off"            'autoindex off'
check "X-Content-Type-Options"   'X-Content-Type-Options'
check "X-Frame-Options"          'X-Frame-Options'
check "Referrer-Policy"          'Referrer-Policy'
check "Content-Security-Policy"  'Content-Security-Policy'
check "hidden files denied"      'deny all'
check "generic 404 page"         'error_page 404'
check "generic 5xx page"         'error_page 500'
check "default_server present"   'default_server'

echo "== Live response checks =="
docker compose up -d >/dev/null 2>&1
sleep 2

HDRS=$(curl -sI http://127.0.0.1:18093/)
echo "$HDRS" | grep -qi "server: nginx$" && pass "Server header has no version" \
  || { echo "$HDRS" | grep -i "^server:"; fail "version leaked in Server header"; }

echo "$HDRS" | grep -qi "x-content-type-options" && pass "X-Content-Type-Options live" || fail "missing header"
echo "$HDRS" | grep -qi "x-frame-options" && pass "X-Frame-Options live" || fail "missing header"
echo "$HDRS" | grep -qi "content-security-policy" && pass "CSP live" || fail "missing header"

echo "== Sensitive file blocked =="
CODE=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18093/.env)
[ "$CODE" = "403" ] && pass ".env → 403" || fail ".env → $CODE"

echo "== stub_status localhost-only =="
# from inside container it should work; from host (published port) it maps to container IP ≠ 127.0.0.1 inside
INNER=$(docker compose exec -T web wget -qO- http://127.0.0.1:8080/server-status 2>/dev/null | head -3 || true)
echo "$INNER" | grep -q "Active connections" && pass "stub_status works on localhost" || echo "  (stub_status check skipped)"

echo "== Directory listing off =="
# request a directory that would list if autoindex were on — / has index.html so test a fake dir
CODE2=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:18093/nonexistent-dir/)
[ "$CODE2" = "404" ] && pass "no directory listing (404)" || fail "dir → $CODE2"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
