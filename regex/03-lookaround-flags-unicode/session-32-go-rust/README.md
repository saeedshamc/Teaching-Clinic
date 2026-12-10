# جلسهٔ ۳۲ — Go (RE2) و Rust

Go از موتور RE2 استفاده می‌کند و crate `regex` در Rust هم از خانوادهٔ RE2 است.
این دو موتور backtracking ندارند: الگو را به ماشین حالت تبدیل می‌کنند و در زمان
خطی اجرا می‌کنند. بها این است که lookaround، backreference، possessive و atomic
ندارند. این جلسه الگوهای سازگار با RE2 را می‌سازد و با probe واقعی در Go 1.26 و
Rust 1.98 نشان می‌دهد چه چیزی کار می‌کند و چه چیزی نه.

## اهداف یادگیری

- بدانید RE2 چه چیزی ندارد و چرا.
- الگو را بدون lookahead و backreference بازنویسی کنید.
- named group را در Go و Rust به کار ببرید.
- تفاوت `\d` در Go و Rust را ببینید.
- بدانید چرا RE2 برای ورودی نامطمئن امن است.

## پیش‌نیازها

- جلسات ۲۲ تا ۲۴ و ۲۸.
- Go 1.26 و Rust 1.98 (برای probe).

## مدت زمان پیشنهادی

۷۵ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو | نکته |
|---|---|---|---|
| ۱ | حرف یونیکد | `\p{L}+` | در هر چهار موتور |
| ۲ | گروه نام‌دار | `(?P<year>\d{4})` | Go و Rust؛ JS `(?<year>)` |
| ۳ | واژهٔ کامل | `^cat$` | با `\b` در متن |
| ۴ | فهرست csv | `\w+(?:,\w+)*` | بدون backreference |
| ۵ | عدد محدود | `\d{1,10}` | حد بالا بگذار |
| ۶ | متن خاص | `a\.b` | escape یکسان |

## ۲. خروجی واقعی probe در Go 1.26

```bash
cd probe/go
go run main.go
```

```text
lookahead: error parsing regexp: invalid or unsupported Perl syntax: `(?=`
backref: error parsing regexp: invalid escape sequence: `\1`
atomic: error parsing regexp: invalid or unsupported Perl syntax: `(?>`
named: 2026
letters: true
digits: false
nd: true
word boundary: true
greedy: true
```

## ۳. خروجی واقعی probe در Rust 1.98

```bash
cd probe/rust
cargo run --offline
```

```text
lookahead: error: look-around, including look-ahead and look-behind, is not supported
backref: error: backreferences are not supported
named: 2026
letters: true
digits: true
word boundary: true
greedy: true
```

## ۴. یافته‌های واقعی این جلسه

**۱) Go حتی الگو را نمی‌سازد.** lookahead، backreference و atomic در Go خطای
زمان کامپایل الگو می‌دهند، نه خطای زمان اجرا.

**۲) Rust هم همان محدودیت را دارد،** با پیام روشن‌تر:
`backreferences are not supported`.

**۳) `\d` در Go و Rust یکی نیست.** در Go فقط `0-9` است:

```text
digits: false   ← Go روی '۱۲۳'
digits: true    ← Rust روی '۱۲۳'
```

Rust به‌طور پیش‌فرض یونیکد است و رقم فارسی را می‌گیرد. Go برای رقم یونیکد
`\p{Nd}` می‌خواهد.

**۴) `\b` در هر دو کار می‌کند.** مرز واژه از RE2 نیست و مشکلی ندارد.

**۵) بازنویسی lookahead ساده است.** «cat که بعدش s نیست»:

```js
/^cat(?!s)$/          // با lookahead
/^cat(?:[^s]|$)$/     // بدون lookahead، سازگار با RE2
```

هر دو روی `'cats'` رد می‌شوند و روی `'cat'` قبول.

**۶) backreference را با کد جایگزین کن.** «واژهٔ تکراری» در RE2 ممکن نیست؛
واژه‌ها را با `\w+` جدا کن و در کد مقایسه کن. جلسهٔ ۱۴ نمونهٔ آن را دارد.

## ۵. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== ابزارها ===
letters('سلام') → true
letters('a1') → false
year('2026') → "2026"
isWholeCat('cats') → false
isCsvList('a,b,c') → true
catNotS('cat') → true
catNotS('cats') → false
catNotS('catx') → true

