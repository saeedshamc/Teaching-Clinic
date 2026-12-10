# پروژهٔ جلسهٔ ۳۴ — تجزیه‌گر ورودی کاربر

ورودی کاربر پر از کاراکتر خاص است. این پروژه با API جاوااسکریپت آن را امن
تجزیه می‌کند: شمارهٔ تلفن، عددها، جایگاه واژه‌ها و الگوی امن.

## کارها

1. `parsePhone(text)` بنویس که `area` و `num` را با گروه نام‌دار بدهد.
   `'021-1234'` → `{ area: '021', num: '1234' }`
2. `allNumbers(text)` بنویس که همهٔ عددها را بدهد.
   `'a1b22'` → `['1', '22']`
3. `maskDigits(text)` بنویس که هر رقم را با `#` بپوشاند.
4. `safeMatch(value, candidate)` بنویس که متن را escape کند و برابر بودن را بسنجد.
   `('a.b', 'a.b')` → `true`، `('a.b', 'axb')` → `false`
5. `splitHead(text, limit)` بنویس که بقیهٔ متن را در تکهٔ آخر نگه دارد.
   `('a,b,c', 2)` → `['a', 'b,c']`
6. `wordPositions(text)` بنویس که هر واژه را با جایگاه بدهد.
7. `groupSpans(text)` بنویس که بازهٔ گروه‌های `word` و `num` را با `d` بدهد.
8. تست بنویس: `node --test` و `py -3 -m pytest -q`.

## نکتهٔ پیاده‌سازی

- برای escape از `RegExp.escape` استفاده کن.
- `d` flag فقط برای گرفتن جایگاه است.
- `$<name>` در `replace` به گروه نام‌دار اشاره می‌کند.
- حد `split` را خودت نرمال کن؛ JS و Python یکی نیستند.

## نمونهٔ خروجی

```text
parsePhone('021-1234')     → { area: '021', num: '1234' }
parsePhone('21-1234')      → null
allNumbers('a1b22')        → ['1', '22']
maskDigits('a1b22')        → 'a#b##'
safeMatch('a.b', 'axb')    → false
splitHead('a,b,c', 2)      → ['a', 'b,c']
wordPositions('ab 12 cd')  → [{ text: 'ab', index: 0 }, { text: 'cd', index: 6 }]
groupSpans('ab-12')        → { word: [0, 2], num: [3, 5] }
```

## پرسش پایانی

چرا `safeMatch` باید متن را escape کند؟ اگر `RegExp.escape` در محیطی نبود،
چه کار می‌کردی؟
