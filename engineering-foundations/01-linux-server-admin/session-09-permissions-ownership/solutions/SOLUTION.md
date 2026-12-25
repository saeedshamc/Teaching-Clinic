# راه‌حل تمرین‌های جلسهٔ ۹

## آسان
```bash
cd src && python -m pytest test_permcheck.py -v   # 4 passed
# داخل ef-lab:
bash /workspace/perm-lab.sh && ls -l
```

## متوسط
```python
def can_access(mode, who, perm, is_dir=False):
    # if who=='other' and is_dir and 'x' in perm: needs x on every parent — simplified here
    return has_perm(mode, who, perm)
```
chmod tests: `touch f && chmod 600 f && ls -l f` → `-rw-------`

## سخت
`audit-perms.sh`:
```bash
#!/usr/bin/env bash
find "${1:-.}" -type f -perm -o+w -ls 2>/dev/null
find "${1:-.}" -type d -perm -o+w -ls 2>/dev/null
```
