# تمرین‌ها — جلسهٔ ۱۰۳

## آسان
1. `WebhookManager` را برای wildcard events (`*`) تست کنید.
2. `unsubscribe` را برای nonexistent subscription تست کنید.

## متوسط
3. `RETRY_DELAYS` را با exponential backoff formula پیاده کنید — `base * 2^attempt`.
4. `emit` را برای batch events extend کنید — `emit_many(events)`.

## سخت
5. `WebhookReceiver` بسازید — endpoint که signature verify می‌کند.
6. Dead letter queue برای failed deliveries بعد از MAX_RETRIES اضافه کنید.
