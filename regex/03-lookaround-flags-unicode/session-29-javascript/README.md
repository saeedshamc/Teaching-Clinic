# جلسهٔ ۲۹ — موتور و API جاوااسکریپت

در JavaScript الگو یک شیء `RegExp` است و `g` آن را **حالت‌دار** می‌کند: شیء یادش می‌ماند
تا کجا خوانده است (`lastIndex`). همین یک ویژگی، بیشتر باگ‌های regex در JS را می‌سازد.
این جلسه API را با مثال واقعی نشان می‌دهد و رفتار Python را کنارش می‌گذارد.

## اهداف یادگیری

- `exec` با `g` و نقش `lastIndex` را بفهمید.
- تفاوت `match`، `matchAll` و `exec` را بدانید.
- بدانید `replace` بدون `g` فقط اولی را عوض می‌کند.
- `split` با گروه را ببینید.
- `y` (sticky) را به کار ببرید.
- رفتار `$&` و تابع جایگزین را بشناسید.

## پیش‌نیازها

- جلسات ۱۱ تا ۱۴ و ۲۵.

## مدت زمان پیشنهادی

۷۵ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو | flag |
|---|---|---|---|
| ۱ | رقم‌ها | `\d+` | `g` |
| ۲ | سرخط مارک‌داون | `^[ \t]*#+[ \t]*(.+)$` | `gm` |
| ۳ | کلید و مقدار | `(\w+)=(\w+)` | `g` |
| ۴ | گروه نام‌دار | `(?<key>\w+):(?<value>\d+)` | `g` |
| ۵ | حرف تکراری | `(\w)\1` | `g` |
| ۶ | فهرست با کاما | `^\w+(?:,\w+)*$` | — |

## ۲. `lastIndex`: قلب ماجرا

```js
const re = /\d+/g;
re.exec('a1 b2');   // ['1'], lastIndex = 2
re.exec('a1 b2');   // ['2'], lastIndex = 5
re.exec('a1 b2');   // null,  lastIndex = 0
```

شیء `re` حالت دارد. اگر همان شیء را جای دیگر استفاده کنی، از وسط متن شروع می‌کند.
راه امن: برای هر کار یک شیء تازه بساز، یا `lastIndex = 0` بگذار.

بدون `g`، `exec` همیشه از ابتدا شروع می‌کند و `lastIndex` را عوض نمی‌کند.

## ۳. `match` یا `matchAll`

```js
'a1b2'.match(/\d+/g)          // ['1', '2']  ← بدون گروه
'a1b2'.match(/(\d)(\w)/g)     // ['1b']      ← گروه‌ها حذف شده‌اند
Array.from('a1b2'.matchAll(/\d+/g), (m) => m[0])   // ['1','2']
```

`match` با `g` فقط متن کامل را می‌دهد. `matchAll` هر تطابق را با گروه‌ها می‌دهد،
ولی **بدون `g` خطا می‌دهد**:

```text
'a1'.matchAll(/\d+/) → TypeError: String.prototype.matchAll called with a non-global RegExp argument
```

## ۴. `replace`

| کار | JS | Python |
|---|---|---|
| اولی | `replace(/a/, '-')` | `sub(r'a', '-', s, count=1)` |
| همه | `replace(/a/g, '-')` | `sub(r'a', '-', s)` |
| grupo | `$1` یا `$&` | `\1` یا `\g<0>` |
| تابع | `(m) => ...` | `lambda m: ...` |

در JS بدون `g` فقط اولی عوض می‌شود. در Python `sub` به‌طور پیش‌فرض همه را عوض می‌کند.

## ۵. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== exec با g حالت دارد ===
exec → "1", lastIndex 2
exec → "2", lastIndex 5
exec → null, lastIndex 0

=== match، matchAll ===
'a1b2'.match(/\d+/g) → ["1","2"]
'a1b2'.match(/(\d)(\w)/g) → ["1b"]
'a1'.matchAll(/\d+/) → TypeError: String.prototype.matchAll called with a non-global RegExp argument
Array.from('a1b2'.matchAll(/\d+/g)) → ["1","2"]

=== replace ===
'banana'.replace(/a/, '-') → "b-nana"
'banana'.replace(/a/g, '-') → "b-n-n-"
'a1b2'.replace(/\d/g, d => d * 2) → "a2b4"
'a1b2'.replace(/\d/, '<$&>') → "a<1>b2"

=== split ===
'a1b2c'.split(/(\d)/) → ["a","1","b","2","c"]
'a1b2c'.split(/\d/) → ["a","b","c"]

=== sticky ===
lastIndex 1 → "12"
lastIndex 0 → null

=== ابزارها ===
numbers('a1b22') → ["1","22"]
headings('# T\ntext\n## S') → ["T","S"]
pairs('a=1 x=2') → [{"key":"a","value":"1"},{"key":"x","value":"2"}]
replaceA('banana') → {"first":"b-nana","all":"b-n-n-"}
doubled('summer a11b') → ["mm","11"]
```

Python:

```text
=== finditer: بدون حالت ===
match '1' در 1
match '2' در 4

=== findall و گروه‌ها ===
re.findall(r'\d+', 'a1b2') → ['1', '2']
re.findall(r'(\d)(\w)', 'a1b2c') → [('1', 'b'), ('2', 'c')]
re.findall(r'(\w)\1', 'summer a11b') → ['m', '1']

