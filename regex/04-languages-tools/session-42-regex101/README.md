# جلسهٔ ۴۲ — regex101 و خواندن الگو

regex101 یک آزمایشگاه آنلاین است: الگو، متن آزمایشی، توضیح هر بخش، مرحله‌های
تطابق و جدول flavor. این جلسه همان کار را محلی و قابل تست انجام می‌دهد: الگو را
به توکن می‌شکند و پشتیبانی موتور را می‌سنجد.

## اهداف یادگیری

- الگو را به توکن بشکنید: anchor، class، group، quantifier، dot.
- پنل‌های regex101 را بشناسید.
- تفاوت flavor را پیش از نوشتن الگو بررسی کنید.
- از Debugger برای دیدن مرحله‌ها استفاده کنید.

## پنل‌های regex101

| پنل | کار |
|---|---|
| Regular Expression | الگو و flag |
| Test String | متن آزمایشی |
| Explanation | توضیح هر بخش |
| Match Information | گروه‌ها، جایگاه، مرحله‌ها |
| Quick Reference | راهنمای سینتکس |
| Debugger | اجرای گام‌به‌گام |
| Code Generator | کد آماده در زبان‌ها |
| Unit Tests | تست ذخیره‌شده |

## خروجی واقعی

```text
الگو: a++
    literal    a
    quantifier ++
    جمع: 2 توکن، {"literal":1,"quantifier":1}

الگو: a|.
    literal     a
    alternation |
    dot         .
    جمع: 3 توکن، {"literal":1,"alternation":1,"dot":1}

=== پشتیبانی JS ===
lookahead        {"js":true,"python":null}
lookbehind       {"js":true,"python":null}
named            {"js":true,"python":null}
backreference    {"js":true,"python":null}
possessive       {"js":false,"python":null}
atomic           {"js":false,"python":null}
inline_verbose   {"js":false,"python":null}
inline_flags     {"js":false,"python":null}
unicode_prop     {"js":true,"python":null}
unicode_digit    {"js":true,"python":null}
```

Python:

```text
named            True
backreference    True
possessive       True
atomic           True
inline_verbose   True
inline_flags     True
unicode_prop     False
unicode_digit    True
```

## یافته‌های واقعی

**۱) JS تملک و atomic ندارد.** `a++` و `(?>a)` خطای `SyntaxError` می‌دهند؛
Python 3.14 هر دو را دارد.

**۲) `(?x)` در JS نیست.** `new RegExp('(?x) a')` خطا می‌دهد. در Python با
`re.VERBOSE` کار می‌کند.

**۳) `(?i)` در JS نیست، ولی `(?i:...)` هست.** flag سراسری در JS فقط بعد از
`/` می‌آید.

**۴) `\p{L}` در JS با flag `u` کار می‌کند.** در Python `re` پشتیبانی نمی‌کند
و باید ماژول `regex` را نصب کنی.

**۵) `\d` در JS با `u` هم فقط ASCII است.** `\p{Nd}` برای رقم یونیکد لازم است.

**۶) `)` توکن جدا است.** در تحلیل ساده، بستن گروه نوع `group-close` می‌گیرد.

**۷) regex101 flavor را عوض می‌کند، ولی الگو را نه.** بسیاری از خطاها از
ناسازگاری flavor می‌آیند، نه از منطق الگو.

## خطاهای رایج

1. **نوشتن الگو در flavor اشتباه** → خطای syntax یا رفتار متفاوت.
2. **اعتماد به Debugger بدون خواندن توضیح** → دلیل شکست معلوم نمی‌شود.
3. **فراموش کردن flag در کد نهایی** → نتیجهٔ متفاوت با سایت.
4. **متن آزمایشی غیرواقعی** → الگو در دادهٔ واقعی می‌شکند.
5. **نبود تست ذخیره‌شده** → تغییر بعدی الگو را می‌شکند.
6. **کپی کد تولیدشده بدون بررسی escape** → بک‌اسلش دوباره.

## پروژه

تحلیل‌گر الگو با `explain`، `summary`، `features` و `supportTable`.

## تست‌ها

```bash
cd src && node --test        # 7
cd src && py -3 -m pytest -q # 7
cd solutions && node --test  # 4
cd solutions && py -3 -m pytest -q  # 4
cd project/solution && node --test  # 4
```

## جلسهٔ بعد

**دیباگ regex** — شکست خاموش، بازگشت فاجعه‌بار و اندازه‌گیری زمان.
