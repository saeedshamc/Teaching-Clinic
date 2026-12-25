# تمرین‌های جلسهٔ ۲۳

## آسان
۱. `tunnel-demo.sh` را اجرا و ۳ نوع tunnel را توضیح دهید.
۲. `jump-ssh-config` را با `ssh -G internal-db` تست کنید.

## متوسط
۳. fail2ban را در ef-vm نصب و jail.local را apply کنید — `fail2ban-client status sshd` را ببینید.
۴. یک local tunnel بسازید: `ssh -L 8080:localhost:22 localhost` و تست کنید.

## سخت
۵. یک systemd unit برای autossh بنویسید که tunnel را always-on نگه دارد.
۶. `sshd-match-tunnel.conf` را طوری تنظیم کنید که فقط IPهای `10.0.0.0/8` بتوانند tunnel بسازند.
