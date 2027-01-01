#!/usr/bin/env bash
# Session 01 — environment verification + first safe container.
# Run from repo root or this directory: ./check-env.sh
set -euo pipefail

ok()  { printf '  \033[32m✓\033[0m %s\n' "$1"; }
warn(){ printf '  \033[33m!\033[0m %s\n' "$1"; }
fail(){ printf '  \033[31m✗\033[0m %s\n' "$1"; }

echo "== Core tools =="
for tool in git docker curl openssl jq; do
  if command -v "$tool" >/dev/null 2>&1; then
    ok "$tool: $("$tool" --version 2>&1 | head -1)"
  else
    warn "$tool: NOT FOUND (install it — see README)"
  fi
done

for tool in wrk k6 hey mkcert testssl.sh; do
  if command -v "$tool" >/dev/null 2>&1; then
    ok "$tool: $("$tool" --version 2>&1 | head -1 || echo present)"
  else
    warn "$tool: not installed (optional until its session)"
  fi
done

echo "== Docker daemon =="
if docker info >/dev/null 2>&1; then
  ok "docker daemon: $(docker version --format '{{.Server.Version}}' 2>/dev/null || echo up)"
else
  fail "docker daemon not reachable — start Docker Desktop/Engine first"
  exit 1
fi

echo "== First safe container (localhost-only) =="
PWDW=$(pwd -W 2>/dev/null || pwd)
CONF="$PWDW/s1-nginx.conf"
cat > "$CONF" <<'EOF'
server {
  listen 8080;
  location / { return 200 "hello from nginx\n"; }
}
EOF

docker rm -f s1-nginx >/dev/null 2>&1 || true
docker run -d --name s1-nginx -p 127.0.0.1:18080:8080 \
  -v "$CONF":/etc/nginx/conf.d/default.conf:ro \
  nginx:alpine >/dev/null

BODY=""
for i in 1 2 3 4 5; do
  sleep 1
  BODY=$(curl -sS --max-time 5 http://127.0.0.1:18080/ 2>/dev/null || true)
  [ -n "$BODY" ] && break
done
echo "  response: $BODY"
[ "$BODY" = "hello from nginx" ] && ok "container serves HTTP" || fail "unexpected body"
rm -f "$CONF"

echo "== Safety check: port bound to localhost only =="
BIND=$(docker port s1-nginx 8080)
echo "  docker port mapping: $BIND"
case "$BIND" in
  127.0.0.1:*|::1:*) ok "bound to loopback" ;;
  *) fail "NOT bound to loopback — fix the -p flag" ;;
esac

docker rm -f s1-nginx >/dev/null
echo "== Done. Lab container removed. =="
