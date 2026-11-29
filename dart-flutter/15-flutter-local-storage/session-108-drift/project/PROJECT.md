# پروژه جلسه ۱۰۸ — Drift Task Manager

## صورت پروژه
یک اپ مدیریت وظیفه با Drift بسازید:
1. جدول `Tasks` با `id`, `title`, `description`, `completed`, `priority`, `createdAt`
2. Stream-based UI: هر تغییر در DB بلافاصله در UI دیده شود
3. فیلتر: همه / فعال / انجام‌شده / با priority بالا
4. جستجو در عنوان
5. دکمهٔ «حذف انجام‌شده‌ها» (bulk delete)

## راهنمای پیاده‌سازی
- ابتدا `app_database.dart` را با `@DriftDatabase` بنویسید
- `dart run build_runner build` را اجرا کنید تا `.g.dart` ساخته شود
- در UI از `StreamBuilder` با `db.select(db.tasks).watch()` استفاده کنید
- `schemaVersion` را ۱ بگذارید
