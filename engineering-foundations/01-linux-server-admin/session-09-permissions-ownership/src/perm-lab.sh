#!/usr/bin/env bash
# Permission lab — works on any POSIX-ish shell (ef-lab recommended).
set -euo pipefail
cd "$(mktemp -d)"

echo "== create files =="
echo "secret" > secret.txt
echo "public" > public.txt
mkdir data && echo "db" > data/db.txt

echo "== default permissions (umask) =="
umask
ls -l secret.txt public.txt data/db.txt

echo "== chmod numeric =="
chmod 600 secret.txt    # rw------- owner only
chmod 644 public.txt    # rw-r--r--
chmod 750 data          # rwxr-x---
ls -l secret.txt public.txt data

echo "== chmod symbolic =="
chmod u+x public.txt    # add execute for owner
chmod o-r public.txt    # remove read for others
chmod a+r secret.txt    # add read for all
ls -l secret.txt public.txt

echo "== chown/chgrp (needs matching user in lab) =="
# In ef-lab: chown alice:devteam secret.txt
# Here we demo chgrp to own group:
chgrp "$(id -gn)" secret.txt 2>/dev/null || true
ls -l secret.txt

echo "== permission check simulation =="
check_perm() { # file mode user group -> simulate
  local f=$1 mode=$2 who=$3
  local o=${mode:1:1} g=${mode:2:1} w=${mode:3:1}
  case "$who" in owner) echo "${o/r/-}" ;; group) echo "${g/r/-}" ;; other) echo "${w/r/-}" ;; esac
}
# manual verification below in test script