=== بازنویسی بدون lookaround ===
/^cat(?!s)$/.test('cats') → false
/^cat(?:[^s]|$)$/.test('cats') → false
/^cat(?:[^s]|$)$/.test('cat') → true
```

Python:

```text
=== ابزارها ===
letters('سلام') → True
letters('a1') → False
year('2026') → '2026'
is_whole_cat('cats') → False
is_csv_list('a,b,c') → True
cat_not_s('cat') → True
cat_not_s('cats') → False
cat_not_s('catx') → True

=== بازنویسی بدون lookaround ===
re.search(r'^cat(?!s)$', 'cats') → None
re.search(r'^cat(?:[^s]|$)$', 'cats') → None
re.search(r'^cat(?:[^s]|$)$', 'cat') → <re.Match object; span=(0, 3), match='cat'>
```

## ۶. پروژه: پردازشگر متن قابل حمل

```text
extractYears('in 2026 and 1999') → ['2026', '1999']
splitCsv('a,b')                  → ['a', 'b']
isCsv('a,b')                     → true
isBounded('1234567890')          → true
countWhole('cat scatter cat','cat') → 2
firstWord('12 سلام abc')         → 'سلام'
```

همهٔ این توابع در Go و Rust هم قابل پیاده‌سازی‌اند، چون از lookaround و
backreference استفاده نمی‌کنند.

## ۷. خطاهای رایج

1. **lookahead در Go** → خطای `unsupported Perl syntax`.
2. **backreference در Rust** → خطای `backreferences are not supported`.
3. **`\d` در Go برای رقم فارسی** → `false`؛ `\p{Nd}` بده.
4. **atomic یا possessive در RE2** → پشتیبانی نمی‌شود.
5. **`(?<name>)` در Go** → Go `(?P<name>)` می‌خواهد.
6. **الگوی بدون حد برای متن طولانی** → `{1,1000}` بگذار.
7. **انتظار خطای زمان اجرا** → Go در زمان کامپایل الگو خطا می‌دهد.
8. **`ReplaceAllString` با `$1`** → در Go باید `$1` یا `${1}` بنویسی، نه `\1`.

## ۸. تفاوت موتورها در این جلسه

| قابلیت | Go (RE2) | Rust `regex` | JS | Python |
|---|---|---|---|---|
| lookaround | ❌ | ❌ | ✅ | ✅ |
| backreference | ❌ | ❌ | ✅ | ✅ |
| possessive/atomic | ❌ | ❌ | ❌ | ✅ |
| named group | `(?P<n>)` | `(?P<n>)` | `(?<n>)` | `(?P<n>)` |
| `\p{L}` | ✅ | ✅ | ✅ با `u` | ❌ (`regex` ✅) |
| `\d` یونیکد | ❌ | ✅ | ❌ | ✅ |
| زمان اجرا | خطی | خطی | backtracking | backtracking |

## ۹. Legacy

- RE2 از ۲۰۱۰ در Google ساخته شد؛ Go از ۲۰۰۹ آن را دارد.
- `grep` معمولی backtracking دارد؛ برای متن نامطمئن `ripgrep` امن‌تر است.
- Rust `regex` الهام‌گرفته از RE2 است و همان تضمین زمان خطی را می‌دهد.
- در Go، `regexp.MustCompile` در بستهٔ سطح بالا صدا می‌زند؛ در سرور از `Compile` استفاده کن.

## ۱۰. جمع‌بندی و جلسهٔ بعد

- RE2 و Rust backtracking ندارند؛ در عوض امن و خطی‌اند.
- lookahead و backreference را با کلاس نقیض و کد جایگزین کن.
- `\d` در Go و Rust یکسان نیست؛ `\p{Nd}` صریح‌تر است.
- named group در هر دو `(?P<name>)` است.
- برای ورودی کاربر، موتور بدون backtracking انتخاب امن است.

جلسهٔ بعد: **POSIX BRE/ERE** — ریشهٔ تاریخی regex در grep و sed.

## اجرای تست‌ها

```bash
cd src && node --test                # 13 تست
cd src && py -3 -m pytest -q         # 13 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 6 تست
cd project/solution && py -3 -m pytest -q  # 6 تست
cd probe/go && go run main.go
cd probe/rust && cargo run --offline
```
