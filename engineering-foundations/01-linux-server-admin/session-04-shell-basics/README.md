# جلسهٔ ۴ — مبانی Shell و Command Line

## اهداف یادگیری
- کار با bash: navigation، redirection، pipes، quoting
- man pages و help
- job control و background processes
- prompt customization

## پیش‌نیازها
- جلسهٔ ۱–۳ (lab آماده)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا shell؟

Shell زبان برنامه‌نویسی واقعی سرور است: automation، scripting، debugging. هر command یک برنامه است که stdout/stderr می‌دهد.

## مبحث ۲ — navigation پایه

```bash
pwd                 # کجایم
ls -la              # محتوا با جزئیات (permissions, owner, size)
cd /var/log         # حرکت
cd -                # برگشت به پوشهٔ قبلی
cd ~                # home
cd ..               # بالا
```

## مبحث ۳ — man و help

```bash
man ls              # manual کامل
ls --help           # خلاصهٔ سریع
whatis grep         # یک‌خطی description
apropos network     # جستجوی man pages
```

## مبحث ۴ — Quoting (بسیار مهم)

```bash
name=world
echo "hello $name"    # متغیر expand می‌شود → hello world
echo 'hello $name'    # literal → hello $name
echo hello\ world     # escape space
echo "price: $5"      # $5 positional param — با " escape کنید
```

## مبحث ۵ — Redirection و Pipes

```bash
cmd > file        # stdout → file (بازنویسی)
cmd >> file       # append
cmd 2> err.log    # stderr → file
cmd &> all.log    # stdout+stderr
cmd | grep x      # pipe: خروجی cmd وارد grep می‌شود
cmd | tee file    # هم چاپ هم در file
```

## مبحث ۶ — Job Control

```bash
sleep 60 &        # background
jobs              # لیست jobها
fg %1             # bring to foreground
bg %1             # resume background
kill %1           # kill job
Ctrl+Z            # suspend → bg برای ادامه
```

## مبحث ۷ — Shell Types

`echo $SHELL` → معمولاً `/bin/bash`. Shellهای دیگر: `sh` (POSIX), `zsh`, `fish`. Scriptها را با `#!/usr/bin/env bash` بنویسید.

## چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| `command not found` | typo یا PATH | `which cmd` / `echo $PATH` |
| `Permission denied` | فایل executable نیست | `chmod +x file` |
| متغیر خالی | quoting اشتباه | `"$var"` با double quotes |
| pipe خروجی خالی | grep pattern اشتباه | `set -o pipefail` برای debug |

## کد
- `src/shell-drills.sh` — تمرین‌های امن navigation/redirection/pipes
- `src/history-audit.sh` — بررسی history

## بهترین Practices
- از `set -euo pipefail` در scriptها استفاده کنید
- مسیر absolute بدهید در scriptها
- comment برای «چرا» نه «چه»

## جمع‌بندی

Shell را مسلط شدید: navigation، quoting، redirection، pipes، jobs.

**جلسهٔ بعدی:** session-05 — filesystem hierarchy و inode

## لینک‌های مرتبط
- `Bash/session-01` تا آخر — دورهٔ کامل Bash
