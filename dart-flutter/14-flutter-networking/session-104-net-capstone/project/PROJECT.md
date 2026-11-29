# پروژه جلسه ۱۰۴ — News Reader

این جلسه یک پروژهٔ کامل است — صورت پروژه در `README.md` آمده.

## راهنمای پیاده‌سازی
1. ابتدا مدل `Article` و `fromJson` را بسازید
2. `Cache` را با `SharedPreferences` پیاده کنید
3. `ArticleRepository` را با network-first + cache-fallback بسازید
4. UI را با state مدیریت کنید (setState کافی است)
5. دکمه‌های Load و Refresh را وصل کنید

## تست دستی
- Load را بزنید → باید اخبار بیاید
- Refresh را بزنید → کش پاک و دوباره fetch
- اینترنت را قطع کنید و Load را بزنید → باید دادهٔ کش بیاید با بنر «داده قدیمی»
