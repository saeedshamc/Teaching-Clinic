# تمرین‌های جلسه ۱۱۱ — پروژهٔ ذخیره‌سازی

## آسان
1. به `JournalEntry` فیلد `moodNote` (String?) اضافه کنید و در UI نشان دهید.
2. در Settings صفحه، گزینهٔ «حافظهٔ نهفت» (incognito) اضافه کنید که یادداشت‌ها را موقت نگه دارد.

## متوسط
3. `JournalStorage` را طوری تغییر دهید که `Stream<List<JournalEntry>>` برگرداند و UI با StreamBuilder کار کند.
4. `AuthStorage` را با refresh token گسترش دهید.

## سخت
5. export/import کل journal به JSON file اضافه کنید.
6. `JournalEntry` را به‌جای Hive در Drift ذخیره کنید و migration را از Hive بنویسید.
