# پروژه: SSH Hardening

- `sshd_audit.py` را روی sshd_config واقعی ef-vm اجرا کنید
- `ssh-harden-lab.sh` را در ef-vm اجرا و audit را verify کنید
- `Match` block برای per-user policy بنویسید
- `rollback.sh` بنویسید

## معیار موفقیت
- همهٔ audit checks PASS
- سرویس بعد از hardening کار کند
- rollback بدون error برگردد
