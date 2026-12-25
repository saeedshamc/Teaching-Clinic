# راه‌حل تمرین‌های جلسهٔ ۱۷

## آسان
```bash
cd src && python -m pytest test_journal_parse.py -v   # 4 passed
# ef-vm:
journalctl -u ssh --no-pager | head -20 > sample.txt
python3 journal_parse.py < sample.txt   # یا import در python
```

## متوسط
```bash
sudo cp app.logrotate /etc/logrotate.d/ef-app
sudo logrotate -d /etc/logrotate.conf    # dry-run — "would rotate"
sudo logrotate -f /etc/logrotate.d/ef-app # force
journalctl --disk-usage
sudo journalctl --vacuum-size=100M
```

## سخت
ISO parse: `datetime.fromisoformat(ts)` برای `2026-12-25T10:00:01+00:00`.
JSON: `journalctl -o json` → هر خط یک JSON object با fields MESSAGE, _SYSTEMD_UNIT...
