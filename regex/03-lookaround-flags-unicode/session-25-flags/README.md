# جلسهٔ ۲۵ — flagها

Flag یک تنظیم سراسری برای کل الگو است، نه بخشی از آن. با یک حرف کنار الگو، رفتار
موتور عوض می‌شود: بزرگی و کوچکی نادیده گرفته می‌شود، لنگر به هر خط می‌چسبد،
نقطه خط جدید را هم می‌گیرد، فاصله‌ها در Python خوانده نمی‌شوند و در JavaScript
یونیکد درست شمرده می‌شود. این جلسه هر پنج flag اصلی را با مثال مثبت و منفی نشان می‌دهد.

## اهداف یادگیری

- `i`، `m`، `s`، `x` و `u` را بشناسید و بدانید هر کدام روی چه چیزی اثر دارد.
- بدانید flag فقط روی همان الگو اثر دارد و به الگوی دیگر سرایت نمی‌کند.
- تفاوت `m` و `s` را روی `^`، `$` و `.` ببینید.
- `u` را برای شمردن code point به کار ببرید.
- flagهای چندگانه را ترکیب کنید و ترتیب را بی‌اهمیت ببینید.

## پیش‌نیازها

- جلسات ۱ تا ۲۴، به‌ویژه لنگرها (۶) و نقطه (۹).

## مدت زمان پیشنهادی

۶۰ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو | flag |
|---|---|---|---|
| ۱ | بی‌توجه به بزرگی و کوچکی | `^[a-z]+$` | `i` |
| ۲ | لنگر در هر خط | `^\w+$` | `m` |
| ۳ | نقطه روی خط جدید | `^a.b$` | `s` |
| ۴ | الگوی خوانا | `^\d{4}-\d{2}-\d{2}$` | `x` (فقط Python) |
| ۵ | یک کاراکتر یونیکد | `^.$` | `u` (فقط JS) |
| ۶ | سه flag با هم | `^a.b$` | `ims` |

## ۲. هر flag چه می‌کند

**`i` — ignore case.** بزرگی و کوچکی را در همه‌جای الگو نادیده می‌گیرد، از جمله
داخل کلاس کاراکتر. `^[a-z]+$` با `i` رشتهٔ `'AbC'` را قبول می‌کند.

**`m` — multiline.** `^` و `$` را به ابتدا و پایان هر خط می‌برد، نه کل متن.
`'a\nb'.match(/^./g)` فقط `['a']` می‌دهد؛ با `gm` می‌دهد `['a', 'b']`.

**`s` — dotAll.** نقطه خط جدید را هم می‌گیرد. بدون `s`، `^a.b$` روی `'a\nb'`
شکست می‌خورد.

**`x` — verbose.** فقط Python دارد (`re.X`). فاصله و `#` تا پایان خط را نادیده
می‌گیرد، پس الگو را چند خطی و توضیح‌دار می‌نویسی:

```python
ISO_DATE = re.compile(
    r"""^\d{4}   # سال
-\d{2}        # ماه
-\d{2}$       # روز""",
    re.X,
)
```

JavaScript این flag را ندارد: `new RegExp('a', 'x')` خطای `SyntaxError` می‌دهد.
در JS همان الگو را بدون فاصله و توضیح بنویس، یا فاصله‌ها را با کد حذف کن.

**`u` — unicode.** رشته را بر اساس code point می‌خواند. ایموجی `'😀'` دو واحد کد
دارد (`'😀'.length === 2`)، پس `^.$` آن را رد می‌کند؛ با `u` قبول می‌شود.

## ۳. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== i: بزرگی و کوچکی ===
/^hello$/i روی "HeLLo" → {"match":"HeLLo","index":0}
/^hello$/ روی "HeLLo" → null

=== m: لنگر در هر خط ===
'a\nb'.match(/^./g) → ["a"]
'a\nb'.match(/^./gm) → ["a","b"]

