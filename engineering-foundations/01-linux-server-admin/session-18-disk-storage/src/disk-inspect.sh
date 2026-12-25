#!/usr/bin/env bash
# Disk/storage inspection — read-only, safe anywhere.
set -u
echo "== filesystems =="
df -hT | grep -v tmpfs
echo
echo "== inode usage =="
df -i | grep -v tmpfs
echo
echo "== block devices =="
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT 2>/dev/null || true
echo
echo "== top-level sizes =="
du -sh /* 2>/dev/null | sort -rh | head -12
echo
echo "== biggest dirs in /var =="
du -sh /var/* 2>/dev/null | sort -rh | head -8
echo
echo "== biggest files (>100M in /var/log) =="
find /var/log -type f -size +100M -exec ls -lh {} \; 2>/dev/null | head -10
