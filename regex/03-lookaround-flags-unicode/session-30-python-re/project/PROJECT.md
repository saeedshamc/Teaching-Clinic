# پروژهٔ جلسهٔ ۳۰ — جست‌وجوی هوشمند

این پروژه API پایتون را در یک ابزار جست‌وجو جمع می‌کند: جفت کلید و مقدار، تطابق
هم‌پوشان، واژه‌های یونیکد و جست‌وجوی فازی. بخش فازی و property فقط با `regex`
کار می‌کند.

## کارها

1. `namedPairs(text)` بنویس که جفت‌های `key=value` را با گروه نام‌دار بدهد.
   `'a=1 x=2'` → `[{key:'a',value:'1'},{key:'x',value:'2'}]`
2. `overlappingSpans(text, word)` بنویس که همهٔ بازه‌های هم‌پوشان را بدهد.
   `('aaaa', 'aa')` → `[(0,2),(1,3),(2,4)]`
3. `words(text)` بنویس که واژه‌های یونیکد را با `\p{L}` بدهد.
   `'سلام abc 42'` → `['سلام', 'abc']`
4. `fuzzyContains(text, word, maxErrors=1)` بنویس که با یک خطا هم تطابق بدهد.
   `('say hallo', 'hello')` → `{ match: 'hallo', span: (4,9) }`
5. `splitLimited(text, limit)` بنویس که حداکثر `limit` بار ببرد.
   `('a,b;c', 1)` → `['a', 'b;c']`
6. `isCode(text)` بنویس که فقط `XX-123` را قبول کند.
7. تست بنویس: `node --test` و `py -3 -m pytest -q`.

## نکتهٔ پیاده‌سازی

- `pip install regex` برای بخش فازی و property لازم است.
- `{e<=n}` یعنی حداکثر `n` خطا (درج، حذف، جانشینی).
- برای تطابق هم‌پوشان در `re` از lookahead با گروه استفاده کن.
- `maxsplit=0` در پایتون یعنی بدون حد؛ خودت بررسی کن.

## نمونهٔ خروجی

```text
namedPairs('a=1 x=2')              → [{'key': 'a', 'value': '1'}, {'key': 'x', 'value': '2'}]
overlappingSpans('aaaa', 'aa')     → [(0, 2), (1, 3), (2, 4)]
words('سلام abc 42')               → ['سلام', 'abc']
fuzzyContains('say hallo', 'hello') → {'match': 'hallo', 'span': (4, 9)}
fuzzyContains('say hello', 'hello') → {'match': ' hello', 'span': (3, 9)}
splitLimited('a,b;c', 1)           → ['a', 'b;c']
isCode('AB-123')                   → true
```

## پرسش پایانی

چرا `fuzzyContains('say hello', 'hello')` فاصله را هم جزء تطابق می‌گیرد؟
برای حذف این اثر چه تغییری در الگو لازم است؟
