# جلسهٔ ۶ — Text Tools: grep، sed، awk

## اهداف یادگیری
- grep: جستجوی الگو در متن
- sed: ویرایش stream-based
- awk: پردازش فیلدها و محاسبات
- ترکیب آن‌ها در pipeline برای log analysis

## پیش‌نیازها
- جلسهٔ ۴ (pipes، redirection)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — grep

```bash
grep 'ERROR' app.log           # خطوط شامل
grep -v 'INFO' app.log         # lines NOT containing
grep -c 'ERROR' app.log        # count
grep -n 'ERROR' app.log        # line numbers
grep -i 'error' app.log        # case-insensitive
grep -E 'ERROR|WARN' app.log   # extended regex
grep -oE '[0-9]+ms' app.log    # فقط match را چاپ کن
grep -r 'pattern' /var/log/    # recursive
```

## مبحث ۲ — sed (stream editor)

```bash
echo "hello world" | sed 's/world/linux/'      # substitute → hello linux
sed -i 's/old/new/' file.txt                   # in-place edit
sed -n '5,10p' file.txt                        # print lines 5-10
sed '/^#/d' file.txt                           # delete comment lines
sed 's/[0-9]\+/N/g' data.txt                   # replace all numbers
```

ساختار: `sed 's/PATTERN/REPLACEMENT/FLAGS'` — `g`=global، `i`=case-insensitive.

## مبحث ۳ — awk

awk متن را به **record** (خط) و **field** (ستون با whitespace) تقسیم می‌کند:

```bash
awk '{print $1}' file          # field 1 (نام کاربر)
awk '{print $1, $3}' file      # چند فیلد
awk '$3 > 100 {print}' file    # condition
awk '{sum += $1} END {print sum}' file   # aggregation
echo "a b c" | awk '{print NF}' # تعداد فیلدها
```

`$0`=کل خط، `$1..$NF`=فیلدها، `NR`=line number، `FS`=field separator.

## مبحث ۴ — ترکیب واقعی روی لاگ

`src/app.log` یک لاگ نمونه است. `src/log-report.sh` پنج تحلیل انجام می‌دهد:

| تحلیل | ابزار |
|---|---|
| Error extraction | `grep ' ERROR '` |
| Failed users | `grep` + `sed` extract |
| Endpoint counts | `grep -oE` + `sort` + `uniq -c` |
| Latency stats | `grep` + `awk` sum/avg/max |
| Top IPs | `grep -oE` + `awk`/`cut` + `uniq -c` |

## walkthrough کد کلیدی

```bash
grep '\[api\]' app.log | grep -oE '[0-9]+ms' | tr -d 'ms' \
  | awk '{s+=$1; if($1>max)max=$1; n++} END {printf "count=%d avg=%.0fms max=%dms\n", n, s/n, max}'
```

- `grep '\[api\]'` → فقط خط‌های api
- `grep -oE '[0-9]+ms'` → فقط عدد+ms
- `tr -d 'ms'` → حذف حروف m و s → فقط عدد
- `awk` → sum، max، count، میانگین

## چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| sed کار نکرد | regex اشتباه | `sed -n 's/x/y/p'` برای debug |
| awk فیلد اشتباه | separator پیش‌فرض whitespace است | `-F','` برای CSV |
| grep binary file | فایل binary | `grep -a` یا `strings` |
| خروجی خالی | pattern case-sensitive | `grep -i` |

## کد
- `src/app.log` — لاگ نمونه با ۹ خط real-world format
- `src/log-report.sh` — ۵ تحلیل واقعی
- `src/test-log-report.sh` — تست خودکار خروجی

## بهترین Practices
- `grep -oE` برای extract، نه `awk` سنگین
- `awk` برای aggregation (sum/avg/count)
- در scriptها `set -euo pipefail` + `grep || true` چون grep بدون match exit 1 می‌دهد

## جمع‌بندی

grep/sed/awk را روی لاگ واقعی تمرین کردید — log analysis پایهٔ هر sysadmin.

**جلسهٔ بعدی:** session-07 — find، xargs و pipes

## لینک‌های مرتبط
- `Bash/session-XX` — text processing پیشرفته‌تر
