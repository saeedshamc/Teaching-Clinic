# تمرین‌های جلسهٔ ۱۵

## آسان
۱. `pytest test_validate_unit.py` را اجرا کنید.
۲. `python validate_unit.py ef-heartbeat.service` را اجرا کنید.

## متوسط
۳. `systemctl-lab.sh` را داخل ef-vm اجرا کنید و journalctl را ببینید.
۴. unit را با `Type=oneshot` تغییر دهید و تفاوت lifecycle را توضیح دهید.

## سخت
۵. `validate_unit.py` را گسترش دهید تا `ExecStartPre`/`ExecStartPost` و `EnvironmentFile` را هم چک کند.
۶. یک unit با dependency بنویسید: `After=network-online.target` و `Wants=network-online.target` — تفاوت After/Wants/Requires را توضیح دهید.
