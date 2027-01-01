#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

PORT=18092
echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "nginx up"

echo "== name-based vhost: site-a.test =="
R=$(curl -s --resolve site-a.test:$PORT:127.0.0.1 "http://site-a.test:$PORT/" --max-time 5)
echo "  → $R"
[ "$R" = "site-a" ] && pass "site-a matched" || fail "site-a got: $R"

echo "== name-based vhost: site-b.test =="
R=$(curl -s --resolve site-b.test:$PORT:127.0.0.1 "http://site-b.test:$PORT/" --max-time 5)
echo "  → $R"
[ "$R" = "site-b" ] && pass "site-b matched" || fail "site-b got: $R"

echo "== www alias on site-a =="
R=$(curl -s --resolve www.site-a.test:$PORT:127.0.0.1 "http://www.site-a.test:$PORT/" --max-time 5)
echo "  → $R"
[ "$R" = "site-a" ] && pass "www.site-a.test → site-a" || fail "www got: $R"

echo "== wildcard: app.wild.test =="
R=$(curl -s --resolve app.wild.test:$PORT:127.0.0.1 "http://app.wild.test:$PORT/" --max-time 5)
echo "  → $R"
[ "$R" = "wildcard" ] && pass "wildcard matched" || fail "wildcard got: $R"

echo "== unknown host → default_server =="
R=$(curl -s --resolve unknown.test:$PORT:127.0.0.1 "http://unknown.test:$PORT/" --max-time 5)
echo "  → $R"
[ "$R" = "default-server" ] && pass "default_server caught it" || fail "default got: $R"

echo "== same IP, different Host headers =="
R1=$(curl -s -H "Host: site-a.test" http://127.0.0.1:$PORT/)
R2=$(curl -s -H "Host: site-b.test" http://127.0.0.1:$PORT/)
echo "  site-a→$R1  site-b→$R2"
[ "$R1" = "site-a" ] && [ "$R2" = "site-b" ] && pass "Host header routing works" || fail "host routing"

echo "== access log recorded requests =="
LOGS=$(docker compose logs web 2>&1)
REQ_COUNT=$(echo "$LOGS" | grep -c '"GET /' || true)
echo "  → $REQ_COUNT GET / entries in access log"
[ "$REQ_COUNT" -ge 5 ] && pass "access log has request entries" || fail "access log missing entries"
echo "$LOGS" | grep '"GET /' | tail -1

echo "== error log exists and is readable =="
docker compose logs web 2>&1 | grep -qi "error\|notice" && pass "nginx logs flowing" || echo "  (no errors — normal)"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