=== s: نقطه روی خط جدید ===
/^a.b$/.test("a\nb") → false
/^a.b$/s.test("a\nb") → true

=== u: یک code point ===
/^.$/.test("😀") → false
/^.$/u.test("😀") → true
"😀".length → 2
[...'😀'].length → 1

=== flag ناشناخته و flag تکراری ===
new RegExp('a', 'x') → SyntaxError: Invalid flags supplied to RegExp constructor 'x'
new RegExp('a', 'gg') → SyntaxError: Invalid flags supplied to RegExp constructor 'gg'

=== چند flag روی هم ===
/^error:/im روی "OK\nError: disk" → {"match":"Error:","index":3}

=== ابزارهای flag ===
countNonEmptyLines('a\n\nb\n') → 2
sameIgnoreCase('Hello', 'hELLo') → true
isSingleCodePoint('😀') → true
isSingleCodePoint('ab') → false
```

Python:

```text
=== i: بزرگی و کوچکی ===
re.search('^hello$', 'HeLLo', re.IGNORECASE) → {'match': 'HeLLo', 'index': 0}
re.search('^hello$', 'HeLLo', 0) → None

=== m: لنگر در هر خط ===
re.findall(r'^.', 'a\nb') → ['a']
re.findall(r'^.', 'a\nb', re.M) → ['a', 'b']

=== s: نقطه روی خط جدید ===
re.search(r'^a.b$', 'a\nb') → None
re.search(r'^a.b$', 'a\nb', re.S) → <re.Match object; span=(0, 3), match='a\nb'>

=== x: الگوی خوانا ===
'2026-12-10' → True
'2026-12-1' → False
re.search(r'(?i)hello', 'HELLO') → <re.Match object; span=(0, 5), match='HELLO'>

=== u: یک code point ===
re.fullmatch(r'.', '😀') → <re.Match object; span=(0, 1), match='😀'>
len('😀') → 1
'😀'.encode('utf-8') → b'\xf0\x9f\x98\x80'

=== flag نادرست ===
re.compile(r'a', re.L) → ValueError: cannot use LOCALE flag with a str pattern

=== چند flag روی هم ===
first_match(r'^error:', re.I | re.M, 'OK\nError: disk') → {'match': 'Error:', 'index': 3}
```

## ۴. یافته‌های واقعی این جلسه

**۱) `x` در JavaScript وجود ندارد.**

```text
new RegExp('a', 'x') → SyntaxError: Invalid flags supplied to RegExp constructor 'x'
```

در Python، `re.X` همان الگو را می‌پذیرد. برای پروژه‌ای که در هر دو زبان اجرا می‌شود،
الگوی خوانا را در Python با `re.X` بنویس و در JS نسخهٔ فشرده را نگه دار.

**۲) `x` فاصله را در همه‌جا حذف نمی‌کند.** فاصله و `#` داخل کلاس کاراکتر معنی‌دار
می‌مانند. برای فاصلهٔ واقعی `\ ` یا `[ ]` بنویس.

**۳) `m` و `s` دو کار جدا می‌کنند.** `m` جای لنگر را عوض می‌کند و `s` رفتار نقطه را.
`'a\nb'` با `^a.b$` و `s` قبول می‌شود، ولی با `m` نه، چون `$` وسط متن نیست و `.`
خط جدید را نمی‌گیرد.

**۴) `u` بدون تغییر `\w` رفتار یونیکد نمی‌دهد.** در JS حتی با `u`، `\w` فقط
`[A-Za-z0-9_]` است. برای حروف یونیکد باید `\p{L}` با `u` را به کار برد؛ جلسهٔ بعد.

**۵) flag تکراری خطا است.** `/a/gg` در JS `SyntaxError` می‌دهد. Python همان flag
را دوبار می‌پذیرد و با `|` ترکیب می‌کند.

## ۵. پروژه: ابزار فیلتر لاگ

