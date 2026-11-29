# تمرین‌های جلسه ۱۰۰ — JSON Serialization

## آسان
1. مدل `Product` با فیلدهای `id`, `name`, `price` (double), `tags` (List<String>) و `category` (enum) بسازید.
2. `toJson` را طوری بنویسید که `avatarUrl` اگر null بود در خروجی نیاید.

## متوسط
3. یک مدل `Team` بسازید که شامل `List<User>` باشد و `fromJson`/`toJson` تو در تو درست کار کند.
4. تابع `parseUserSafe(Map json)` بنویسید که اگر هر فیلد لازم گم شده بود، `FormatException` با نام فیلد پرتاب کند.

## سخت
5. یک `fromJson` برای پاسخ صفحه‌بندی‌شده بنویسید: `{"data": [...], "page": 1, "totalPages": 5}` → مدل `PagedResult<T>` جنریک.
6. برای مدل `User` از `json_serializable` استفاده کنید (codegen را اجرا کنید) و تفاوت را با نسخهٔ دستی مقایسه کنید.
