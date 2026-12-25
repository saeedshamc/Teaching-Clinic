# جلسهٔ ۲۹ — Backups & Restore

## اهداف یادگیری
- چرا backup مهم است و قانون ۳-۲-۱ چیست
- استراتژی‌های backup: full / incremental / differential
- ابزارها: rsync، tar، restic/borg (معرفی)
- تست restore — مهم‌ترین بخش backup
- backup automation با cron/systemd timer

## پیش‌نیازها
- جلسه‌های ۱۴ (cron)، ۱۸ (disk)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — قانون ۳-۲-۱

- **۳** کپی از داده
- روی **۲** رسانهٔ مختلف
- یکی **off-site** (جای دیگر جغرافیایی)

Backup بدون restore تست‌شده = backup نیست.

## مبحث ۲ — انواع backup

| نوع | چه می‌گیرد | سرعت | فضا |
|---|---|---|---|
| Full | همه‌چیز | کند | زیاد |
| Incremental | فقط تغییرات از آخرین | سریع | کم |
| Differential | تغییرات از آخرین full | متوسط | متوسط |

برای VPS ساده: full snapshot روزانه + weekly off-site کپی کافی است.

## مبحث ۳ — ابزارها

- **rsync** — sync دایرکتوری‌ها، incremental، resume
- **tar + gzip** — snapshot یک‌باره
- **restic / borg** — dedup، encryption، incremental، snapshots — recommended برای جدی

## مبحث ۴ — پیاده‌سازی

`src/backup.sh` — اسکریپت idempotent:

```bash
./backup.sh /var/www/app /backup/app
# ۱. rsync → /backup/app/latest
# ۲. tar.gz snapshot با timestamp
# ۳. prune snapshotهای قدیمی‌تر از RETENTION_DAYS
# ۴. verify: diff -r latest با source
```

`src/verify-backup.sh` — restore به temp و diff:

```bash
./verify-backup.sh /backup/app/snapshots/snapshot-*.tar.gz /var/www/app
```

## مبحث ۵ — automation

```cron
# /etc/cron.d/backup — روزانه ساعت ۳ بامداد
0 3 * * * root /opt/scripts/backup.sh /var/www/app /backup/app >> /var/log/backup.log 2>&1
```

یا systemd timer (جلسهٔ ۱۴ را ببینید).

## مبحث ۶ — off-site

- `rsync` به VPS/ storage دیگر
- `rclone` برای S3-compatible (Backblaze B2، Wasabi)
- object storage: versioning روشن

## مبحث ۷ — تست restore (مهم‌ترین بخش)

هر سه‌ماه یک‌بار:
1. snapshot را به سرور/VM دیگر restore کنید
2. application را با آن بالا بیاورید
3. داده‌ها را verify کنید
4. زمان restore را ثبت کنید (RTO)

## کد
- `src/backup.sh` — rsync+tar+retention+verify (tested در Git Bash)
- `src/verify-backup.sh` — restore test
- `src/test_backup.sh` — end-to-end self-test ✅ PASSED

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| backup موفق ولی restore fail | داده خراب/partial | همیشه verify-backup اجرا کنید |
| دیسک backup پر | retention نامحدود | RETENTION_DAYS تنظیم کنید |
| permission denied در rsync | user اشتباه | sudo یا group مناسب |
| backup روی همان دیسک | fire/theft | قانون ۳-۲-۱ — حداقل یک کپی off-site |
| silent failure در cron | log نمی‌بینید | `>> log 2>&1` + alert |
| snapshot قفل‌شده روی NFS | lock فایل | `--exclude` برای lockها |

## بهترین Practices
- backup را خودکار و idempotent کنید
- همیشه restore را تست کنید (حداقل فصلی)
- رمزنگاری برای off-site (restic/borg پیش‌فرض encrypt می‌کند)
- لاگ backup را monitor کنید — failure باید alert بدهد
- metadata (چه زمانی، چه چیزی، چقدر طول کشید) را نگه دارید

## جمع‌بندی

backup.sh و verify-backup.sh را ساختید و تست end-to-end پاس شد. قانون ۳-۲-۱ را به‌خاطر بسپارید.

**جلسهٔ بعدی:** session-30 — Bash Scripting برای Deploy (پایان فاز ۲)

## لینک‌های مرتبط
- `dotnet/19-devops-cloud` — deployment pipelineها
- session-14 — cron برای automation
- session-18 — disk برای space planning
