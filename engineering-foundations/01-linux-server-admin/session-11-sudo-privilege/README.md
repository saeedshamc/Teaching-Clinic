# جلسهٔ ۱۱ — sudo و Privilege Escalation

## اهداف یادگیری
- sudo چیست و چرا به‌جای root login
- sudoers syntax و محدودسازی دسترسی
- `visudo`، `sudo -l`، sudo logging
- best practices امنیتی

## پیش‌نیازها
- جلسهٔ ۸ (users)، ۹ (permissions)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا sudo؟

- هر action با root لاگ می‌شود (چه کسی، چه زمانی، چه دستوری)
- می‌توانید دسترسی را محدود کنید (فقط بعضی commandها)
- timestamp caching: بعد از اولین sudo، ۱۵ دقیقه بدون پسورد

## مبحث ۲ — sudoers structure

```
user host=(runas_user:runas_group) tags: commands
```

```bash
# همه‌کاره
admin ALL=(ALL:ALL) ALL

# فقط restart nginx، بدون پسورد
deploy ALL=(root) NOPASSWD: /bin/systemctl restart nginx

# فقط چند command خاص
bob ALL=(ALL) /usr/bin/apt-get update, /usr/bin/tail /var/log/*

# forbid خطرناک حتی برای sudo group
%sudo ALL=(ALL) ALL, !/bin/su -, !/usr/bin/passwd root
```

## مبحث ۳ — ویرایش امن

```bash
visudo                 # edit /etc/sudoers با syntax check
visudo -c              # validate بدون edit
visudo -f /etc/sudoers.d/myconfig   # فایل جداگانه
```

**هرگز `/etc/sudoers` را مستقیم edit نکنید** — syntax error می‌تواند همه را lockout کند.

## مبحث ۴ — استفاده

```bash
sudo -l                 # چه commandهایی می‌توانید اجرا کنید
sudo -u alice cmd       # run as specific user
sudo -i                 # interactive root shell
sudo !!                 # repeat last command with sudo
sudo -E cmd             # preserve environment (محتاطانه)
```

## مبحث ۵ — logging

`/var/log/sudo.log` یا journal: `journalctl _COMM=sudo`. هر sudo command لاگ می‌شود.

## کد
- `src/sudoers-lab.conf` — مثال‌های کامنت‌شده برای lab
- `src/sudo-lab.sh` — نصب و تست داخل ef-lab (نیازمند root)
- `src/sudo-parse.py` — parser ساده برای sudoers (offline validation)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `user is not in sudoers` | user عضو sudo group نیست | `usermod -aG sudo user` |
| syntax error در sudoers | ویرایش دستی | `visudo -c` و `visudo -f` recovery |
| `sorry, you must have a tty` | requiretty | `Defaults !requiretty` یا ssh -t |
| NOPASSWD کار نمی‌کند | tag قبل از command نیست | `NOPASSWD:` را قبل از command بگذارید |

## بهترین Practices
- NOPASSWD فقط برای automationهای trusted
- wildcard `*` را محدود کنید (`/usr/bin/systemctl * nginx` نه `*`)
- `%sudo` group را audit کنید
- sudoers.d برای per-service configs

## جمع‌بندی

sudoers را کردید — least-privilege برای root access.

**جلسهٔ بعدی:** session-12 — package management (apt/dnf)

## لینک‌های مرتبط
- `dotnet/19-devops-cloud` — sudo در deployment context
