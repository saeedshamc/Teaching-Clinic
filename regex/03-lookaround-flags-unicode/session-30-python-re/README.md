# جلسهٔ ۳۰ — Python `re` و `regex`

ماژول `re` استاندارد است و همه‌جا هست. ماژول `regex` همان API را دارد و چند قابلیت
بیشتر: property یونیکد (`\p{L}`)، تطابق هم‌پوشان، تطابق فازی، `\K` و کنترل نسخه.
این جلسه پنج تابع اصلی `re` را با مثال واقعی نشان می‌دهد و بعد `regex` را اضافه می‌کند.

## اهداف یادگیری

- تفاوت `match`، `search` و `fullmatch` را بدانید.
- `finditer` و `groupdict` را به کار ببرید.
- `sub` با تابع و `split` با `maxsplit` را ببینید.
- `re.escape` را برای ورودی کاربر به کار ببرید.
- بدانید `regex` چه چیزی بیشتر دارد و چرا گاهی لازم است.

## پیش‌نیازها

- جلسات ۱۱ تا ۱۴، ۲۶ و ۲۹.
- برای بخش `regex`: `pip install regex` (در این سیستم نصب است).

## مدت زمان پیشنهادی

۷۵ دقیقه.

---

## ۱. الگوهای جلسه

| # | نیاز | الگو | تابع |
|---|---|---|---|
| ۱ | تطابق کامل | `^\d+$` | `fullmatch` |
| ۲ | اولین عدد | `\d+` | `search` |
| ۳ | جفت نام‌دار | `(?P<key>\w+)=(?P<value>\w+)` | `finditer` |
| ۴ | عدد در متن | `\d+` | `finditer` |
| ۵ | جداکنندهٔ کاما | `,` | `split` |
| ۶ | متن خاص | `a\.b` | `escape` |

## ۲. سه تابع تطابق

| تابع | از کجا | شرط |
|---|---|---|
| `match` | ابتدای رشته | ادامهٔ متن آزاد است |
| `search` | هر جای رشته | اولین تطابق |
| `fullmatch` | کل رشته | هیچ کاراکتر اضافه نماند |

```text
match(r'\d+', '12ab')   → '12'
match(r'\d+', 'ab12')   → None
search(r'\d+', 'ab12')  → '12'
fullmatch(r'\d+', '123') → match
fullmatch(r'\d+', '123a') → None
```

## ۳. خروجی واقعی این جلسه

```bash
cd src
py -3 demo.py
node demo.js
```

Python:

```text
=== جلسهٔ ۳۰: Python re و regex ===
نسخهٔ regex: 2026.11.15
تعداد الگوها: 6

=== match، search، fullmatch ===
'12ab' → {'match': '12', 'search': '12'}
full_digits('123a') → False
re.fullmatch(r'\d+', '123') → <re.Match object; span=(0, 3), match='123'>

=== finditer و گروه‌های نام‌دار ===
first_number('ab12cd') → {'match': '12', 'index': 2}
pairs_named('a=1 x=22') → [{'key': 'a', 'value': '1', 'span': (0, 3)}, {'key': 'x', 'value': '22', 'span': (4, 8)}]
re.findall(r'(\w)(\d)', 'a1b2') → [('a', '1'), ('b', '2')]

=== sub و split ===
replace_numbers('a1b2') → 'a2b3'
split_limited('a,b,c', 1) → ['a', 'b,c']
split_limited('a,b,c', 0) → ['a,b,c']

=== escape ===
escaped_literal('a.b') → True
re.escape('a.b') → 'a\\.b'

=== ماژول regex: property ===
regex.findall(r'\p{L}+', 'سلام abc') → ['سلام', 'abc']
re.findall(r'\d+', '۱۲۳') → ['۱۲۳']

=== ماژول regex: تطابق هم‌پوشان ===
list(regex.finditer('aa', 'aaaa', overlapped=True)) → [(0, 2), (1, 3), (2, 4)]
re.findall(r'(?=(aa))', 'aaaa') → ['aa', 'aa', 'aa']

=== ماژول regex: تطابق فازی ===
regex.search(r'(?:hello){e<=1}', 'say hallo now') → <regex.Match object; span=(4, 9), match='hallo', fuzzy_counts=(1, 0, 0)>
regex.fullmatch(r'\d+', '۱۲۳') → <regex.Match object; span=(0, 3), match='۱۲۳'>
```

JavaScript (مقایسه):

```text
=== match و search ===
"ab12" → {"match":null,"search":"12"}
"12ab" → {"match":"12","search":"12"}
fullDigits('123a') → false

=== finditer معادل: matchAll ===
firstNumber('ab12cd') → {"match":"12","index":2}
pairsNamed('a=1 x=22') → [{"key":"a","value":"1","span":[0,3]},{"key":"x","value":"22","span":[4,8]}]

=== sub و split ===
replaceNumbers('a1b2') → "a2b3"
splitLimited('a,b,c', 1) → ["a","b,c"]

=== escape ===
escapedLiteral('a.b') → true
متن بدون escape: /^a.b$/.test('axb') → true
```

## ۴. یافته‌های واقعی این جلسه

