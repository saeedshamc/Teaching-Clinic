#!/usr/bin/env bash
# Session 07 — PKI lab: root CA → server cert → chain verify → live TLS test.
set -euo pipefail
cd "$(dirname "$0")"

pass() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
fail() { printf '  \033[31m✗\033[0m %s\n' "$1"; exit 1; }

WORK=$(mktemp -d)/pki
mkdir -p "$WORK"
cd "$WORK"

echo "== 1. Root CA (self-signed) =="
openssl req -x509 -newkey rsa:4096 -keyout root.key -out root.crt \
  -days 3650 -nodes -subj "//CN=Lab Root CA" \
  -addext "basicConstraints=critical,CA:TRUE" \
  -addext "keyUsage=critical,keyCertSign,cRLSign" >/dev/null 2>&1
[ -f root.crt ] && pass "root CA created" || fail "root CA"

echo "== 2. Server key + CSR with SAN =="
openssl req -newkey rsa:2048 -keyout server.key -out server.csr \
  -nodes -subj "//CN=app.lab.test" \
  -addext "subjectAltName=DNS:app.lab.test,DNS:www.lab.test,IP:127.0.0.1" >/dev/null 2>&1
pass "CSR created with SAN"

echo "== 3. Sign server cert with CA =="
cat > ext.cnf <<'EOF'
basicConstraints=CA:FALSE
keyUsage=critical,digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:app.lab.test,DNS:www.lab.test,IP:127.0.0.1
EOF
openssl x509 -req -in server.csr -CA root.crt -CAkey root.key -CAcreateserial \
  -out server.crt -days 825 -extfile ext.cnf >/dev/null 2>&1
[ -f server.crt ] && pass "server cert signed" || fail "sign"

echo "== 4. Verify chain =="
# server.crt + root.crt as trust → verify
openssl verify -CAfile root.crt server.crt
pass "chain verifies against root CA"

echo "== 5. Check SAN =="
openssl x509 -in server.crt -noout -ext subjectAltName | grep -q "app.lab.test" \
  && pass "SAN contains app.lab.test" || fail "SAN missing"

echo "== 6. Live TLS test with nginx =="
mkdir -p certs
cp server.crt certs/lab.crt; cp server.key certs/lab.key
cat > nginx.conf <<'EOF'
server {
    listen 443 ssl;
    server_name app.lab.test;
    ssl_certificate     /etc/nginx/certs/lab.crt;
    ssl_certificate_key /etc/nginx/certs/lab.key;
    location / { return 200 "pki-ok\n"; }
}
EOF
cat > docker-compose.yml <<'EOF'
services:
  nginx:
    image: nginx:alpine
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
      - ./certs:/etc/nginx/certs:ro
    ports: ["127.0.0.1:18444:443"]
  tester:
    image: curlimages/curl:latest
    depends_on: [nginx]
    volumes:
      - ./cacert.pem:/lab/cacert.pem:ro
    entrypoint: ["sleep", "infinity"]
EOF
cp root.crt cacert.pem   # must exist before `compose up` creates the bind mount
docker compose up -d >/dev/null 2>&1
sleep 2

echo "-- verify against our CA (OpenSSL curl inside container) --"
# Host curl uses Schannel (ignores --cacert) — test with curlimages/curl instead.
# --connect-to maps app.lab.test:443 → nginx:443 via Docker DNS.
BODY=$(MSYS_NO_PATHCONV=1 docker compose exec -T tester curl -sS --cacert /lab/cacert.pem \
  --connect-to app.lab.test:443:nginx:443 \
  https://app.lab.test/ --max-time 5)
echo "  $BODY"
[ "$BODY" = "pki-ok" ] && pass "TLS verified against private CA" || fail "TLS verify"

echo "-- untrusted CA should fail --"
if MSYS_NO_PATHCONV=1 docker compose exec -T tester curl -sS \
    --connect-to app.lab.test:443:nginx:443 \
    https://app.lab.test/ --max-time 5 >/dev/null 2>&1; then
  fail "curl succeeded without CA — should have failed"
else
  pass "correctly rejected without CA trust"
fi

echo "== Cleanup =="
docker compose down -v >/dev/null 2>&1 || true
pass "done — lab dir: $WORK"
