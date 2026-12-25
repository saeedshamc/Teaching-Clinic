# تمرین‌های جلسهٔ ۲۱

## آسان
۱. `pytest test_sshkey_parse.py` را اجرا کنید.
۲. `ssh_config_sample` را با `ssh -G ef-vm` تست کنید (effective config).

## متوسط
۳. `ssh-lab.sh` را داخل ef-vm اجرا و SSH-KEY-AUTH-OK را ببینید.
۴. یک key با passphrase بسازید و ssh-agent را تست کنید.

## سخت
۵. `sshkey_parse.py` را گسترش دهید تا `command=` restriction را detect کند.
۶. یک `ssh-audit.sh` بنویسید که authorized_keys را برای weak key types (rsa <2048, dsa) اسکن کند.
