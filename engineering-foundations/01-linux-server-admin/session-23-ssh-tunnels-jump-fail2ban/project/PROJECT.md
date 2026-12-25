# پروژه: Secure Remote Access

- fail2ban را در ef-vm نصب و jail را verify کنید
- یک SSH tunnel (local forward) بسازید و تست کنید
- `jump-ssh-config` را با ProxyJump واقعی یا simulated تنظیم کنید
- یک systemd unit برای persistent tunnel بنویسید

## معیار موفقیت
- fail2ban-client status sshd کار کند
- tunnel establish و data pass شود
- systemd unit برای autossh فعال باشد
