#!/usr/bin/env bash
# Session 17 — location matching precedence lab.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "nginx up"

check() {
  local path="$1" expected="$2" desc="$3"
  local got
  got=$(curl -s --path-as-is --max-time 5 "http://127.0.0.1:18098$path")
  if [ "$got" = "$expected" ]; then
    pass "$desc → $got"
  else
    fail "$desc: expected '$expected', got '$got'"
  fi
}

echo "== Exact match beats everything =="
check "/exact"        "matched: exact ="        "location = /exact"
check "/exact/extra"  "matched: prefix /"       "=/exact does NOT match /exact/extra"

echo "== ^~ prefix bypasses regex =="
check "/api/users/123" "matched: prefix ^~ /api/" "^~ /api/ beats regex"
check "/api/test.jpg"  "matched: prefix ^~ /api/" "^~ /api/ beats ~* image regex"

echo "== regex matches when no ^~ =="
check "/users/42"      "matched: regex ~ users"   "regex ~ users"
check "/users/abc"     "matched: prefix /"        "regex \d+ doesn't match abc"
check "/Users/42"      "matched: prefix /"        "~ is case-sensitive — Users ≠ users"

echo "== case-insensitive regex =="
check "/pic.JPG"       "matched: regex ~* images" "~* matches .JPG"
check "/pic.jpg"       "matched: regex ~* images" "~* matches .jpg"
check "/files/pic.png" "matched: regex ~* images" "regex beats normal prefix /files/"

echo "== longest prefix fallback =="
check "/files/doc.txt" "matched: prefix /files/"  "longest prefix /files/"
check "/other"         "matched: prefix /"        "fallback to /"

echo "== Case sensitivity detail =="
R=$(curl -s --path-as-is --max-time 5 "http://127.0.0.1:18098/Users/42")
echo "  /Users/42 → $R"
[ "$R" = "matched: prefix /" ] && pass "~ is case-sensitive (Users≠users)" || echo "  (note: got $R)"

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done"
