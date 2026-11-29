# تمرین‌های جلسه ۱۰۸ — Drift

## آسان
1. فیلد `priority` (integer با default 0) به جدول Tasks اضافه کنید و در UI نشان دهید.
2. متد `search(String query)` بنویسید که title را با `LIKE` فیلتر کند.

## متوسط
3. جدول `Categories` بسازید و رابطهٔ many-to-one با Tasks برقرار کنید.
4. `schemaVersion` را به ۲ ببرید و `onUpgrade` را برای افزودن ستون `priority` بنویسید.

## سخت
5. `Stream<List<Task>> watchCompleted()` بنویسید که فقط کارهای انجام‌شده را برگرداند.
6. یک `Transaction` بنویسید که چند insert را اتمیک انجام دهد.
