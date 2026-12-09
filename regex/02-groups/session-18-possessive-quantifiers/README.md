# جلسهٔ ۱۸ — کمیت‌سنج possessive

حریص «برمی‌گردد» اگر ادامه شکست بخورد. possessive **برنمی‌گردد**. این یک تغییر کوچک در نحو است و یک تغییر بزرگ در رفتار.

## اهداف یادگیری

- `*+` `++` `?+` `{n,m}+` را بشناسید.
- بدانید possessive کجا امن است و کجا الگو را می‌کشد.
- بدانید JavaScript possessive ندارد و معادل اتمیک چیست.
- پشتیبانی موتور را در زمان اجرا بررسی کنید.

## پیش‌نیازها

- جلسات ۱ تا ۱۷ (به‌ویژه ۱۷: حریص و تنبل).

## مدت زمان پیشنهادی

۵۵ دقیقه.

---

## ۱. تعریف

| حریص | تنبل | possessive |
|---|---|---|
| `*` | `*?` | `*+` |
| `+` | `+?` | `++` |
| `?` | `??` | `?+` |
| `{n,m}` | `{n,m}?` | `{n,m}+` |

حریص: «بیشترین، بعد عقب». تنبل: «کمترین، بعد جلو». possessive: «بیشترین، **بدون عقب**».

## ۲. الگوهای جلسه

| # | نیاز | Python | JavaScript |
|---|---|---|---|
| ۱ | نقل‌قول | `^"[^"]*+"$` | `^"[^"]*"$` |
| ۲ | فقط رقم | `^\d++$` | `^\d+$` |
| ۳ | aها و b | `^a*+b$` | `^a*b$` |
| ۴ | ایمیل | `^\w++@\w++\.\w++$` | `^\w+@\w+\.\w+$` |
| ۵ | بلوک ab | `^(?:ab)++$` | `^(?:ab)+$` |
| ۶ | هر خط | `^.*+$` | `^.*$` |

## ۳. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== JavaScript possessive ندارد ===
a*+ → Invalid regular expression: /a*+/: Nothing to repeat
a++ → Invalid regular expression: /a++/: Nothing to repeat
a?+ → Invalid regular expression: /a?+/: Nothing to repeat
a{1,2}+ → Invalid regular expression: /a{1,2}+/: Nothing to repeat
(?:ab)++ → Invalid regular expression: /(?:ab)++/: Nothing to repeat

=== معادل اتمیک با lookahead ===
^"(?=(.*))\1"$ روی "\"abc\"" → false
^"(?=(.*))\1"$ روی "\"\"" → false
^"(.*)"$ روی "abc" → true

=== معادل اتمیک روی رقم ===
^(?=(\d+))\1$ روی "123" → true
^(?=(\d+))\1$ روی "12a" → false
```

Python:

```text
=== possessive برنمی‌گردد ===
^a*+a$ روی 'aaa' → None
^a*a$ روی 'aaa' → 'aaa'

=== نقل‌قول: possessive همه را می‌خورد ===
^".*+"$ روی '"abc"' → None
^".*"$ روی '"abc"' → '"abc"'

=== کلاس نقیض با possessive امن است ===
^"[^"]*+"$ روی '"abc"' → True
^"[^"]*+"$ روی '"a"b"' → False

=== معادل اتمیک (همان چیزی که JS دارد) ===
^"(?=(.*))\1"$ روی '"abc"' → False
^"(?=(.*))\1"$ روی '""' → False
```

### جزءبه‌جزء: `^"[^"]*+"$`

| بخش | معنی |
|---|---|
| `^` | شروع |
| `"` | نقل‌قول باز |
| `[^"]` | هر کاراکتری جز `"` |
| `*+` | صفر یا بیشتر، بدون backtracking |
| `"` | نقل‌قول بسته |
| `$` | پایان |

## ۴. سه یافتهٔ واقعی

**۱) possessive می‌تواند الگو را کاملاً بی‌اثر کند.**

```python
re.search(r'^".*+"$', '"abc"')   # None
re.search(r'^".*"$', '"abc"')    # match
```

`.*+` نقل‌قول پایانی را هم می‌خورد و اجازهٔ برگشت ندارد.

