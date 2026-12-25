#!/usr/bin/env bash
# certbot lab — inside ef-vm. Uses --self-signed for testing (no real domain).
set -euo pipefail

echo "== install certbot =="
apt-get install -y certbot python3-certbot-nginx >/dev/null 2>&1 || true
certbot --version

echo "== self-signed cert for testing =="
# (real Let's Encrypt needs a real domain pointing to this server)
mkdir -p /etc/letsencrypt/live/test.local
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/letsencrypt/live/test.local/privkey.pem \
  -out /etc/letsencrypt/live/test.local/fullchain.pem \
  -subj "/CN=test.local" 2>/dev/null

echo "== verify cert =="
openssl x509 -in /etc/letsencrypt/live/test.local/fullchain.pem -noout -subject -dates

echo "== TLS check on nginx-tls.conf =="
python3 /workspace/tls_check.py /workspace/nginx-tls.conf

echo "== real certbot command (for reference) =="
echo "certbot --nginx -d yourdomain.com --agree-tos -m you@email.com"
echo "certbot renew --dry-run"
echo "CERTBOT LAB DONE"
