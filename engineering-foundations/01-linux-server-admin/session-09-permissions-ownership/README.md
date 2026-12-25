# جلسهٔ ۹ — File Permissions و Ownership

## اهداف یادگیری
- مدل permission لینوکس: owner/group/other × read/write/execute
- chmod عددی و symbolic
- chown/chgrp، umask
- چرا execute روی directory «enter» دارد

## پیش‌نیازها
- جلسهٔ ۸ (users/groups)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — مدل سه‌گانه

هر فایل سه دستهٔ کاربر دارد: **owner** (u)، **group** (g)، **other** (o). هرکدام سه bit: **r**=4، **w**=2، **x**=1.

```
-rwxr-x---  →  owner:rwx(7) group:r-x(5) other:---(0) = 750
```

## مبحث ۲ — chmod عددی

```bash
chmod 600 secret.txt   # rw------- فقط owner
chmod 644 public.txt   # rw-r--r--
chmod 755 script.sh    # rwxr-xr-x — executable برای همه
chmod 700 private_dir  # rwx------
chmod -R 755 dir/      # recursive
```

## مبحث ۳ — chmod symbolic

```bash
chmod u+x file      # +execute برای owner
chmod g-w file      # -write برای group
chmod o=r file      # other = فقط read (= set exact)
chmod a+r file      # all +read
chmod u=rw,g=r,o= file
```

## مبحث ۴ — chown/chgrp و umask

```bash
chown alice file        # تغییر owner
chown alice:devteam f   # owner + group
chgrp devteam file      # فقط group
umask                   # mask پیش‌فرض (022 → files 644, dirs 755)
umask 027               # restrictive‌تر
```

## مبحث ۵ — execute روی directory

- `x` روی directory = ability to **enter** (cd)
- `r` روی directory = ability to **list** (ls)
- `w` روی directory = ability to **create/delete** entries

directory با `r` بدون `x` → می‌توانید نام فایل‌ها را ببینید ولی نه محتوایشان را.

## کد
- `src/perm-lab.sh` — demochmod/chown روی فایل‌های موقت
- `src/permcheck.py` + `test_permcheck.py` — مدل permission در Python با pytest (۴ تست پاس)

**توجه:** روی Windows/Git Bash، `chmod` واقعی روی NTFS کار نمی‌کند — برای lab واقعی داخل ef-lab اجرا کنید. `permcheck.py` منطق را مستقل از OS تست می‌کند.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `Permission denied` روی execute | فایل executable نیست | `chmod +x` |
| directory list می‌شود ولی فایل باز نمی‌شود | r بدون x | `chmod +x dir` |
| script اجرا نمی‌شود | shebang یا CRLF | `#!/usr/bin/env bash` + `dos2unix` |
| chmod روی Windows بی‌اثر | NTFS ACL | داخل ef-lab تست کنید |

## بهترین Practices
- `600` برای keys/secrets، `644` برای public files، `750` برای dirs
- `umask 027` روی سرورهای multi-user
- `find . -perm -o+w` برای پیدا کردن world-writable files (security audit)

## جمع‌بندی

مدل permission و chmod را یاد گرفتید — امنیت فایل‌ها در sessionهای بعدی عمیق‌تر می‌شود.

**جلسهٔ بعدی:** session-10 — ACL و advanced permissions

## لینک‌های مرتبط
- `06-web-cyber-security` — file permission در security context