**۱) `findall` با یک گروه، فقط گروه را می‌دهد.** با دو گروه، تاپل می‌دهد:

```text
re.findall(r'(\w)(\d)', 'a1b2') → [('a', '1'), ('b', '2')]
```

برای جایگاه، `finditer` و `m.span()` لازم است.

**۲) `maxsplit=0` یعنی بدون حد.** `re.split(',', s, maxsplit=0)` همه را می‌شکند،
نه هیچ. برای «بدون برش» باید خودت بررسی کنی:

```text
split_limited('a,b,c', 0) → ['a,b,c']
```

**۳) `re.escape` نقطه را دو برابر نشان می‌دهد.** در متن چاپی `'a\\.b'` می‌بینی،
چون `repr` بک‌اسلش را escape می‌کند. الگوی واقعی `a\.b` است.

**۴) `regex` هم‌پوشان را ساده می‌کند.** در `re` باید lookahead با گروه بنویسی:

```text
list(regex.finditer('aa', 'aaaa', overlapped=True)) → [(0, 2), (1, 3), (2, 4)]
re.findall(r'(?=(aa))', 'aaaa') → ['aa', 'aa', 'aa']
```

**۵) تطابق فازی یک خطای اضافه هم می‌پذیرد.** `(?:hello){e<=1}` روی `'say hello'`
خودِ فاصله را هم جزء تطابق می‌گیرد:

```text
{'match': ' hello', 'span': (3, 9)}
```

برای تطابق دقیق، خطا را صفر بگذار یا با `\b` محدود کن.

**۶) `\d` در Python از همان اول یونیکد است.** رقم فارسی را می‌گیرد.
در JS با `\d` نمی‌شود و `\p{Nd}` لازم است.

## ۵. پروژه: جست‌وجوی هوشمند

```text
namedPairs('a=1 x=2')            → [{key:'a',value:'1'},{key:'x',value:'2'}]
overlappingSpans('aaaa','aa')    → [[0,2],[1,3],[2,4]]
words('سلام abc 42')             → ['سلام', 'abc']
fuzzyContains('say hallo','hello') → { match: 'hallo', span: [4,9] }
splitLimited('a,b;c', 1)         → ['a', 'b;c']
isCode('AB-123')                 → true
```

بخش فازی و property فقط با `regex` کار می‌کند؛ در JS معادل ندارد و در README
همین تفاوت مستند شده است.

## ۶. خطاهای رایج

1. **`match` به‌جای `search`** → اگر الگو از ابتدا شروع نشود، `None` می‌گیری.
2. **انتظار گروه از `findall` بدون گروه** → فقط متن کامل می‌آید.
3. **`maxsplit=0`** → بدون حد است، نه بدون برش.
4. **نبودن `\p{L}` در `re`** → خطای `bad escape`؛ `regex` یا کلاس معادل.
5. **`escape` نکردن ورودی کاربر** → نقطه و پرانتز معنی regex می‌گیرند.
6. **`sub` با رشتهٔ جایگزین دارای `\1` در `re.sub`** → باید raw string باشد.
7. **تطابق فازی بدون حد** → نتیجهٔ عجیب با فاصله و کاراکتر اضافه.
8. **`re` برای بازگشت و `\K`** → پشتیبانی نمی‌شود؛ `regex` هم `\K` دارد ولی بازگشت نه.

## ۷. تفاوت موتورها در این جلسه

| موضوع | Python `re` | Python `regex` | JS |
|---|---|---|---|
| `\p{L}` | ❌ | ✅ | ✅ با `u` |
| هم‌پوشان | با lookahead | `overlapped=True` | با lookahead |
| فازی | ❌ | ✅ `{e<=n}` | ❌ |
| `\K` | ❌ | ✅ | ❌ |
| حالت تطابق | ندارد | ندارد | `lastIndex` |
| `fullmatch` | ✅ | ✅ | با `^...$` |
| بازگشت `(?R)` | ❌ | ✅ | ❌ |

## ۸. Legacy

- `re` از Python 1.5 هست؛ `regex` از ۲۰۰۹.
- `grep -P` همان قابلیت‌های PCRE را دارد و به Python وابسته نیست.
- `pytest` و `unittest` هر دو از `re` برای `assertRaisesRegex` استفاده می‌کنند.

## ۹. جمع‌بندی و جلسهٔ بعد

- `match` لنگر است، `search` نیست، `fullmatch` کل رشته را می‌خواهد.
- `finditer` جایگاه و گروه می‌دهد؛ `findall` فقط متن یا گروه.
- `sub` با تابع، جایگزینی شرطی می‌سازد.
- `re.escape` برای ورودی کاربر واجب است.
- `regex` property، هم‌پوشان و فازی را اضافه می‌کند.

جلسهٔ بعد: **Java و .NET** — سینتکس، API و تفاوت‌های موتور.

## اجرای تست‌ها

```bash
cd src && node --test                # 14 تست
cd src && py -3 -m pytest -q         # 15 تست
cd solutions && node --test          # 8 تست
cd solutions && py -3 -m pytest -q   # 8 تست
cd project/solution && node --test   # 5 تست
cd project/solution && py -3 -m pytest -q  # 7 تست
```
