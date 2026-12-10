# جلسهٔ ۳۳ — POSIX BRE/ERE

POSIX دو سینتکس استاندارد دارد: BRE (Basic) برای `grep` و `sed` قدیمی و
ERE (Extended) برای `grep -E` و `awk`. همان الگو در BRE پرانتز و آکولاد را با
بک‌اسلش می‌نویسد و `|` و `+` و `?` را بی‌بک‌اسلش نمی‌شناسد. این جلسه تفاوت را
با probe واقعی روی grep و sed و awk نشان می‌دهد.

## اهداف یادگیری

- تفاوت BRE و ERE را بدانید.
- الگوی ERE را به BRE تبدیل کنید.
- کلاس‌های POSIX مثل `[[:alpha:]]` را بشناسید.
- بدانید `\d` و `\w` استاندارد POSIX نیستند.
- با `sed` و `awk` همان کار regex را انجام دهید.

## پیش‌نیازها

- جلسات ۱ تا ۱۰.

## مدت زمان پیشنهادی

۶۰ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | ERE | BRE |
|---|---|---|---|
| ۱ | رقم | `^[0-9]+$` | `^[0-9]\+$` |
| ۲ | شناسه | `^[A-Za-z_][A-Za-z0-9_]*$` | همان |
| ۳ | alternation | `^(cat\|dog)$` | `^\(cat\|dog\)$` |
| ۴ | گروه تکرارشده | `^(ab)+$` | `^\(ab\)\+$` |
| ۵ | حرف اختیاری | `^colou?r$` | `^colou\?r$` |
| ۶ | بازه | `^[0-9]{2,4}$` | `^[0-9]\{2,4\}$` |

## ۲. خروجی واقعی probe

```bash
cd probe
bash probe.sh
```

```text
=== grep -E: ERE ===
cat
dog
=== grep: BRE با \| ===
cat
dog
=== grep -E: بازه ===
12
=== grep: نقطه در BRE یک کاراکتر است ===
a.b
axb
=== sed: حذف رقم ===
ab
=== sed -E: جایگزینی گروه ===
12-ab
=== awk: میدان دوم ===
b
=== POSIX bracket class ===
abc
=== grep -E یکسان با ERE ===
color
colour
```

## ۳. یافته‌های واقعی این جلسه

**۱) نقطه در BRE هم «هر کاراکتر» است.** `grep 'a.b'` هم `'a.b'` را می‌گیرد هم
`'axb'` را. برای نقطهٔ واقعی `a\.b` لازم است.

**۲) بازه در grep -E دقیق است.** `^[0-9]{2,4}$` فقط `'12'` را از سه خط گرفت؛
`'1'` و `'12345'` رد شدند.

**۳) GNU BRE `\|` را می‌فهمد.** این افزونهٔ GNU است و در POSIX خالص نیست.
`grep -E` استانداردتر است.

**۴) `sed` پیش‌فرض BRE است.** برای گروه و `+` باید `sed -E` بدهی؛
`sed 's/([a-z]+)/…/'` بدون `-E` پرانتز را متن می‌بیند.

**۵) `awk` با `-F` میدان می‌دهد.** regex لازم نیست: `awk -F, '{print $2}'`.

**۶) `[[:alpha:]]` در JS و Python معنی ندارد.** در JS و `re` این شکل یک کلاس
عجیب است، نه کلاس POSIX. در `re` حتی هشدار `FutureWarning` می‌دهد:

```text
re.fullmatch(r'[[:alpha:]]+', 'abc') → None
```

## ۴. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== ابزارها ===
isPet('dog') → true
isRange('1234') → true
stripDigits('a1b22') → "ab"

=== ERE در برابر BRE ===
ERE: grep -E "^(cat|dog)$"
BRE: grep "^\(cat\|dog\)$"
ERE: {2,4}  BRE: \{2,4\}
```

Python:

```text
strip_digits('a1b22') → 'ab'

=== کلاس POSIX در re معنی ندارد ===
re.fullmatch(r'[[:alpha:]]+', 'abc') → None
re.fullmatch(r'[A-Za-z]+', 'abc') → <re.Match object; span=(0, 3), match='abc'>
```

## ۵. پروژه: فیلتر خطوط

```text
grep('cat\ndog\ncow', '^(cat|dog)$') → ['cat', 'dog']
count('a1b2', '[0-9]')              → 2
field('a,b,c', 2)                   → 'b'
removeDigits('a1b22')               → 'ab'
isPosixDigits('0123')               → true
firstWord('abc123')                 → 'abc'
```

## ۶. خطاهای رایج

1. **`+` در BRE** → باید `\+` باشد؛ یا `grep -E` بده.
2. **`|` در BRE** → افزونهٔ GNU است؛ برای پرتابل بودن `grep -E` بده.
3. **`\d` در POSIX** → استاندارد نیست؛ `[0-9]` بنویس.
4. **`\w` در POSIX** → استاندارد نیست؛ `[A-Za-z0-9_]` بنویس.
5. **`[[:alpha:]]` در JS یا Python** → کلاس POSIX نیست.
6. **`sed` بدون `-E` و انتظار گروه** → پرانتز متن است.
7. **`grep` و الگوی بلند** → `-f file` بده تا escape دردسر نداشته باشد.
8. **`awk` و regex در `~`** → `$0 ~ /^a/` بنویس، نه `$0 == /^a/`.

## ۷. تفاوت موتورها در این جلسه

| موضوع | BRE | ERE | JS | Python |
|---|---|---|---|---|
| گروه | `\(...\)` | `(...)` | `(...)` | `(...)` |
| تکرار | `\{n,m\}` | `{n,m}` | `{n,m}` | `{n,m}` |
| alternation | `\|` (GNU) | `\|` یا `|` | `|` | `|` |
| `+` و `?` | `\+` `\?` | `+` `?` | `+` `?` | `+` `?` |
| `[[:alpha:]]` | ✅ | ✅ | ❌ | ❌ |
| `\d` | ❌ | ❌ | ✅ | ✅ |
| backreference | ✅ | ✅ | ✅ | ✅ |

## ۸. Legacy

- BRE استاندارد اصلی است؛ `grep` و `sed` پیش‌فرض BREاند.
- ERE از POSIX 1992 اضافه شد؛ `grep -E` و `awk` آن را دارند.
- `egrep` و `fgrep` قدیمی‌اند؛ امروز `grep -E` و `grep -F` بنویس.
- `ripgrep` سینتکس Rust regex دارد و از ERE آزادتر است.

## ۹. جمع‌بندی و جلسهٔ بعد

- BRE پرانتز و آکولاد و `+` را با بک‌اسلش می‌نویسد.
- ERE خواناتر است و `grep -E` همان را می‌فهمد.
- `[[:alpha:]]` مخصوص POSIX است.
- `\d` و `\w` استاندارد نیستند؛ بازه بنویس.
- `sed` و `awk` ابزارهای روزمرهٔ regex در خط فرمان‌اند.

این جلسه فاز ۳ را تمام می‌کند. فاز بعد: **Regex در زبان‌ها و ابزارها**.

## اجرای تست‌ها

```bash
cd src && node --test                # 12 تست
cd src && py -3 -m pytest -q         # 13 تست
cd solutions && node --test          # 9 تست
cd solutions && py -3 -m pytest -q   # 9 تست
cd project/solution && node --test   # 6 تست
cd project/solution && py -3 -m pytest -q  # 6 تست
cd probe && bash probe.sh
```
