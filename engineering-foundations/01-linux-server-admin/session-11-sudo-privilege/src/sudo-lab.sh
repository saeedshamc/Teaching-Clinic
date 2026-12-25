#!/usr/bin/env bash
# Sudo lab — RUN INSIDE ef-lab with root.
set -euo pipefail

echo "== whoami / sudo availability =="
command -v sudo || { apt-get update && apt-get install -y sudo; }
sudo -V | head -2

echo "== current sudo rights =="
sudo -l 2>&1 || true

echo "== install lab sudoers =="
cat > /etc/sudoers.d/ef-lab <<'SUDOERS'
# lab-only entries — THROWAWAY passwords, never use in prod
root ALL=(ALL:ALL) ALL
SUDOERS
chmod 440 /etc/sudoers.d/ef-lab
visudo -c -f /etc/sudoers.d/ef-lab

echo "== test NOPASSWD limited sudo =="
cat >> /etc/sudoers.d/ef-lab <<'SUDOERS'
# nobody ALL=(root) NOPASSWD: /bin/ls /root
SUDOERS
# (create nobody test only if user exists)
id nobody >/dev/null 2>&1 && echo "nobody exists" || true

echo "== sudo log =="
tail -5 /var/log/sudo.log 2>/dev/null || echo "no sudo.log yet"

echo "SUDO LAB DONE"
