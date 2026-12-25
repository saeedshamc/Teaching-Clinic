# راه‌حل تمرین‌های جلسهٔ ۱۴

## آسان
```bash
cd src && python -m pytest test_cronexpr.py -v   # 7 passed
# ef-vm:
bash /workspace/timer-lab.sh
systemctl list-timers --all
```

## متوسط
```python
from cronexpr import next_run
from datetime import datetime
print(next_run('0 9 * * mon-fri', after=datetime(2026,1,3,10,0)))
# → next weekday 09:00
```
crontab job:
```
* * * * * echo "$(date)" >> /tmp/cron-test.log
```

## سخت
```bash
# system level (ef-vm with sudo):
cp /tmp/ef-heartbeat.{timer,service} /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now ef-heartbeat.timer
systemctl list-timers ef-heartbeat.timer
# user level: same files in ~/.config/systemd/user/ + loginctl enable-linger
```
`@daily` → `0 0 * * *`, `@hourly` → `0 * * * *`, `@reboot` → special-case in code.
