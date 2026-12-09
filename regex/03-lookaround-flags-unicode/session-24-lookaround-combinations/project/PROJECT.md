# پروژهٔ جلسهٔ ۲۴ — یابندهٔ تطابق هم‌پوشان

`match` با flag `g` تطابق‌های هم‌پوشان را نمی‌بیند، چون بعد از هر تطابق جلو می‌رود.
lookahead این محدودیت را برمی‌دارد: تطابق خالی است، پس موتور همیشه یک کاراکتر جلو می‌رود
و هیچ پنجره‌ای جا نمی‌ماند.

## کارها

1. `findOverlaps(text, word)` بنویس که همهٔ جایگاه‌های هم‌پوشان یک واژه را بدهد.
   `findOverlaps('aaaa', 'aa')` → `[0, 1, 2]`
   `findOverlaps('abab', 'ab')` → `[0, 2]`
2. `countPlain(text, word)` بنویس که تطابق‌های غیرهم‌پوشان را بشمارد.
   `countPlain('aaaa', 'aa')` → `2`
3. `windows(text, size)` بنویس که همهٔ پنجره‌های هم‌پوشان با طول دلخواه را بدهد.
   `windows('abcd', 2)` → `['ab', 'bc', 'cd']`
4. `isValidWord(word)` بنویس که فقط حروف و رقم را قبول کند، بدون فاصله و علامت.
5. تست بنویس: `node --test` و `py -3 -m pytest -q`.

## نکتهٔ پیاده‌سازی

واژه را escape کن و در `(?=(...))` بگذار. طول پنجره با `{n}` ساخته می‌شود.

## نمونهٔ خروجی

```text
findOverlaps('aaaa', 'aa')  → [0,1,2]
countPlain('aaaa', 'aa')    → 2
windows('abcd', 2)          → ["ab","bc","cd"]
windows('ab', 5)            → []
isValidWord('abc123')       → true
isValidWord('ab c')         → false
```

## پرسش پایانی

چرا `findOverlaps` با `indexOf` در حلقه کندتر از lookahead است، ولی نتیجه یکی است؟