=== sub ===
count=1 → {'first': 'b-nana', 'all': 'b-n-n-'}
re.sub(r'(\d)', r'<\1>', 'a1b2') → 'a<1>b<2>'
re.sub(r'\d', lambda d: str(int(d.group(0)) * 2), 'a1b2') → 'a2b4'

=== split ===
re.split(r'(\d)', 'a1b2c') → ['a', '1', 'b', '2', 'c']
re.split(r'\d', 'a1b2c') → ['a', 'b', 'c']

=== ابزارها ===
numbers('a1b22') → ['1', '22']
headings('# T\ntext\n## S') → ['T', 'S']
pairs('a=1 x=2') → [{'key': 'a', 'value': '1'}, {'key': 'x', 'value': '2'}]
replace_a('banana') → {'first': 'b-nana', 'all': 'b-n-n-'}
doubled('summer a11b') → ['m', '1']
```

## ۶. یافته‌های واقعی این جلسه

**۱) `lastIndex` بعد از پایان صفر می‌شود.**

```text
exec → null, lastIndex 0
```

این رفتار عمدی است، ولی اگر بین دو فراخوانی، رشتهٔ دیگری بدهی، نتیجه غافلگیرکننده است.

**۲) `match` با `g` گروه را برنمی‌گرداند.**

```text
'a1b2'.match(/(\d)(\w)/g) → ["1b"]
```

`["1b"]` یعنی فقط متن کامل. برای گروه `matchAll` یا حلقهٔ `exec` لازم است.

**۳) `matchAll` بدون `g` خطا می‌دهد.**

```text
TypeError: String.prototype.matchAll called with a non-global RegExp argument
```

**۴) `split` با گروه، جداکننده را نگه می‌دارد.** `split` با الگوی ساده آن را حذف
می‌کند. Python همان رفتار را با گروه دارد.

**۵) `y` فقط از `lastIndex` می‌خواند.** `/\d+/y` با `lastIndex = 1` روی `'a12b'`
عدد ۱۲ را می‌دهد؛ با `lastIndex = 0` هیچ. برای پیمایش دقیق فایل‌های ساخت‌یافته مفید است.

**۶) Python حالت ندارد.** `finditer` یک تکرارگر تازه می‌دهد و `sub` پیش‌فرض همه را
عوض می‌کند.

## ۷. پروژه: پردازشگر متن

```text
numbers('a1b22')             → ['1', '22']
count('a1b2', '\d')          → 2
titles('# A\ntext\n## B')    → ['A', 'B']
replaceAll('a.b a.b', 'a.b', 'X') → 'X X'
collapse(' a   b\tc ')       → 'a b c'
maskDigits('a1b22')          → 'a#b##'
numberLines('a\nb')          → '1: a\n2: b'
```

## ۸. خطاهای رایج

1. **شیء `g` مشترک بین فراخوانی‌ها** → `lastIndex` باقی می‌ماند؛ شیء تازه بساز.
2. **`match` و انتظار گروه** → `matchAll` یا `exec` لازم است.
3. **`matchAll` بدون `g`** → `TypeError`.
4. **`replace` بدون `g`** → فقط اولی عوض می‌شود.
5. **`$&` در رشتهٔ عادی** → فقط در `replace` معنی دارد.
6. **`\s*` اول الگوی خطی** → خط جدید را هم می‌خورد؛ `[ \t]*` بنویس.
7. **`split` و انتظار جداکننده** → بدون گروه حذف می‌شود.
8. **`lastIndex` دستی و `y`** → اگر مقدار اشتباه بدهی، تطابق از دست می‌رود.

## ۹. تفاوت موتورها در این جلسه

| موضوع | JS | Python | PCRE |
|---|---|---|---|
| حالت تطابق | `lastIndex` با `g`/`y` | ندارد | ندارد |
| همهٔ تطابق‌ها | `matchAll` | `finditer` | حلقه |
| جایگزینی همه | `replace(/../g)` | `sub` | `preg_replace` |
| گروه در `replace` | `$1`، `$&` | `\1`، `\g<0>` | `$1` |
| تابع جایگزین | ✅ | ✅ | با `e` (PHP) |

## ۱۰. Legacy

- `String.replaceAll` (بدون regex) فقط رشته می‌گیرد و regex نمی‌پذیرد.
- `RegExp.$1` و `RegExp.lastMatch` ویژگی‌های قدیمی و سراسری‌اند؛ به آن‌ها تکیه نکن.
- در Perl، `=~ /.../g` در زمینهٔ لیستی همه را می‌دهد؛ معادل `matchAll` است.

## ۱۱. جمع‌بندی و جلسهٔ بعد

- `g` شیء را حالت‌دار می‌کند؛ `lastIndex` را بشناس.
- `match` با `g` گروه نمی‌دهد؛ `matchAll` بده.
- `replace` بدون `g` فقط اولی را عوض می‌کند.
- `split` با گروه جداکننده را نگه می‌دارد.
- Python با `finditer` و `sub` همان کارها را بی‌حالت انجام می‌دهد.

جلسهٔ بعد: **Python `re` و `regex`** — همان الگوها، تفاوت‌های API و قابلیت‌های بیشتر.

## اجرای تست‌ها

```bash
cd src && node --test                # 18 تست
cd src && py -3 -m pytest -q         # 16 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 7 تست
cd project/solution && py -3 -m pytest -q  # 7 تست
```
