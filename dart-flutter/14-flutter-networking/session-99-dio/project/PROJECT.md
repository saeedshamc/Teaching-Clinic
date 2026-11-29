# پروژه جلسه ۹۹ — Dio API Layer

## صورت پروژه
یک لایهٔ API با Dio بسازید که:
1. `AuthInterceptor` و `LogInterceptor` داشته باشد
2. متدهای typed برای `getUsers`, `getUser`, `createPost`, `deletePost` داشته باشد
3. یک صفحهٔ UI داشته باشد که لیست کاربران را نشان دهد و دکمهٔ «ایجاد پست» و «حذف» داشته باشد
4. همهٔ خطاها به `DioException` مدیریت شوند و پیام فارسی مناسب نشان دهند

## محدودیت‌ها
- فقط `dio` به عنوان HTTP client
- مدل‌ها را با `fromJson` بنویسید (بدون codegen)
