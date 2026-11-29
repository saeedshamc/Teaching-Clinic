# تمرین‌های جلسه ۱۰۹ — Hive

## آسان
1. به `Note` فیلد `tags` (List<String>) اضافه کنید و در TypeAdapter بنویسید.
2. دکمهٔ «پاک کردن همه» اضافه کنید که `_box.clear()` را صدا بزند.

## متوسط
3. چند box جداگانه بسازید: `notes`، `settings`، `cache` و هر کدام TypeAdapter خود را داشته باشد.
4. Hive encryption را با `HiveAesCipher` امتحان کنید و کلید را در secure_storage نگه دارید.

## سخت
5. یک `Repository` برای Note بنویسید که `Stream<List<Note>>` برگرداند و UI با آن کار کند.
6. `NoteAdapter` را طوری تغییر دهید که version داشته باشد و migration برای فیلدهای جدید بنویسید.
