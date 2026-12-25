#!/usr/bin/env bash
# Read-only inspection of users/groups — safe anywhere.
set -u
echo "== /etc/passwd format: name:x:uid:gid:gecos:home:shell =="
head -5 /etc/passwd
echo
echo "== users with login shells =="
grep -v '/nologin\|/false' /etc/passwd | cut -d: -f1,3,6,7
echo
echo "== groups =="
head -10 /etc/group
