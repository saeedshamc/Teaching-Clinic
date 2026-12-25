#!/usr/bin/env bash
# ACL lab — RUN INSIDE ef-lab (needs root + acl package).
set -euo pipefail
apt-get install -y acl >/dev/null 2>&1 || true
cd "$(mktemp -d)"

echo "shared" > report.txt
chown root:devteam report.txt 2>/dev/null || chown root report.txt

echo "== set ACL: alice rw, bob r =="
# (inside ef-lab after user-lab.sh: alice, bob exist)
setfacl -m u:alice:rw,u:bob:r report.txt 2>/dev/null || \
  echo "users not found — run session-08 user-lab.sh first"

echo "== default ACL on dir (inherits to new files) =="
mkdir -p shared_dir
setfacl -m u:alice:rwx shared_dir 2>/dev/null || true
setfacl -d -m u:alice:rwx shared_dir 2>/dev/null || true

echo "== inspect =="
getfacl report.txt 2>/dev/null || ls -l report.txt
echo "---"
getfacl shared_dir 2>/dev/null | head -15 || ls -ld shared_dir

echo "== effective rights check =="
# namei -l shows ACL-aware path resolution
namei -l report.txt 2>/dev/null || true
