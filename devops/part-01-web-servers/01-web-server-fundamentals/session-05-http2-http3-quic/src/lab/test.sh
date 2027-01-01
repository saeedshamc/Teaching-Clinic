#!/usr/bin/env bash
# Session 05 — HTTP/2 verification: module check + real h2 request.
set -euo pipefail
cd "$(dirname "$0")"
pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

echo "== Generate throwaway cert =="
mkdir -p certs
openssl req -x509 -newkey rsa:2048 -keyout certs/lab.key -out certs/lab.crt \
  -days 1 -nodes -subj "//CN=lab.test" -addext "subjectAltName=DNS:lab.test" >/dev/null 2>&1
pass "cert generated"

echo "== Start lab =="
docker compose up -d >/dev/null 2>&1
sleep 2
pass "containers up"

echo "== nginx built with http_v2 module =="
NGINX_V=$(docker compose exec -T nginx nginx -V 2>&1)
echo "$NGINX_V" | grep -q "http_v2" && pass "http_v2 module present" || fail "no http_v2"

echo "== Real HTTP/2 request (curlimages/curl) =="
HTTPVER=$(docker compose exec -T tester curl -sk --http2 \
  -o /dev/null -w '%{http_version}' https://nginx/)
echo "  http_version=$HTTPVER"
[ "$HTTPVER" = "2" ] && pass "served over HTTP/2" || fail "not h2: $HTTPVER"

echo "== ALPN proof: http_version=2 means ALPN negotiated h2 =="
pass "ALPN h2 confirmed by http_version=2"

echo "== Plain HTTP/1.1 still works =="
V1=$(docker compose exec -T tester curl -sk --http1.1 \
  -o /dev/null -w '%{http_version}' https://nginx/)
echo "  http1.1 version=$V1"
[ "$V1" = "1.1" ] && pass "HTTP/1.1 fallback works" || fail "h1.1: $V1"

echo "== HTTP/3 note =="
echo "  HTTP/3 needs nginx built with quiche — not in stable image. Unverified here."

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
rm -rf certs
pass "done"
