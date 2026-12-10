# جلسهٔ ۳۴ — API جاوااسکریپت

جلسهٔ ۲۹ اصول API را نشان داد. این جلسه عمیق‌تر می‌رود: `search` و `-1`،
`matchAll` و تکرارگر، flag `d` برای جایگاه گروه‌ها، `RegExp.escape` تازه،
`replaceAll` و شرط `g`، و `split` با حد. رفتار Python هم کنارش آمده است.

## اهداف یادگیری

- تفاوت `search` و `test` و `exec` را بدانید.
- با flag `d` جایگاه هر گروه را بگیرید.
- `RegExp.escape` را برای ورودی کاربر به کار ببرید.
- بدانید `replaceAll` با regex بدون `g` خطا می‌دهد.
- `split` با حد را دقیق بفهمید.
- جایگزین پایتونی هر تابع را بشناسید.

## پیش‌نیازها

- جلسات ۱۳، ۲۵ و ۲۹.

## مدت زمان پیشنهادی

۶۰ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو | flag |
|---|---|---|---|
| ۱ | گروه نام‌دار | `(?<word>[A-Za-z]+)` | `g` |
| ۲ | شمارهٔ تلفن | `^(?<area>\d{3})-(?<num>\d{4})$` | — |
| ۳ | جایگاه حروف | `[A-Za-z]+` | `g` |
| ۴ | رقم | `\d` | `g` |
| ۵ | کاما | `,` | `g` |
| ۶ | متن خاص | `^a\.b$` | — |

## ۲. `search` عدد می‌دهد، نه تطابق

```js
'ab12'.search(/\d+/);   // 2
'ab'.search(/\d/);      // -1
```

اگر `-1` را با شرط `if (index)` بررسی کنی، جایگاه ۰ را از دست می‌دهی.
همیشه `!== -1` بنویس.

## ۳. `d` flag: جایگاه گروه‌ها

```js
const m = /(?<w>\w+)-(?<n>\d+)/d.exec('ab-12');
m.indices[0];          // [0, 5]
m.indices.groups.w;    // [0, 2]
m.indices.groups.n;    // [3, 5]
```

در Python معادلش `m.span()` و `m.span('w')` است.

## ۴. `RegExp.escape`

```js
RegExp.escape('a.b');   // '\\x61\\.b'
```

این تابع از ES2025 است و در Node 24 هست. حرف اول را هم به `\x61` تبدیل می‌کند؛
برای الگو درست است، ولی خروجی زیبا نیست.

## ۵. خروجی واقعی این جلسه

```bash
cd src
node demo.js
py -3 demo.py
```

JavaScript:

```text
=== search و جایگاه ===
'ab12'.search(/\d+/) → 2
'ab'.search(/\d/) → -1
searchIndex('ab12', '\\d+') → 2

=== matchAll و گروه‌ها ===
  match "ab" در 0
  match "cd" در 6
namedGroups('021-1234') → {"area":"021","num":"1234"}
positions('ab 12 cd') → [{"text":"ab","index":0},{"text":"cd","index":6}]

=== d flag: جایگاه گروه ===
indices [0,5]
group w [0,2]
group n [3,5]

=== replace و replaceAll ===
'a1b2'.replace(/\d/g, d => d * 2) → "a2b4"
doubleDigits('a1b2') → "a2b4"
'aa'.replaceAll(/a/g, 'b') → "bb"
'aa'.replaceAll(/a/, 'b') → TypeError: String.prototype.replaceAll called with a non-global RegExp argument
'ab'.replace(/(?<x>a)/, '<$<x>>') → "<a>b"

=== split و escape ===
splitLimit('a,b,c', 2) → ["a","b,c"]
splitLimit('a,b,c', 1) → ["a,b,c"]
RegExp.escape('a.b') → "\\x61\\.b"
typeof RegExp.escape → function
```

Python:

```text
=== search و جایگاه ===
search_index('ab12', r'\d+') → 2
search_index('ab', r'\d') → None
re.search(r'\d+', 'ab12').start() → 2

=== finditer و گروه‌ها ===
  match 'ab' در 0
  match 'cd' در 6
named_groups('021-1234') → {'area': '021', 'num': '1234'}
positions('ab 12 cd') → [{'text': 'ab', 'index': 0}, {'text': 'cd', 'index': 6}]

=== span به‌جای indices ===
span() = (0, 5), span('w') = (0, 2), span('n') = (3, 5)

=== sub و split ===
double_digits('a1b2') → 'a2b4'
split_limit('a,b,c', 2) → ['a', 'b,c']
split_limit('a,b,c', 1) → ['a,b,c']
re.escape('a.b') → 'a\\.b'
```

