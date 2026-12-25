#!/usr/bin/env bash
# Backup lab — inside ef-vm.
set -euo pipefail

echo "== create test data =="
mkdir -p /tmp/backup-src
for i in $(seq 1 10); do echo "file $i content" > /tmp/backup-src/file-$i.txt; done

echo "== backup with rsync =="
mkdir -p /tmp/backup-dst
rsync -av --delete /tmp/backup-src/ /tmp/backup-dst/

echo "== modify source, re-sync =="
echo "modified" > /tmp/backup-src/file-1.txt
rm /tmp/backup-src/file-10.txt
rsync -av --delete /tmp/backup-src/ /tmp/backup-dst/

echo "== verify =="
diff -r /tmp/backup-src /tmp/backup-dst && echo "IN SYNC"
ls /tmp/backup-dst | wc -l

echo "== tar.gz backup =="
tar -czf /tmp/backup-$(date +%Y%m%d).tar.gz -C /tmp backup-src
ls -lh /tmp/backup-*.tar.gz

echo "== restore test =="
mkdir -p /tmp/restore-test
tar -xzf /tmp/backup-*.tar.gz -C /tmp/restore-test
diff -r /tmp/backup-src /tmp/restore-test/backup-src && echo "RESTORE OK"
