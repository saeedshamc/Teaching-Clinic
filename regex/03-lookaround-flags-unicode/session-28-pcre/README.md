# جلسهٔ ۲۸ — PCRE

PCRE یعنی Perl Compatible Regular Expressions. این کتابخانه در ۱۹۹۷ ساخته شد تا
برنامه‌های C بتوانند همان الگوهای Perl را اجرا کنند. امروز PHP، Apache، Nginx،
R، grep با `-P`، Notepad++ و بسیاری ابزار دیگر از PCRE استفاده می‌کنند.

این جلسه قابلیت‌های مهم PCRE را نشان می‌دهد و می‌گوید کدام‌ها در JavaScript و
Python `re` هست و کدام نیست. کد این جلسه در هر دو زبان اجرا می‌شود؛ رفتار واقعی
هر موتور اندازه‌گیری شده است.

## اهداف یادگیری

- بدانید PCRE چیست و کجا به کار می‌رود.
- `(?i:...)` (flag محدود)، گروه نام‌دار، بک‌رفرنس نام‌دار و گروه غیرگرفتن را بشناسید.
- تفاوت `(?<name>)` و `(?P<name>)` را ببینید.
- بدانید JavaScript possessive و atomic ندارد و Python 3.11+ دارد.
- با lookahead رفتار اتمیک بسازید.
- بدانید `\K`، branch reset و بازگشت در `re` نیست.

## پیش‌نیازها

- جلسات ۱۲ تا ۱۹ (گروه‌ها، backreference، atomic) و ۲۴.

## مدت زمان پیشنهادی

۷۵ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو (JS) | الگو (Python) |
|---|---|---|---|
| ۱ | flag محدود | `(?i:abc)` | `(?i:abc)` |
| ۲ | اتمیک با lookahead | `^(?=(\d+))\1px$` | `^(?=(\d+))\1px$` |
| ۳ | گروه نام‌دار | `^(?<word>\w+)$` | `^(?P<word>\w+)$` |
| ۴ | بک‌رفرنس نام‌دار | `^(?<q>['"]).*\k<q>$` | `^(?P<q>['"]).*(?P=q)$` |
| ۵ | گروه غیرگرفتن | `^(?:ab)+$` | `^(?:ab)+$` |
| ۶ | واژهٔ تکراری | `^(\w+)\s\1$` | `^(\w+)\s\1$` |

## ۲. چه چیزی از PCRE مانده

PCRE این‌ها را رایج کرد:

- `(?:...)` گروه بدون گرفتن
- `(?<name>...)` و `(?P<name>...)` گروه نام‌دار
- `(?=...)`، `(?!...)`، `(?<=...)`، `(?<!...)` lookaround
- `(?i)` و `(?i:...)` flag داخل الگو
- `\K` (شروع تطابق را جابه‌جا می‌کند)
- `++`، `*+`، `?+` کمیت‌سنج possessive
- `(?>...)` گروه اتمیک
- `(?|...)` branch reset
- `(?(1)yes|no)` شرط
- `(?R)` و `(?1)` بازگشت

JavaScript بخشی را دارد، Python بخش بزرگ‌تری. `\K` و branch reset در هیچ‌کدام نیست.

## ۳. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== flag داخل گروه ===
/(?i:abc)/.test('ABC') → true
/^(?i:abc)DEF$/.test('ABCdef') → false
new RegExp('(?i)abc') → SyntaxError: Invalid regular expression: /(?i)abc/: Invalid group

=== possessive و atomic در JavaScript نیست ===
new RegExp("^a++$") → SyntaxError: Invalid regular expression: /^a++$/: Nothing to repeat
new RegExp("^(?>a+)$") → SyntaxError: Invalid regular expression: /^(?>a+)$/: Invalid group

=== \K در JavaScript حرف K است ===
/a\Kb/.test('aKb') → true
/a\Kb/.test('ab') → false

=== اتمیک با lookahead ===
"12px" → "12"
"12em" → null

=== گروه‌های نام‌دار ===
parseDate('2026-12-10') → {"year":"2026","month":"12","day":"10"}
parseDate('2026-12') → null

=== بک‌رفرنس ===
"ab ab" → "ab"
"ab ac" → null

=== firstMatch ===
{"match":"12","index":2}
```

Python:

```text
=== flag داخل گروه و سراسری ===
re.search(r'(?i:abc)', 'ABC') → True
re.search(r'(?i)abc', 'ABC') → True

=== possessive و atomic در Python 3.11+ ===
greedy     '^a+a$' روی 'aa' → True
possessive '^a++a$' روی 'aa' → False
atomic     '^(?>a+)a$' روی 'aa' → False

=== قابلیت‌های PCRE که re ندارد ===
'a\\Kb' → re.error: bad escape \K at position 1
'(?|a|b)' → re.error: unknown extension ?| at position 1
'(?(1)a|b)' → re.error: invalid group reference 1 at position 3

=== اتمیک با lookahead ===
'12px' → '12'
'12em' → None

=== گروه‌های نام‌دار ===
parse_date('2026-12-10') → {'year': '2026', 'month': '12', 'day': '10'}
parse_date('2026-12') → None