## ۶. یافته‌های واقعی این جلسه

**۱) `search` برای «نبود» منفی یک می‌دهد.** جایگاه صفر با `if (index)` از دست
می‌رود؛ `index !== -1` درست است.

**۲) `indices` شیئی با prototype تهی است.** `deepStrictEqual` با شیء معمولی
شکست می‌خورد؛ با `{ ...m.indices.groups }` مقایسه کن.

**۳) `replaceAll` با regex بدون `g` خطا می‌دهد.**

```text
TypeError: String.prototype.replaceAll called with a non-global RegExp argument
```

**۴) `RegExp.escape` حرف اول را هم escape می‌کند.** `'a.b'` می‌شود `\x61\.b`؛
برای ساختن الگو مهم نیست، برای خواندن خروجی هست.

**۵) `split` در JS حد را جور دیگری می‌فهمد.** `limit` تعداد تکه است، نه تعداد
برش. `re.split` در Python با `maxsplit` کار می‌کند. تابع `splitLimit` این دو را
یکسان می‌کند.

**۶) `$<name>` در `replace` کار می‌کند.** `'ab'.replace(/(?<x>a)/, '<$<x>>')`
می‌شود `'<a>b'`.

## ۷. پروژه: تجزیه‌گر ورودی کاربر

```text
parsePhone('021-1234')     → { area: '021', num: '1234' }
allNumbers('a1b22')        → ['1', '22']
maskDigits('a1b22')        → 'a#b##'
safeMatch('a.b', 'a.b')    → true
safeMatch('a.b', 'axb')    → false
splitHead('a,b,c', 2)      → ['a', 'b,c']
wordPositions('ab 12 cd')  → [{text:'ab',index:0},{text:'cd',index:6}]
groupSpans('ab-12')        → { word: [0,2], num: [3,5] }
```

## ۸. خطاهای رایج

1. **`if (index)` با `search`** → جایگاه ۰ رد می‌شود.
2. **`matchAll` بدون `g`** → `TypeError`.
3. **`replaceAll` با regex بدون `g`** → `TypeError`.
4. **`indices` و مقایسهٔ مستقیم** → prototype تهی است.
5. **`split` و انتظار حد برش** → JS حد را تعداد تکه می‌فهمد.
6. **`RegExp.escape` در مرورگر قدیمی** → وجود ندارد؛ escape دستی بنویس.
7. **`d` flag در موتور قدیمی** → پشتیبانی نمی‌شود؛ `m.index` کافی است.
8. **`$<name>` بدون گروه نام‌دار** → متن خالی می‌شود.

## ۹. تفاوت موتورها در این جلسه

| موضوع | JS | Python | PCRE |
|---|---|---|---|
| جایگاه تطابق | `m.index` | `m.start()` | `-o` و offset |
| جایگاه گروه | `d` flag | `span(name)` | `(?P=)` ندارد |
| escape | `RegExp.escape` | `re.escape` | `\Q` |
| جایگزینی همه | `replace(/../g)` | `sub` | `preg_replace` |
| حد در split | تعداد تکه | `maxsplit` | — |
| `$<name>` | ✅ | `\g<name>` | `${name}` |

## ۱۰. Legacy

- `RegExp.escape` تازه است؛ در کد قدیمی تابع escape دستی هست.
- `String.prototype.replaceAll` از ES2021 است.
- flag `d` از ES2022 است.
- `RegExp.$1` ویژگی سراسری قدیمی است؛ استفاده نکن.

## ۱۱. جمع‌بندی و جلسهٔ بعد

- `search` جایگاه می‌دهد و برای نبود، `-1`.
- `d` جایگاه گروه‌ها را می‌دهد؛ در Python `span`.
- `RegExp.escape` ورودی کاربر را امن می‌کند.
- `replaceAll` با regex به `g` نیاز دارد.
- `split` در دو زبان حد را جور دیگری می‌فهمد.

جلسهٔ بعد: **API پایتون در عمل** — `finditer`، `sub` با تابع، `fullmatch` و
الگوهای کامپایل‌شده.

## اجرای تست‌ها

```bash
cd src && node --test                # 16 تست
cd src && py -3 -m pytest -q         # 14 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 7 تست
cd project/solution && py -3 -m pytest -q  # 7 تست
```
