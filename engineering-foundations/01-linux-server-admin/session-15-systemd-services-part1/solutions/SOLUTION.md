# راه‌حل تمرین‌های جلسهٔ ۱۵

## آسان
```bash
cd src && python -m pytest test_validate_unit.py -v   # 4 passed
python validate_unit.py ef-heartbeat.service          # UNIT OK
```

## متوسط
`systemctl-lab.sh` در ef-vm — باید `/tmp/ef-heartbeat.log` پر شود و `journalctl -u` لاگ نشان دهد.
`Type=oneshot` → برای jobهایی که یک‌بار اجرا و تمام می‌شوند (backup, cleanup) — `RemainAfterExit=yes` برای state ماندگار.

## سخت
validate_unit.py گسترش‌یافته: چک `ExecStartPre`, `ExecStartPost`, `EnvironmentFile=-/path` (dash = optional).
Dependencies:
- `After=` فقط ordering — بدون آن‌ها start نمی‌شود ولی fail نمی‌کند
- `Wants=` weak dependency — اگر نبود، باز start می‌شود
- `Requires=` strong — اگر نبود، این unit fail می‌شود
