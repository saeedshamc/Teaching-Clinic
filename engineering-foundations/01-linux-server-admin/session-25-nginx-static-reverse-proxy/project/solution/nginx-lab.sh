#!/usr/bin/env bash
# Nginx lab — RUN INSIDE ef-vm (needs nginx + a backend on :8000).
set -euo pipefail

echo "== install nginx =="
apt-get install -y nginx >/dev/null 2>&1 || true

echo "== install site =="
sudo mkdir -p /var/www/ef-lab
sudo cp -r /workspace/site/* /var/www/ef-lab/
sudo cp /workspace/nginx-lab.conf /etc/nginx/sites-available/ef-lab
sudo ln -sf /etc/nginx/sites-available/ef-lab /etc/nginx/sites-enabled/ef-lab
sudo rm -f /etc/nginx/sites-enabled/default

echo "== fake backend on :8000 =="
# simple python http server as backend
python3 -m http.server 8000 --directory /tmp >/dev/null 2>&1 &
BACKEND_PID=$!
sleep 1

echo "== test config =="
nginx -t

echo "== reload =="
systemctl reload nginx 2>/dev/null || nginx -s reload
sleep 1

echo "== test =="
curl -s -o /dev/null -w "static: %{http_code}\n" http://localhost/
curl -s -o /dev/null -w "api proxy: %{http_code}\n" http://localhost/api/
curl -s -o /dev/null -w "404 page: %{http_code}\n" http://localhost/nonexistent

echo "== cleanup =="
kill $BACKEND_PID 2>/dev/null || true
echo "NGINX LAB DONE"
