# تمرین‌ها — جلسهٔ ۱۰۰

## آسان
1. `BulkProcessor` را برای PATCH (partial update) extend کنید.
2. `MAX_BATCH` را configurable کنید — constructor param.

## متوسط
3. `dry_run` mode اضافه کنید — validate only، no changes.
4. `BulkResult` را با `failed_indices` summary اضافه کنید.

## سخت
5. Async bulk processing پیاده کنید — queue + status polling.
6. `Idempotency-Key` per item را برای bulk پشتیبانی کنید.