=== بک‌رفرنس ===
'ab ab' → 'ab'
'ab ac' → None

=== first_match ===
{'match': '12', 'index': 2}
```

## ۴. یافته‌های واقعی این جلسه

**۱) JavaScript flag داخل الگو را فقط به شکل گروه می‌پذیرد.**

```text
new RegExp('(?i)abc') → SyntaxError: Invalid group
/(?i:abc)/.test('ABC') → true
```

پس `(?i)` تنها نیست؛ `(?i:...)` کار می‌کند. Python هر دو شکل را دارد.

**۲) JavaScript possessive و atomic ندارد.** هر دو `SyntaxError` می‌دهند.
Python 3.11+ هر دو را دارد: `^a++a$` روی `'aa'` شکست می‌خورد، چون `a++` همه را
می‌گیرد و برنمی‌گردد.

**۳) `\K` در JavaScript حرف `K` است.** الگو `a\Kb` می‌شود `aKb` و روی `'aKb'`
تطابق می‌دهد. این خطای خاموش است: الگو کار می‌کند، ولی معنی دیگری دارد. در Python
`\K` خطای `bad escape` می‌دهد.

**۴) اتمیک را با lookahead بساز.** `^(?=(\d+))\1px$` روی `'12px'` عدد ۱۲ را
می‌دهد. lookahead همه را می‌گیرد و `\1` آن را مصرف می‌کند؛ موتور جای برگشت ندارد.

**۵) نام گروه بین موتورها فرق دارد.** JS `(?<name>...)` و `\k<name>`؛
Python `(?P<name>...)` و `(?P=name)`. هر دو یک کار می‌کنند.

## ۵. پروژه: تجزیه‌گر تنظیمات

```text
parseAssignment('theme = dark') → { key: 'theme', value: 'dark' }
isQuoted('"hi"')                → true
isRepeatedUnits('a.a.', 'a.')   → true
duplicatedWord('go go')         → 'go'
parseVersion('2.14')            → { major: '2', minor: '14' }
sameKey('Theme', 'theme')       → true
```

هر تابع یکی از قابلیت‌های PCRE را به شکل قابل حمل به کار می‌برد.

## ۶. خطاهای رایج

1. **`(?i)` در JavaScript** → خطا؛ `(?i:...)` بنویس.
2. **`++` در JavaScript** → `SyntaxError: Nothing to repeat`.
3. **`(?>...)` در JavaScript** → `SyntaxError: Invalid group`.
4. **`\K` در JS** → به حرف `K` تبدیل می‌شود؛ در Python خطا.
5. **`(?P<name>)` در JS** → خطا؛ `(?<name>)` بنویس.
6. **`\k<name>` در Python** → خطا؛ `(?P=name)` بنویس.
7. **انتظار atomic در JS** → نیست؛ با lookahead معادل بساز.
8. **انتظار branch reset** → نه در JS و نه در `re`؛ با دو الگو یا گروه جایگزین کار کن.

## ۷. تفاوت موتورها در این جلسه

| قابلیت | JS | Python `re` | PCRE2 | PHP | Go (RE2) |
|---|---|---|---|---|---|
| `(?:...)` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `(?<name>...)` | ✅ | ✅ (`?P`) | ✅ | ✅ | ❌ |
| `(?i:...)` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `(?i)` | ❌ | ✅ | ✅ | ✅ | ✅ |
| `++` possessive | ❌ | ✅ 3.11+ | ✅ | ✅ | ❌ |
| `(?>...)` atomic | ❌ | ✅ 3.11+ | ✅ | ✅ | ❌ |
| `\K` | ❌ | ❌ | ✅ | ✅ | ❌ |
| `(?|...)` | ❌ | ❌ | ✅ | ✅ | ❌ |
| `(?(1)...)` | ❌ | ❌ | ✅ | ✅ | ❌ |
| بازگشت `(?R)` | ❌ | ❌ | ✅ | ✅ | ❌ |

## ۸. Legacy

- `grep -P` از PCRE استفاده می‌کند: `echo abc | grep -P '(?i)abc'`.
- `grep -E` فقط ERE است؛ possessive و `\K` ندارد.
- PHP با `/u` یونیکد را روشن می‌کند: `preg_match('/\p{L}+/u', $s)`.
- Nginx و Apache با PCRE کار می‌کنند؛ الگوی `rewrite` همان امکانات را دارد.

## ۹. جمع‌بندی و جلسهٔ بعد

- PCRE منبع بسیاری از قابلیت‌های امروزی است.
- JS `(?i:...)` دارد، `(?i)` و `\K` و possessive ندارد.
- Python 3.11+ possessive و atomic دارد، `\K` ندارد.
- اتمیک با lookahead در هر دو موتور ساخته می‌شود.
- نام گروه بین JS و Python فرق دارد؛ کد مشترک بنویس.

جلسهٔ بعد: **JavaScript** — موتور، API و تله‌های مخصوص آن.

## اجرای تست‌ها

```bash
cd src && node --test                # 14 تست
cd src && py -3 -m pytest -q         # 14 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 6 تست
cd project/solution && py -3 -m pytest -q  # 6 تست
```
