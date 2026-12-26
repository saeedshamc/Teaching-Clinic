# تمرین‌ها — جلسهٔ ۹۶

## آسان
1. `paginate_offset` را برای 250 items با per_page=50 تست کنید.
2. `apply_sorting` را برای multi-field sort extend کنید — `sort=name,-age`.

## متوسط
3. `apply_filters` را برای `__in` operator extend کنید — `status__in=active,pending`.
4. cursor را با composite key (id, created_at) پیاده کنید.

## سخت
5. `paginate_cursor` را برای descending sort هم پشتیبانی کنید.
6. یک cursor که URL-safe و encrypt شده باشد پیاده کنید — نه فقط base64.
