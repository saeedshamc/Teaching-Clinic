# تمرین‌ها — جلسهٔ ۹۹

## آسان
1. `IdempotencyStore` را با file-based persistence extend کنید.
2. `should_retry` را برای 418 و 451 هم تست کنید.

## متوسط
3. `IdempotentAPI` را برای PATCH هم پشتیبانی کنید — فقط وقتی idempotency-key هست.
4. `backoff_delay` را با full jitter پیاده کنید — `random.uniform(0, delay)`.

## سخت
5. `IdempotencyStore` را با atomic operations پیاده کنید — thread-safe.
6. `Retry-After` HTTP-date format را parse کنید — `Wed, 21 Oct 2025 07:28:00 GMT`.