```text
countLevel(log, 'error')      → 2
countLevel(log, 'Info')       → 1
firstLevelLine(log, 'error')  → 'Error: disk full'
hasMessage(log, 'DISK')       → true
isIsoDate('2026-12-10')       → true
oneCodePoint('😀')            → true
countLines(log)               → 4
```

هیچ‌کدام از این کارها بدون flag تمیز نمی‌شود: شمارش سطح `i` و `m` می‌خواهد،
پیدا کردن خط `m`، جست‌وجوی پیام `i` و شمردن کاراکتر `u`.

## ۶. خطاهای رایج

1. **انتظار `x` در JavaScript** → خطای `SyntaxError`؛ نسخهٔ فشرده بنویس.
2. **گذاشتن `m` و انتظار `$` روی کل متن** → `$` به هر خط می‌چسبد؛ اگر کل متن را می‌خواهی، `m` را بردار.
3. **گذاشتن `s` و انتظار رد شدن خط جدید** → نقطه همه‌چیز را می‌گیرد؛ برای «بدون خط جدید» از `[^\n]` استفاده کن.
4. **`^.$` روی ایموجی بدون `u`** → false؛ `u` لازم است.
5. **`\p{L}` بدون `u` در JS** → `\p` به‌عنوان حرف `p` خوانده می‌شود.
6. **`i` و انتظار حساس بودن یک بخش** → `i` سراسری است؛ بخش حساس را جدا یا با کلاس دقیق بنویس.
7. **`x` و فاصلهٔ واقعی در الگو** → فاصله حذف می‌شود؛ `\ ` بنویس.
8. **flag روی `RegExp` ساخته‌شده از رشته** → flag را در آرگومان دوم بده، نه داخل رشته.

## ۷. تفاوت موتورها در این جلسه

| موضوع | JS | Python | PCRE | Go (RE2) |
|---|---|---|---|---|
| `i` | ✅ | ✅ `re.I` | ✅ | ✅ |
| `m` | ✅ | ✅ `re.M` | ✅ | ✅ |
| `s` | ✅ | ✅ `re.S` | ✅ | ✅ |
| `x` | ❌ | ✅ `re.X` | ✅ | ❌ |
| `u` | ✅ (پیش‌فرض بدون آن) | همیشه یونیکد | `u` برای UTF-8 | همیشه UTF-8 |
| flag داخل الگو | `(?i:...)` | `(?i)` و `(?i:...)` | `(?i)` | `(?i)` |
| flag تکراری | خطا | مجاز | مجاز | — |

## ۸. Legacy

- `grep -i`، `grep -v` و `grep -E` معادل flagهای خط فرمان‌اند.
- `sed` پرچم `I` دارد: `sed 's/hello/Hi/I'`. حالت چندخطی با `N` و `P` ساخته می‌شود.
- `awk` پرچم `IGNORECASE` دارد: `awk 'BEGIN{IGNORECASE=1} /error/'`.
- Perl منبع `(?i)`، `(?m)`، `(?s)` و `(?x)` است. بیشتر موتورها همین شکل را برداشته‌اند.

## ۹. جمع‌بندی و جلسهٔ بعد

- `i` بزرگی و کوچکی، `m` جای لنگر، `s` رفتار نقطه و `x` خوانایی را عوض می‌کند.
- `u` در JS شمردن code point را درست می‌کند.
- Python برای هر flag نام دارد؛ JS حرف کوتاه می‌خواهد.
- `x` بین JS و Python مشترک نیست؛ این تفاوت را در کد مستند کن.
- flag سراسری است و برای بخش خاص باید الگو را جدا کرد.

جلسهٔ بعد: **Unicode و propertyها** — `\p{L}`، `\p{Nd}`، scriptها و تفاوت موتورها.

## اجرای تست‌ها

```bash
cd src && node --test                # 15 تست
cd src && py -3 -m pytest -q         # 15 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 8 تست
cd project/solution && py -3 -m pytest -q  # 8 تست
```
