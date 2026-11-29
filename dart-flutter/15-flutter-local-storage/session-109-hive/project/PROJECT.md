# پروژه جلسه ۱۰۹ — Hive Note Manager

## صورت پروژه
یک اپ مدیریت یادداشت با Hive بسازید:
1. `Note` model با `id`, `title`, `body`, `tags`, `pinned`, `createdAt`
2. `NoteAdapter` برای TypeAdapter
3. CRUD کامل + pin/unpin + delete
4. جستجو در title/body/tags
5. فیلتر: همه / pin شده / بدون pin
6. `Stream<List<Note>>` برای reactive UI

## راهنمای پیاده‌سازی
- `Hive.initFlutter()` و `registerAdapter` را در `main` قبل از `runApp` بگذارید
- Box را یک بار `openBox` کنید و در State نگه دارید
- `box.watch()` یا `box.listenable()` برای UI reactive
- TypeAdapter را با `read`/`write` بنویسید
