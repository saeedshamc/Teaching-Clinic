# راه‌حل تمرین‌های جلسهٔ ۲۹

## آسان
```bash
cd src && bash test_backup.sh   # ALL BACKUP TESTS PASSED
SNAP=$(ls snapshots/snapshot-*.tar.gz | head -1)
./verify-backup.sh "$SNAP" <original_dir>
```

## متوسط
```bash
# ساخت فایل قدیمی برای تست prune
touch -d "20 days ago" dst/snapshots/snapshot-old.tar.gz
RETENTION_DAYS=14 ./backup.sh src dst
# snapshot-old.tar.gz حذف می‌شود
```

## سخت
```bash
# restic example
restic -r /backup/repo init
restic -r /backup/repo backup /var/www/app
restic -r /backup/repo snapshots
restic -r /backup/repo restore latest --target /tmp/restore
```
