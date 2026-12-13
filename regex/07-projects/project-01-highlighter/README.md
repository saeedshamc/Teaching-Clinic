# پروژهٔ ۰۱ — رنگ‌آمیزی کد با توکنایزر regex

یک توکنایزر کوچک که کد را به توکن می‌شکند و برای ترمینال رنگ می‌دهد. الگوها
به ترتیب اهمیت می‌آیند: کامنت، رشته، عدد، کلمهٔ کلیدی، شناسه، فاصله، عملگر و
نشانه.

```text
#[^\n]*                                      کامنت تا پایان خط
"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'          رشته با نویسهٔ فرار
[0-9]+(?:\.[0-9]+)?                          عدد
(?:if|else|while|return|let|fn)\b            کلمهٔ کلیدی با مرز
[A-Za-z_][A-Za-z0-9_]*                       شناسه
[+\-*/=<>!]=?                                عملگر
```

## خروجی واقعی JavaScript

```text
  0 keyword    "let"
  4 identifier "total"
 10 operator   "="
 12 number     "42"
 15 operator   "+"
 17 identifier "x1"
 20 comment    "# جمع ساده"
 31 keyword    "if"
 34 identifier "total"
 40 operator   ">"
 42 number     "10.5"
 47 punct      "{"
 49 identifier "print"
 54 punct      "("
 55 string     "\"big \\\"one\\\"\""
 68 punct      ")"
 70 punct      "}"
---
let total = 42 + x1 # جمع ساده
if total > 10.5 { print("big \"one\"") }
---
{"keyword":2,"identifier":4,"operator":3,"number":2,"comment":1,"punct":4,"string":1}
```

## خروجی واقعی پایتون

```text
  0 keyword    "let"
  4 identifier "total"
 10 operator   "="
 12 number     "42"
 15 operator   "+"
 17 identifier "x1"
 20 comment    "# جمع ساده"
 31 keyword    "if"
 34 identifier "total"
 40 operator   ">"
 42 number     "10.5"
 47 punct      "{"
 49 identifier "print"
 54 punct      "("
 55 string     "\"big \\\"one\\\"\""
 68 punct      ")"
 70 punct      "}"
---
let total = 42 + x1 # جمع ساده
if total > 10.5 { print("big \"one\"") }
---
{"string": 1, "keyword": 2, "identifier": 4, "operator": 3, "number": 2, "comment": 1, "punct": 4}
```

## یافته‌ها

**۱) ترتیب قاعده‌ها مهم است.** `if` پیش از شناسه آمد تا کلمهٔ کلیدی گرفته
شود. اگر شناسه اول بود، `if` هم شناسه می‌شد.

**۲) مرز کلمه کلمهٔ کلیدی را از شناسه جدا می‌کند.** `\b` بعد از `if` باعث شد
`iffy` شناسه بماند. بدون `\b`، `iffy` به `if` و `fy` می‌شکست.

**۳) رشته با نویسهٔ فرار یک توکن است.** `"big \"one\""` یک توکن `string` شد،
نه سه توکن. الگوی `\\.` نویسهٔ فرار را می‌خورد.

**۴) رشتهٔ بسته‌نشده باید خطا بدهد.** `"abc` هیچ قاعده‌ای را کامل نمی‌کند.
کد به‌جای گذشتن، `unterminated string` می‌دهد.

**۵) فاصله توکن است، ولی در شمارش نمی‌آید.** نگه‌داشتن فاصله موقعیت‌ها را
پیوسته می‌کند. `start` هر توکن جمع طول‌های قبلی است و در تست همین سنجیده شد.

**۶) حالت بی‌رنگ باید متن را دست‌نخورده برگرداند.** `highlight(code)` با متن
ورودی برابر است. این تست مانع می‌شود کد رنگ به خروجی فایل اضافه کند.

## اجرا

```bash
node --test            # 9
py -3 -m pytest -q     # 9
node highlighter.js
py -3 highlighter.py
```
