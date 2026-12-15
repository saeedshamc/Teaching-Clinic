# پروژهٔ ۱۹ — بازرس الگوی regex

این ابزار یک الگوی regex را بررسی می‌کند و ایرادهای رایج را گزارش می‌دهد:
خطای ساخت، کمین backtracking (`(a+)+`)، نبود anchor شروع `^`، نقطهٔ بدون
escape، کاراکتر تکراری در `[...]` و آکولاد نامعتبر.

| قانون | معنی |
|---|---|
| `syntax` | الگو ساخته نمی‌شود |
| `nested-quantifier` | گروه با `+` یا `*` که خودش تکرار دارد |
| `unanchored` | الگو با `^` شروع نمی‌شود |
| `dot-any` | `.` بیرون کلاکس هر کاراکتری را می‌گیرد |
| `duplicate-class-char` | کاراکتر تکراری در `[...]` |
| `bad-brace` | `{` که شمارندهٔ معتبر نیست |

```text
\([^()]*[+*][^()]*\)\s*[+*{]          گروه با تکرار تودرتو
^\{[0-9]+(?:,[0-9]*)?\}              آکولاد معتبر
```

## خروجی واقعی JavaScript

```text
"^[a-z]+$" → 0 issue(s)
"^([a-z]+)+$" → 1 issue(s)
  nested-quantifier: nested quantifier can cause catastrophic backtracking
"\\d+\\.\\d+" → 1 issue(s)
  unanchored: pattern has no start anchor ^
"^[a-z0-9\\.]+.js$" → 1 issue(s)
  dot-any: dot matches any character; use \. for a literal dot
"^[a-z0-9\\.]+\\{2\\}$" → 0 issue(s)
"^[a-z]{2,4}{x$" → 1 issue(s)
  bad-brace: brace is not a valid quantifier; escape it as \{
"([a-z" → 1 issue(s)
  syntax: invalid regex: Invalid regular expression: /([a-z/: Unterminated character class
```

## خروجی واقعی پایتون

```text
'^[a-z]+$' → 0 issue(s)
'^([a-z]+)+$' → 1 issue(s)
  nested-quantifier: nested quantifier can cause catastrophic backtracking
'\\d+\\.\\d+' → 1 issue(s)
  unanchored: pattern has no start anchor ^
'^[a-z0-9\\.]+.js$' → 1 issue(s)
  dot-any: dot matches any character; use \. for a literal dot
'^[a-z0-9\\.]+\\{2\\}$' → 0 issue(s)
'^[a-z]{2,4}{x$' → 1 issue(s)
  bad-brace: brace is not a valid quantifier; escape it as \{
'([a-z' → 1 issue(s)
  syntax: invalid regex: unterminated character set at position 1
```

## یافته‌ها

**۱) خطای ساخت اول تمام می‌شود.** اگر الگو ساخته نشود، بررسی بقیهٔ قانون‌ها
معنی ندارد. `([a-z` فقط یک گزارش `syntax` داد. پیام خطا از خود موتور آمده،
پس در دو زبان متن متفاوت دارد ولی قانون یکی است.

**۲) تکرار تودرتو با الگو پیدا می‌شود.** `^([a-z]+)+$` و `^(?:a*)*$` هر دو
گزارش `nested-quantifier` دادند. `^(ab)+$` سالم بود، چون `+` فقط بیرون
گروه است. این الگو تقریبی است، نه اثبات؛ برای تشخیص قطعی باید الگو را
تجزیه کرد.

**۳) anchor فقط `^` در آغاز را می‌پذیرد.** `\d+\.\d+` بدون `^` گزارش
`unanchored` داد. `\A` در الگوی بررسی نیامده و `$` هم بررسی نمی‌شود.

**۴) پویش دستی نقطه و کلاکس را درست تشخیص می‌دهد.** کد کاراکترها را یکی
یکی می‌خواند: بعد از `\` یکی رد می‌شود، داخل `[...]` نقطه ایراد نیست،
و `^a\.b$` هم پاک است. برای همین `^[a-z0-9\.]+.js$` فقط یک گزارش `dot-any`
برای نقطهٔ پیش از `js` داد.

**۵) اسکنر کلاکس بازه و خط تیره را جدا می‌کند.** `-` و دو طرف یک بازه
(`a-z`) کاراکتر تکراری حساب نمی‌شوند؛ `[a.]` و `[a-z]` پاک‌اند.
`[aab]` گزارش `duplicate-class-char` برای `"a"` داد.

**۶) یک باگ در اسکنر پیدا و رفع شد.** شرط `j > start` باعث می‌شد اولین
کاراکتر کلاکس در مجموعهٔ دیده‌شده ثبت نشود و `[aab]` هیچ گزارشی ندهد.
بعد از حذف شرط، تست تکراری پاس شد. اسکنر `]` در ابتدای کلاکس
(`[]a]` و `[^]a]`) را هم درست رد می‌کند.

**۷) آکولاد معتبر و نامعتبر.** `{2,4}` و `{3}` شمارنده‌اند و ایراد ندارند.
`{x` شمارنده نیست و گزارش `bad-brace` گرفت. `\{` escape است و از پویش
کنار می‌ماند.

**۸) ترتیب گزارش‌ها ثابت است.** اول `nested-quantifier`، بعد `unanchored`،
بعد گزارش‌های پویش. برای `(a+)+.b` نتیجه دقیقاً همین ترتیب بود. پرچم
نامعتبر هم در JS خطای `syntax` داد.

## اجرا

```bash
node --test            # 18
py -3 -m pytest -q     # 17
node lintregex.js
py -3 lintregex.py
```
