#!/usr/bin/env bash
# SSH hardening lab — RUN INSIDE ef-vm with sshd installed.
# WARNING: test in VM only — wrong config can lock you out.
set -euo pipefail

echo "== backup current config =="
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak.$(date +%s)

echo "== install hardened config =="
sudo cp /workspace/sshd_config_hardened /etc/ssh/sshd_config
sudo sshd -t   # syntax check — MUST pass before reload

echo "== effective config check =="
sudo sshd -T | grep -E 'passwordauthentication|permitrootlogin|maxauthtries|x11forwarding' || true

echo "== reload (keeps existing connections) =="
sudo systemctl reload ssh 2>/dev/null || sudo systemctl reload sshd 2>/dev/null || sudo service ssh reload

echo "== audit =="
python3 /workspace/sshd_audit.py /etc/ssh/sshd_config

echo "== test login from another shell =="
echo "Try: ssh -p 2222 user@localhost  (should use key only)"
echo "HARDEN LAB DONE — restore with: sudo cp /etc/ssh/sshd_config.bak.* /etc/ssh/sshd_config"
