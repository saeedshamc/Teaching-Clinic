# جلسهٔ ۳۱ — Java و .NET

Java و .NET دو موتور بزرگ و کاملاً سازگار با PCRE هستند. گروه نام‌دار، lookaround،
`\p{L}` و flagها در هر دو هست؛ فقط سینتکس و API فرق دارد. این جلسه همان الگوها را
در JavaScript و Python هم اجرا می‌کند و یک برنامهٔ Java واقعی را کنارشان می‌گذارد.

## اهداف یادگیری

- گروه نام‌دار را در سه سینتکس بنویسید.
- `\Q...\E` (نقل متن) در Java را بشناسید و معادلش را بسازید.
- تفاوت `Pattern`/`Matcher` با `RegExp` را ببینید.
- بدانید Java possessive و atomic دارد، JS ندارد.
- `Pattern.quote` و `re.escape` یک کار می‌کنند.

## پیش‌نیازها

- جلسات ۱۳، ۲۳ و ۲۸.
- برای اجرای probe: JDK 17 یا بالاتر.

## مدت زمان پیشنهادی

۷۵ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | JS | Python | Java |
|---|---|---|---|---|
| ۱ | گروه نام‌دار | `(?<y>\d{4})` | `(?P<y>\d{4})` | `(?<y>\d{4})` |
| ۲ | lookbehind | `(?<=\$)\d+` | `(?<=\$)\d+` | `(?<=\$)\d+` |
| ۳ | حرف یونیکد | `\p{L}` با `u` | `[^\W\d_]` | `\p{L}` |
| ۴ | flag محدود | `(?i:ab)c` | `(?i:ab)c` | `(?i:ab)c` |
| ۵ | متن نقل‌شده | `3\.14` | `3\.14` | `\Q3.14\E` |
| ۶ | بدون atomic | `<[^>]+>` | `<[^>]+>` | `<[^>]+>` |

## ۲. سه سینتکس، یک معنی

| کار | Java | .NET | Python | JavaScript |
|---|---|---|---|---|
| گروه نام‌دار | `(?<y>...)` | `(?<y>...)` یا `(?'y'...)` | `(?P<y>...)` | `(?<y>...)` |
| بک‌رفرنس | `\k<y>` | `\k<y>` | `(?P=y)` | `\k<y>` |
| نقل متن | `\Q...\E` | ❌ | ❌ | ❌ |
| پرچم کلی | `Pattern.CASE_INSENSITIVE` | `RegexOptions.IgnoreCase` | `re.I` | `i` |
| پرچم موضعی | `(?i:...)` | `(?i:...)` | `(?i:...)` | `(?i:...)` |

.NET نام گروه را با `(?'name'...)` هم می‌پذیرد و گروه‌های متوازن (balancing) دارد؛
Java و Python چنین چیزی ندارند.

## ۳. خروجی واقعی probe در Java 17

```bash
cd probe
javac Probe.java
java Probe
```

```text
named year=2026 month=12
quote 3.14 = true
quote 3x14 = false
lookbehind $12 = true
lookbehind 12$ = false
possessive aa = false
unicode letters = true
replaceAll = axbx
flags i = true
```

`possessive aa = false` یعنی `^a++a$` روی `'aa'` شکست می‌خورد: `a++` همه را
می‌گیرد و برنمی‌گردد. Java مثل Python 3.11+ این را دارد؛ JavaScript ندارد.

## ۴. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== گروه نام‌دار ===
parseMonth('2026-12') → {"year":"2026","month":"12"}
parseMonth('2026-1') → null

=== lookbehind ثابت ===
dollars('$12 and $3') → ["12","3"]
dollars('12$') → []

=== letter و flag محدود ===
letters('سلام') → true
letters('a1') → false
scopedCase('ABc') → true
scopedCase('ABC') → false

=== تگ بدون atomic ===
firstTag('<a><b>') → "<a>"
```

Python:

```text
=== گروه نام‌دار ===
parse_month('2026-12') → {'year': '2026', 'month': '12'}
parse_month('2026-1') → None

=== lookbehind ثابت ===
dollars('$12 and $3') → ['12', '3']
dollars('12$') → []

=== letter و flag محدود ===
letters('سلام') → True
letters('a1') → False
scoped_case('ABc') → True
scoped_case('ABC') → False

=== تگ بدون atomic ===
first_tag('<a><b>') → '<a>'

