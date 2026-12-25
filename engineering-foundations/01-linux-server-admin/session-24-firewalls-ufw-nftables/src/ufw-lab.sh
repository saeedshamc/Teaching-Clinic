#!/usr/bin/env bash
# UFW lab — RUN INSIDE ef-vm (needs root).
set -euo pipefail
apt-get install -y ufw >/dev/null 2>&1 || true

echo "== status =="
ufw status verbose

echo "== default policies =="
ufw default deny incoming
ufw default allow outgoing

echo "== allow rules =="
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'
ufw allow from 192.168.1.0/24 to any port 3306 comment 'MySQL internal only'

echo "== numbered list =="
ufw status numbered

echo "== rate limit SSH =="
ufw limit 22/tcp

echo "== enable (WARNING: locks down — test in VM!) =="
# ufw --force enable   # uncomment in VM only
echo "(not enabling — uncomment in ef-vm to test)"
ufw status
