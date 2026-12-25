# جلسهٔ ۱۷ — journald و Log Rotation

## اهداف یادیری
- journald: structured logging، journalctl queries
- logrotate: rotation، compression، postrotate hooks
- Syslog identifiers و facility/priority

## پیش‌نیازها
- جلسهٔ ۱۵ (systemd)

## مدت پیشنهادی: ۵۵ دقیقه

## مبحث ۱ — journald

systemd journal — structured binary log:

```bash
journalctl                    # همه
journalctl -u nginx           # unit خاص
journalctl -u nginx -f        # follow (مثل tail -f)
journalctl --since "1 hour ago"
journalctl --until "2026-12-25"
journalctl -p err             # priority error+
journalctl _COMM=nginx        # filter by executable
journalctl -b                 # فقط boot فعلی
journalctl --disk-usage       # space
du -sh /var/log/journal       # actual size
```

Priority: emerg(0) → alert(1) → crit(2) → err(3) → warning(4) → notice(5) → info(6) → debug(7).

## مبحث ۲ — journalctl filters

```bash
journalctl -u ef-app --since today --no-pager
journalctl _SYSTEMD_UNIT=ef-app.service PRIORITY=3
journalctl --grep="error|fail" -i
journalctl --output=json-pretty   # machine-readable
```

## مبحث ۳ — logrotate

`/etc/logrotate.d/<app>`:

```conf
/var/log/ef-app/*.log {
    daily              # rotate daily
    rotate 14          # keep 14 files
    compress           # gzip after rotation
    delaycompress      # newest rotated stays uncompressed
    missingok          # no error if missing
    notifempty         # skip if empty
    create 0640 app adm
    postrotate         # after rotation — app should reopen logs
        systemctl reload ef-app || true
    endscript
}
```

```bash
logrotate -d /etc/logrotate.conf    # debug/dry-run
logrotate -f /etc/logrotate.d/ef-app # force now
cat /etc/logrotate.conf              # main config — includes /etc/logrotate.d/*
```

## مبحث ۴ — reload بعد از rotation؟

اگر app فایل log را باز نگه دارد، بعد از rename فایل قدیمی به `.1`، app هنوز به inode قدیمی می‌نویسد → دیسک پر می‌شود. `postrotate` به app سیگنال reload/reopen می‌دهد.

## کد
- `src/app.logrotate` — sample config کامل
- `src/journal_parse.py` + tests — parser برای syslog/journal format (۴ تست پاس)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| journal خیلی بزرگ | persistent logging | `journalctl --vacuum-size=500M` |
| logrotate اجرا نشد | cron/systemd timer نیست | `systemctl status logrotate.timer` |
| دیسک پر با .log.1 | postrotate reload نکرد | app را reload کنید یا copytruncate |
| لاگ duplicate | هم syslog هم journald | یک destination انتخاب کنید |

## بهترین Practices
- `StandardOutput=journal` در unitها → همه‌چیز در journal
- برای appهای قدیمی که log file می‌خواهند → logrotate + postrotate
- `journalctl --vacuum-time=7d` برای size control
- `copytruncate` فقط وقتی reload ممکن نیست (data loss risk کمتر ولی نه صفر)

## جمع‌بندی

journald و logrotate را پوشش دادید — logging strategy برای production.

**جلسهٔ بعدی:** session-18 — disk و storage

## لینک‌های مرتبط
- `01-linux-server-admin/session-16` — systemd hardening + journal integration
