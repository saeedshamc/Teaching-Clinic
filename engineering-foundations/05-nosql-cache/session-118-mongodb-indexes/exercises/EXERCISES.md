# تمرین‌ها — جلسهٔ ۱۱۸

## آسان
1. `create_ttl_index` را برای `sessions` collection با `expires_at` field تست کنید.
2. `esr_recommendation` را برای pure sort query تست کنید — بدون filters.

## متوسط
3. `partial_index` اضافه کنید — فقط `status=active` documents.
4. `covered_query` تست کنید — query که فقط index scan می‌کند.

## سخت
5. `index_usage_stats` پیاده کنید — `$indexStats` aggregation.
6. `hint()` استفاده کنید — force specific index برای problematic query.