=== \Q در re نیست ===
re.compile(r'\Qa.b\E') → re.error: bad escape \Q at position 0
عملیات جایگزین: 'a\\.b'
```

## ۵. یافته‌های واقعی این جلسه

**۱) `\Q...\E` فقط در Java (و PCRE) است.** در Python خطای `bad escape \Q` می‌گیری؛
در JS `\Q` به `Q` تبدیل می‌شود و الگو ساکت خراب می‌شود.

**۲) `Pattern.quote` همان کار `re.escape` را می‌کند.** برای ورودی کاربر، همیشه
متن را quote کن.

**۳) lookbehind در Java 17 طول متغیر محدود را هم می‌پذیرد؛** پیش از Java 9 فقط
طول ثابت بود. Python همچنان طول ثابت می‌خواهد.

**۴) group در Java با `m.group("year")` است؛** در .NET با `m.Groups["year"].Value`.
در JS با `m.groups.year` و در Python با `m.group("year")`.

**۵) API جریان دارد.** Java شیء `Matcher` با `find()` جلو می‌رود؛ شبیه `lastIndex`
در JS. `Pattern` خودش حالت ندارد و می‌شود کش کرد.

## ۶. پروژه: خوانندهٔ فایل خواص

```text
parse('theme = dark')          → [{ key: 'theme', value: 'dark', line: 1 }]
getValue('port = 8080', 'port') → '8080'
stripComments('a=1 # note')    → 'a=1 '
isKey('a.b-c')                 → true
unquote('"test"')              → 'test'
summary(...)                   → { count: 3, keys: ['theme', 'port', 'name'] }
```

## ۷. خطاهای رایج

1. **`(?P<name>)` در Java** → خطا؛ `(?<name>)` بنویس.
2. **`\Q` در JS** → به `Q` تبدیل می‌شود؛ escape کن.
3. **lookbehind با طول متغیر در Python** → خطای `fixed-width`.
4. **`\p{L}` بدون `u` در JS** → به `p{L}` تبدیل می‌شود.
5. **`$1` در Java** → Java از `$1` استفاده می‌کند، ولی در replacement باید escape شود.
6. **`Matcher.find()` و انتظار از ابتدا** → `find` از جای فعلی می‌گردد؛ `lookingAt` برای ابتدا.
7. **`Pattern.matches` و متن چندخطی** → کل رشته را می‌سنجد، مثل `fullmatch`.
8. **گروه‌های متوازن .NET در Java** → پشتیبانی نمی‌شود.

## ۸. تفاوت موتورها در این جلسه

| قابلیت | Java 17 | .NET 10 | JS | Python 3.14 |
|---|---|---|---|---|
| `(?<name>)` | ✅ | ✅ | ✅ | ✅ `?P` |
| `(?'name')` | ❌ | ✅ | ❌ | ❌ |
| `\Q...\E` | ✅ | ❌ | ❌ | ❌ |
| possessive | ✅ | ✅ | ❌ | ✅ |
| atomic `(?>...)` | ✅ | ✅ | ❌ | ✅ |
| lookbehind متغیر | ✅ محدود | ✅ | ✅ | ❌ |
| `\p{L}` | ✅ | ✅ | ✅ با `u` | ❌ (`regex` ✅) |
| گروه متوازن | ❌ | ✅ | ❌ | ❌ |

## ۹. Legacy

- `java.util.regex` از Java 1.4 هست.
- `System.Text.RegularExpressions` از .NET 1.0 هست.
- ابزارهایی که به Java وابسته‌اند (Elasticsearch، Kafka) همان سینتکس را دارند.
- در Java، `String.replaceAll` یک regex می‌گیرد، نه متن ساده؛ برای متن ساده `replace` بده.

## ۱۰. جمع‌بندی و جلسهٔ بعد

- Java و .NET هر دو گروه نام‌دار و lookaround دارند.
- `\Q...\E` مخصوص Java است؛ در جاهای دیگر escape کن.
- possessive و atomic در Java و .NET و Python هست، در JS نه.
- API بین موتورها فرق دارد؛ گروه نام‌دار در همه یکی است.
- برای ورودی کاربر همیشه quote/escape کن.

جلسهٔ بعد: **Go (RE2) و Rust** — موتورهای بدون backtracking و پیامدهای آن.

## اجرای تست‌ها

```bash
cd src && node --test                # 12 تست
cd src && py -3 -m pytest -q         # 13 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 7 تست
cd project/solution && py -3 -m pytest -q  # 7 تست
cd probe && javac Probe.java && java Probe
```
