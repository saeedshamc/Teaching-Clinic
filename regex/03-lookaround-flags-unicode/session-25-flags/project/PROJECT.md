# پروژهٔ جلسهٔ ۲۵ — ابزار فیلتر لاگ

لاگ معمولاً چند خط است و سطح‌ها با حروف بزرگ و کوچک نوشته می‌شوند (`Error`، `ERROR`).
بدون flag باید کل متن را خط‌به‌خط کنی و هر خط را جدا بررسی کنی. با `i` و `m`
همه‌چیز در یک الگو جمع می‌شود.

## کارها

1. `countLevel(log, level)` بنویس که تعداد خط‌های شروع‌شده با `level:` را بشمارد،
   بی‌توجه به بزرگی و کوچکی.
   `countLevel(log, 'error')` → `2`
2. `firstLevelLine(log, level)` بنویس که اولین خط با آن سطح را بدهد یا `null`.
   `firstLevelLine(log, 'error')` → `'Error: disk full'`
3. `hasMessage(log, needle)` بنویس که متن پیام را بی‌توجه به بزرگی و کوچکی پیدا کند.
   `hasMessage(log, 'DISK')` → `true`
4. `isIsoDate(text)` بنویس که فقط `YYYY-MM-DD` را قبول کند.
5. `oneCodePoint(text)` بنویس که بررسی کند متن دقیقاً یک code point است.
6. `countLines(log)` بنویس که خط‌های غیرخالی را بشمارد.
7. تست بنویس: `node --test` و `py -3 -m pytest -q`.

## نکتهٔ پیاده‌سازی

- سطح را escape کن؛ ممکن است `.` یا `(` داشته باشد.
- برای شمارش، `g` هم لازم است: `gim` در JS و `re.I | re.M` در Python.
- `firstLevelLine` به `m` نیاز دارد و به `g` نه.

## نمونهٔ خروجی

```text
countLevel(log, 'error')      → 2
countLevel(log, 'Info')       → 1
firstLevelLine(log, 'error')  → 'Error: disk full'
firstLevelLine(log, 'debug')  → null
hasMessage(log, 'DISK')       → true
hasMessage(log, 'network')    → false
isIsoDate('2026-12-10')       → true
oneCodePoint('😀')            → true
countLines(log)               → 4
```

## پرسش پایانی

اگر سطح در لاگ با فاصله شروع شود (`' Error: x'`)، کدام تغییر در الگو لازم است و
چرا `^` به‌تنهایی کافی نیست؟
