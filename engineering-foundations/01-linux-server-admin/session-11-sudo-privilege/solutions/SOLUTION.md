# راه‌حل تمرین‌های جلسهٔ ۱۱

## آسان
```bash
cd src && python sudo-parse.py < sudoers-lab.conf
# sudo-lab در ef-lab:
bash /workspace/sudo-lab.sh
```

## متوسط
```bash
# /etc/sudoers.d/status-only
deploy ALL=(root) NOPASSWD: /bin/systemctl status *, /bin/systemctl is-active *
```
`journalctl _COMM=sudo --since today` → COMMAND=/usr/bin/...

## سخت
`sudo-audit.sh`:
```bash
#!/usr/bin/env bash
grep -r "NOPASSWD" /etc/sudoers /etc/sudoers.d/ 2>/dev/null
```
Deny dangerous:
```bash
%sudo ALL=(ALL) ALL, !/bin/rm -rf /*, !/usr/bin/passwd root
```
