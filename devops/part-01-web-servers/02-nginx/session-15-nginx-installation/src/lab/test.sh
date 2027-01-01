#!/usr/bin/env bash
# Session 15 — verify nginx installed from repo and from source.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Build repo-based image =="
docker build -f Dockerfile.repo -t sess15-repo . >/dev/null
pass "repo image built"

echo "== Build source-based image =="
docker build -f Dockerfile.source -t sess15-source . >/dev/null
pass "source image built"

echo "== nginx -v inside both =="
V1=$(docker run --rm sess15-repo nginx -v 2>&1)
V2=$(docker run --rm sess15-source nginx -v 2>&1)
echo "  repo:    $V1"
echo "  source:  $V2"
echo "$V1" | grep -q "nginx version" && pass "repo nginx -v"
echo "$V2" | grep -q "nginx version" && pass "source nginx -v"

echo "== nginx -V configure args (source) =="
CV=$(docker run --rm sess15-source nginx -V 2>&1)
echo "$CV" | grep -o "\-\-with-[a-z_0-9]*" | sort -u | head -8
echo "$CV" | grep -q "with-http_ssl_module" && pass "SSL module compiled"
echo "$CV" | grep -q "with-compat" && pass "--with-compat present (dynamic modules ready)"

echo "== Live request test =="
docker rm -f s15-repo s15-src >/dev/null 2>&1 || true
docker run -d --name s15-repo -p 127.0.0.1:18095:8080 sess15-repo >/dev/null
docker run -d --name s15-src  -p 127.0.0.1:18096:8080 sess15-source >/dev/null
sleep 3
R1=$(curl -s --max-time 5 http://127.0.0.1:18095/)
R2=$(curl -s --max-time 5 http://127.0.0.1:18096/)
echo "  repo:   $R1"
echo "  source: $R2"
[ "$R1" = "repo-nginx" ] && pass "repo serves requests" || fail "repo: $R1"
[ "$R2" = "source-nginx" ] && pass "source serves requests" || fail "source: $R2"

echo "== Cleanup =="
docker rm -f s15-repo s15-src >/dev/null 2>&1 || true
pass "done"
