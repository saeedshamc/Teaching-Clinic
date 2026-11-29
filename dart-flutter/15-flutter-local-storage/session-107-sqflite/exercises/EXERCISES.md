# تمرین‌های جلسه ۱۰۷ — sqflite

## آسان
1. به جدول `contacts` فیلد `email` را NOT NULL کنید و در add بگذارید.
2. متد `update` به `ContactRepository` اضافه کنید که نام را تغییر دهد.

## متوسط
3. جدول `tags` بسازید و رابطهٔ many-to-many بین contacts و tags برقرار کنید.
4. `onUpgrade` را برای version=2 بنویسید که ستون `email` را اضافه کند.

## سخت
5. `ContactRepository` را با `Stream<List<Contact>>` بازنویسی کنید که بعد از هر تغییر، لیست را emit کند.
6. یک `join` بنویسید که contacts را با tags برگرداند و در UI به صورت chips نمایش دهد.
