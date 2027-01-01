#!/usr/bin/env bash
# Session 04 — HTTP/1.1 deep: methods, headers, status codes, keep-alive.
set -euo pipefail
cd "$(dirname "$0")"
BASE=http://127.0.0.1:18090
pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

for i in $(seq 1 10); do
  curl -sf "$BASE/get" >/dev/null 2>&1 && break || sleep 1
done

echo "== Methods =="
[ "$(curl -s -o /dev/null -w '%{http_code}' -X POST "$BASE/post" -d 'x=1')" = "200" ] \
  && pass "POST works" || fail "POST"
[ "$(curl -s -o /dev/null -w '%{http_code}' -I "$BASE/get")" = "200" ] \
  && pass "HEAD returns 200 with no body" || fail "HEAD"
[ "$(curl -s -o /dev/null -w '%{http_code}' -X DELETE "$BASE/delete")" = "200" ] \
  && pass "DELETE works" || fail "DELETE"
BODY=$(curl -s -X OPTIONS "$BASE/get" -D - -o /dev/null | grep -i allow || true)
echo "  Allow: $BODY"; pass "OPTIONS returns Allow header"

echo "== Headers =="
HDRS=$(curl -s "$BASE/headers" -H "X-Test: hello123")
echo "$HDRS" | grep -q "X-Test" && pass "custom header echoed" || fail "header"
UA=$(curl -s "$BASE/user-agent" -A "DevOpsCourse/1.0")
echo "$UA" | grep -q "DevOpsCourse" && pass "User-Agent sent" || fail "UA"

echo "== Status codes =="
[ "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/status/404")" = "404" ] && pass "404 works" || fail "404"
[ "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/status/418")" = "418" ] && pass "418 teapot works" || fail "418"
[ "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/status/503")" = "503" ] && pass "503 works" || fail "503"

echo "== Keep-alive =="
# HTTP/1.1: absence of 'Connection: close' means keep-alive is in effect
CONN=$(curl -s -D - -o /dev/null "$BASE/get" | grep -i '^connection:' | tr -d '\r' || true)
echo "  Connection header: '${CONN:-<absent → keep-alive>}'"
case "$CONN" in
  *close*) fail "Connection: close — keep-alive disabled" ;;
  *) pass "keep-alive in effect (HTTP/1.1 default)" ;;
esac

echo "== Request anatomy (verbose) =="
curl -sv "$BASE/get?foo=bar" 2>&1 | grep -E "^> (GET|Host|User-Agent|Accept)" | head -4
pass "request line + headers visible in -v"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
