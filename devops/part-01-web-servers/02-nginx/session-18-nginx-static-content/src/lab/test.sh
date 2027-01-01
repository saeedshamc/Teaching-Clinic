#!/usr/bin/env bash
# Session 18 — static content lab: root/alias/try_files/return/rewrite.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

BASE=http://127.0.0.1:18099

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "nginx up"

echo "== Static file via root =="
R=$(curl -s --max-time 5 "$BASE/index.html")
echo "$R" | grep -q "Welcome" && pass "index.html served" || fail "index: $R"

echo "== Directory → index =="
R=$(curl -s --max-time 5 "$BASE/")
echo "$R" | grep -q "Welcome" && pass "/ → index.html" || fail "dir index: $R"

echo "== alias: /static/style.css → html/static/style.css =="
R=$(curl -s --max-time 5 "$BASE/static/style.css")
echo "$R" | grep -q "font-family" && pass "alias works" || fail "alias: $R"

echo "== alias: /files/doc.txt =="
R=$(curl -s --max-time 5 "$BASE/files/doc.txt")
echo "$R" | grep -q "static file" && pass "files alias works" || fail "files: $R"

echo "== expires header on /static/ =="
H=$(curl -sI --max-time 5 "$BASE/static/style.css" | grep -i "expires\|cache-control")
echo "  $H"
echo "$H" | grep -qi "expires\|cache-control" && pass "expires set" || fail "no expires"

echo "== try_files SPA fallback =="
R=$(curl -s --max-time 5 "$BASE/app/any/deep/route")
echo "$R" | grep -q "Welcome" && pass "SPA fallback to index.html" || fail "SPA: $R"

echo "== return 301 =="
CODE=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 5 "$BASE/old-page")
echo "  → $CODE"
echo "$CODE" | grep -q "301.*about.html" && pass "301 redirect" || fail "301: $CODE"

echo "== return 302 =="
CODE=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 5 "$BASE/temp-redirect")
echo "  → $CODE"
echo "$CODE" | grep -q "302" && pass "302 redirect" || fail "302: $CODE"

echo "== return 403/200 =="
C1=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE/forbidden")
C2=$(curl -s --max-time 5 "$BASE/health")
[ "$C1" = "403" ] && [ "$C2" = "ok" ] && pass "403 + 200 returns" || fail "returns: $C1/$C2"

echo "== rewrite permanent =="
CODE=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 5 "$BASE/legacy/about.html")
echo "  → $CODE"
echo "$CODE" | grep -q "301.*about.html" && pass "rewrite permanent" || fail "rewrite: $CODE"

echo "== autoindex off =="
# /static/ has index? No — request dir listing
CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE/files/")
echo "  → $CODE"
[ "$CODE" = "403" ] || [ "$CODE" = "404" ] && pass "no directory listing ($CODE)" || fail "autoindex: $CODE"

echo "== 404 for missing =="
CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE/nonexistent")
[ "$CODE" = "404" ] && pass "404 works" || fail "404: $CODE"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
