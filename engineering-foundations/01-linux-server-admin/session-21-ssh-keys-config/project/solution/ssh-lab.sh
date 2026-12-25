#!/usr/bin/env bash
# SSH lab — inside ef-vm (needs sshd running).
set -euo pipefail

echo "== generate lab key =="
ssh-keygen -t ed25519 -f /tmp/ef_ssh_key -N "" -C "ef-lab" -q

echo "== install sshd if missing =="
command -v sshd >/dev/null || { apt-get update -qq && apt-get install -y openssh-server; }

echo "== authorize own key =="
mkdir -p ~/.ssh && chmod 700 ~/.ssh
cat /tmp/ef_ssh_key.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys

echo "== start sshd =="
/usr/sbin/sshd 2>/dev/null || service ssh start 2>/dev/null || true
sleep 1

echo "== test key auth to localhost =="
ssh -i /tmp/ef_ssh_key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
    -o BatchMode=yes localhost 'echo SSH-KEY-AUTH-OK' 2>&1 | tail -3

echo "== fingerprints =="
ssh-keygen -lf /tmp/ef_ssh_key.pub
