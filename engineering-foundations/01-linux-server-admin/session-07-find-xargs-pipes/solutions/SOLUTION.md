# راه‌حل تمرین‌های جلسهٔ ۷

## آسان
```bash
bash src/make-fixture.sh && bash src/find-drills.sh /tmp/ef-fixture
find /tmp/ef-fixture -name '*.log' -type f | wc -l   # 30
```

## متوسط
```bash
find /tmp/ef-fixture/old -name '*.tmp' -mtime +0 -ls
mkdir -p /tmp/ef-fixture/backups-copy
find /tmp/ef-fixture/backups -type f -print0 | xargs -0 -I{} cp {} /tmp/ef-fixture/backups-copy/
```

## سخت
```bash
#!/usr/bin/env bash
DRY=${1:---dry-run}
find /tmp/ef-fixture/logs -name '*.log' -mtime +7 -print0 | while IFS= read -r -d '' f; do
  [ "$DRY" = "--dry-run" ] && echo "would gzip: $f" || gzip "$f"
done
```
prune: `find . -name node_modules -prune -o -name '*.js' -print`
