# جلسهٔ ۳۷ — Java و java.util.regex

این جلسه با JDK 17.0.12 اجرا شد. Java کلاس `Pattern` و `Matcher` دارد،
lookbehind متغیر را می‌پذیرد، `\d` بدون flag فقط ASCII است، و برای quote از
`Pattern.quote` استفاده می‌کند.

## اهداف یادگیری

- `Pattern` و `Matcher` را جدا بسازید تا الگو یک بار کامپایل شود.
- با `(?<name>)` گروه نام‌دار بگیرید.
- `replaceAll` را با `$1` و `${name}` به کار ببرید.
- بدانید `Matcher.quoteReplacement` چه کاری می‌کند.
- محدودیت `\d` و یونیکد را بشناسید.

## الگوها

| # | نیاز | الگو |
|---|---|---|
| ۱ | شمارهٔ تلفن | `^(?<area>\d{3})-(?<num>\d{4})$` |
| ۲ | ریشهٔ کلمه | `\bcat\b` |
| ۳ | تملک | `^a++b$` |
| ۴ | lookbehind | `(?<=ab)c` |
| ۵ | تاریخ با فاصله | `^(?<year>\d{4})\s*-\s*(?<month>\d{2})$` |
| ۶ | رنگ هگزا | `#(?:[0-9a-f]{6})` |

## خروجی واقعی

```text
Java 17.0.12
area → 021
num → 1234
lookbehind متغیر → پذیرفته شد
replaceAll $1 → [ab] 12
replaceAll ${w} → [ab] 12
split limit → [a, b,c]
quoteReplacement → $1
Pattern.quote → \Qa.b\E
Java 13 passed, 0 failed
```

پایتون برای مقایسه:

```text
\Q...\E → re.error: bad escape \Q at position 0
(?<=a+)b → re.error: look-behind requires fixed-width pattern
posessive a++b روی aaab → True
```

## یافته‌های واقعی

**۱) `\d` در Java 17 پیش‌فرض ASCII است.** `Pattern.compile("\\d+")` روی
`'۱۲۳'` نمی‌گیرد. با `Pattern.UNICODE_CHARACTER_CLASS` یا `\p{Nd}` می‌گیرد.
این با Python فرق دارد و شبیه Go است.

**۲) Java lookbehind متغیر را می‌پذیرد.** `(?<=a+)b` کامپایل می‌شود؛ PCRE و
Python رد می‌کنند و JS هم می‌پذیرد.

**۳) `$1` و `${name}` هر دو در `replaceAll` کار می‌کنند.** برای نام، `${w}`
لازم است؛ `$w` فقط یک حرف را می‌خواند.

**۴) `Matcher.quoteReplacement` جایگزینی را خام نگه می‌دارد.** برای گذاشتن
متن `$1` در خروجی لازم است.

**۵) `Pattern.quote` همان `\Q...\E` است.** `Pattern.quote("a.b")` می‌شود
`\Qa.b\E` و در الگو معنی متن می‌دهد.

**۶) `split` با حد، مثل JS حد را تعداد تکه می‌فهمد.** `"a,b,c".split(",", 2)`
می‌شود `[a, b,c]`.

**۷) تملک و atomic هر دو هستند.** `a++` و `(?>a+)` روی `'aaab'` می‌گیرند.

## تفاوت‌ها

| موضوع | Java | Python | PCRE | JS |
|---|---|---|---|---|
| `\d` فارسی | ❌ پیش‌فرض | ✅ | با `u` ✅ | ❌ |
| lookbehind متغیر | ✅ | ❌ | ❌ | ✅ |
| تملک | ✅ | ✅ | ✅ | ❌ |
| quote | `Pattern.quote` | `re.escape` | `preg_quote` | `RegExp.escape` |
| flag کامنت | `COMMENTS` | `re.VERBOSE` | `x` | ❌ |
| backreference جایگزینی | `$1` و `${w}` | `\g<w>` | `$1` | `$<w>` |

## خطاهای رایج

1. **ساختن `Pattern` در حلقه** → کندی؛ یک بار بساز.
2. **`matches()` به‌جای `find()`** → `matches` کل رشته را می‌خواهد.
3. **`$w` برای نام** → فقط یک حرف خوانده می‌شود؛ `${w}` بنویس.
4. **`\d` و رقم فارسی** → flag یونیکد فراموش می‌شود.
5. **`split` با حد صفر** → تکهٔ خالی حذف می‌شود.
6. **`quoteReplacement` فراموش‌شده** → `$` در متن خطا می‌دهد.

## پروژه

تجزیهٔ متن در Java و معادل‌های JS و Python: گروه نام‌دار، جایگزینی واژه،
برش با حد و quote.

## تست‌ها

```bash
javac -d probe/out probe/Probe.java && java -cp probe/out Probe  # 13
cd src && node --test        # 8
cd src && py -3 -m pytest -q # 12
cd solutions && node --test  # 4
cd solutions && py -3 -m pytest -q  # 5
```

## جلسهٔ بعد

**Go و `regexp`** — `MustCompile`، `FindAllStringSubmatch`، `ReplaceAllStringFunc`
و `Longest`.
