# پروژه جلسه ۱۰۳ — Offline-First Reader

## صورت پروژه
یک اپ خواندنی بسازید که:
1. لیست مقالات را از `https://jsonplaceholder.typicode.com/posts?_limit=10` بگیرد
2. با `CachedApi` (TTL=5min) کش کند
3. در حالت آفلاین ( airplane mode / endpoint نامعتبر) دادهٔ کش را نشان دهد
4. بنر «داده قدیمی» وقتی از کش می‌آید نمایش دهد
5. دکمهٔ refresh برای پاک کردن کش و fetch مجدد داشته باشد

## ساختار
- `CachedApi` در `lib/core/cached_api.dart`
- مدل `Article` در `lib/models/article.dart`
- صفحهٔ اصلی در `lib/main.dart`

## نکات
- `SharedPreferences` را در `initState` async بگیرید
- `mounted` check بعد از هر await
