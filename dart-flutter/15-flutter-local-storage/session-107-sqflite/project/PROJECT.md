# پروژه جلسه ۱۰۷ — Task Manager with sqflite

## صورت پروژه
یک اپ مدیریت وظیفه بسازید که:
1. جدول `tasks` با ستون‌های `id`, `title`, `description`, `completed`, `created_at` داشته باشد
2. CRUD کامل: add, list, toggle complete, delete, edit
3. فیلتر بر اساس «همه / فعال / انجام‌شده»
4. جستجو در عنوان
5. مرتب‌سازی بر اساس تاریخ ایجاد

## ساختار
- `DatabaseHelper` در `lib/db/database_helper.dart`
- `TaskRepository` در `lib/data/task_repository.dart`
- مدل `Task` در `lib/models/task.dart`
- UI در `lib/main.dart`

## نکات
- `version: 1` کافی است
- `completed` را به صورت `INTEGER` (0/1) ذخیره کنید
- `orderBy: 'created_at DESC'` برای لیست
