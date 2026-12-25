#!/usr/bin/env bash
# Read-only filesystem inspection
set -u
echo "== block devices =="; lsblk
echo "== mounts =="; findmnt -t ext4,xfs,tmpfs,overlay | head -15
echo "== disk usage =="; df -h | grep -v tmpfs
echo "== inode usage =="; df -i / | tail -1
echo "== top dirs by size (/ limited depth) =="
du -sh /* 2>/dev/null | sort -rh | head -10
