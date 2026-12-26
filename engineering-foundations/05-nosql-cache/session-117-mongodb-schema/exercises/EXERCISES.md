# تمرین‌ها — جلسهٔ ۱۱۷

## آسان
1. `SchemaValidator` را برای `ObjectId` type هم پشتیبانی کنید.
2. `bucket_pattern` را برای day buckets هم extend کنید — `_id` format.

## متوسط
3. `SchemaValidator` را برای nested objects هم validate کند — `address: {city, zip}`.
4. `computed_pattern` اضافه کنید — virtual fields یا aggregation.

## سخت
5. `migration_tool()` بنویسید — schema v1 → v2 migration script.
6. `schema_evolution()` تست کنید — add field بدون breaking existing docs.
