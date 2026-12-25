# جلسهٔ ۷ — find، xargs و Pipes پیشرفته

## اهداف یادگیری
- find با expressionهای (name, size, time, type)
- xargs برای اجرای command روی نتایج find
- pipe chaining و `-print0`/`-0` برای filenameهای امن

## پیش‌نیازها
- جلسهٔ ۴، ۶

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — find syntax

```bash
find . -name '*.log'           # by name
find . -iname '*.LOG'          # case-insensitive
find . -type f                 # files only
find . -type d                 # dirs only
find . -size +100M             # >100MB
find . -size -1k               # <1KB
find . -mtime -7               # modified last 7 days
find . -mmin -60               # modified last hour
find . -user saeed
find . -perm -400              # owner-readable
find . -name '*.tmp' -delete   # delete (DANGER — با دقت)
```

## مبحث ۲ — ترکیب با logical operators

```bash
find . -name '*.log' -o -name '*.tmp'     # OR
find . -name '*.log' -a -size +1M          # AND (implicit)
find . \( -name '*.log' -o -name '*.tmp' \) -delete   # group
```

## مبحث ۳ — xargs

xargs خروجی find را به‌عنوان آرگومان به command بعدی می‌دهد:

```bash
find . -name '*.log' | xargs wc -l          # count lines in all logs
find . -name '*.tmp' -print0 | xargs -0 rm  # delete (با -0 برای فاصله در نام)
find . -type f -print0 | xargs -0 -I{} cp {} /backup/   # copy each
find . -name '*.log' | xargs -n 10 grep ERROR   # batch 10ta
```

**چرا `-print0`/`-0`؟** چون whitespace در filename با pipe معمولی می‌شکند. null-separated امن است.

## مبحث ۴ — مثال‌های real-world

```bash
# لاگ‌های بزرگ‌تر از ۱۰۰MB
find /var/log -name '*.log' -size +100M -exec ls -lh {} \;

# فایل‌های قدیمی‌تر از ۳۰ روز در /tmp
find /tmp -type f -mtime +30 -ls

# count همهٔ فایل‌ها به تفکیک پسوند
find . -type f | sed 's/.*\.//' | sort | uniq -c | sort -rn

# اجرای parallel با xargs -P
find . -name '*.jpg' -print0 | xargs -0 -P 4 -I{} convert {} {}.webp
```

## کد
- `src/make-fixture.sh` — ساخت درخت تست در `/tmp/ef-fixture`
- `src/find-drills.sh` — ۶ drill واقعی روی fixture
- `src/test-find.sh` — تست خودکار (۳۰ لاگ، backupها، tmp files)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| filename با space می‌شکند | pipe text-based | `-print0` + `xargs -0` |
| `Argument list too long` | آرگومان زیاد | `xargs` خودکار batch می‌کند — استفاده کنید |
| `-delete` فایل‌های اشتباه | expression غلط | اول بدون `-delete` dry-run کنید |
| find کند | scan کل filesystem | path محدود + `-prune` برای skip dirs |

## بهترین Practices
- هرگز `find / -delete` بدون path محدود
- `-print0 | xargs -0` همیشه برای automation
- `-exec ... \;` برای تک‌تک، `xargs` برای batch سریع‌تر

## جمع‌بندی

find/xargs را روی fixture واقعی تمرین کردید — جستجوی فایل حرفه‌ای.

**جلسهٔ بعدی:** session-08 — users و groups

## لینک‌های مرتبط
- `Bash/` — find پیشرفته‌تر
