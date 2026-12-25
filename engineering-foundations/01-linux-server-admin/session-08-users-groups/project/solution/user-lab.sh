#!/usr/bin/env bash
# User/group lab — RUN INSIDE ef-lab ONLY (needs root).
# Idempotent: safe to re-run.
set -euo pipefail

echo "== current user =="
id

echo "== create group =="
groupadd -f devteam

echo "== create users =="
id alice >/dev/null 2>&1 || useradd -m -s /bin/bash -G devteam alice
id bob   >/dev/null 2>&1 || useradd -m -s /bin/bash bob
id carol >/dev/null 2>&1 || useradd -m -s /bin/bash -G devteam carol

echo "== set passwords (lab-only throwaway) =="
echo 'alice:Passw0rd!'   | chpasswd
echo 'bob:Passw0rd!'     | chpasswd
echo 'carol:Passw0rd!'   | chpasswd

echo "== verify =="
for u in alice bob carol; do id "$u"; done
groups alice
groups carol

echo "== /etc/passwd entries =="
grep -E '^(alice|bob|carol):' /etc/passwd

echo "== /etc/group devteam =="
grep '^devteam:' /etc/group

echo "USER LAB DONE"