**۲) JavaScript هیچ‌کدام از شکل‌های possessive را قبول نمی‌کند.**

```js
new RegExp('a*+')   // Invalid regular expression: /a*+/: Nothing to repeat
```

و بدتر: اگر الگو را به‌صورت literal بنویسید، فایل در **زمان بارگذاری** می‌شکند، نه در زمان اجرا. برای بررسی، همیشه از `new RegExp` استفاده کنید.

**۳) معادل اتمیک در JS، رفتار یکسان می‌دهد.**

```js
/^"(?=(.*))\1"$/.test('"abc"')   // false
```

lookahead همه را می‌گیرد، `\1` آن را می‌خورد، دیگر برگشتی نیست. جلسهٔ ۱۹ این کار را با `(?>)` ساده می‌کند.

## ۵. پروژه: اعتبارسنج سخت‌گیر

```bash
node project/solution/field-validator.js
py -3 project/solution/field_validator.py
```

JavaScript:

```text
=== اعتبارسنجی ===
{"ok":false,"errors":{"title":"عنوان باید داخل \"...\" باشد","code":"کد باید فقط رقم باشد"},"checked":3}
=== possessive در JS نیست ===
engineSupportsPossessive: false
a*+ → Invalid regular expression: /a*+/: Nothing to repeat
=== معادل اتمیک ===
^"(?=(.*))\1"$ روی '"abc"' → false
```

Python:

```text
=== اعتبارسنجی ===
{"ok":false,"errors":{"title":"عنوان باید داخل \"...\" باشد","code":"کد باید فقط رقم باشد"},"checked":3}
=== possessive برنمی‌گردد ===
^a*+a$ روی "aaa" → None | ^a*a$ → 'aaa'
=== پشتیبانی ===
supports_possessive: True (Python 3.14)
```

## ۶. خطاهای رایج

1. **`.*+` برای محتوای بین جداکننده** → هیچ‌وقت match نمی‌شود.
2. **possessive در JS** → `Nothing to repeat`؛ و literal آن فایل را می‌شکند.
3. **possessive در Go/RE2** → پشتیبانی نمی‌شود؛ RE2 اصلاً backtracking ندارد.
4. **انتظار پشتیبانی در Python 3.10** → `multiple repeat`؛ نسخه را بررسی کنید.
5. **possessive روی چیزی که باید برگردد** → مثل `^a*+a$`.
6. **نبود `supportsPossessive()` در کد مشترک** → رفتار روی مرورگر و سرور یکی نیست.
7. **ترکیب possessive با lookbehind در موتور قدیمی** → پشتیبانی ناقص؛ تست لازم است.

## ۷. تفاوت موتورها در این جلسه

| موضوع | JS | Python 3.11+ | PCRE/PHP/Java | Go (RE2) |
|---|---|---|---|---|
| `*+` | ❌ خطا | ✅ | ✅ | ❌ |
| گروه اتمیک `(?>)` | ❌ | ✅ | ✅ | ❌ |
| معادل lookahead | ✅ | ✅ | ✅ | ✅ |

## ۸. Legacy

- POSIX BRE/ERE possessive ندارد.
- `sed` و `grep` قدیمی برای «بدون برگشت» از کلاس نقیض استفاده می‌کنند: `[^>]*` به‌جای `.*+`.
- `perl` از `*+` و `(?>)` پشتیبانی می‌کند و منبع اصلی این ویژگی است.
- در `awk`، possessive وجود ندارد؛ اگر الگو کند است، باید کلاس را محدود کنید.

## ۹. جمع‌بندی و جلسهٔ بعد

- possessive = بیشترین، بدون عقب.
- روی کلاس نقیض امن است؛ روی `.*` خطرناک.
- JS ندارد؛ معادل اتمیک با lookahead کار می‌کند.
- پشتیبانی را در زمان اجرا بررسی کنید، نه با فرض.

جلسهٔ بعد: **گروه اتمیک** — `(?>...)` و تفاوت دقیقش با possessive.

## اجرای تست‌ها

```bash
node --test          # 13 تست (src + solutions + project)
py -3 -m pytest -q   # 25 تست (src + solutions + project)
```
