# تمرین‌ها — جلسهٔ ۱۰۲

## آسان
1. `JobAPI` را برای `DELETE /operations/{id}` (cancel) extend کنید.
2. `progress` را با callback function update کنید — `func(progress_cb)`.

## متوسط
3. `JobQueue` را با priority queue پیاده کنید — high/normal/low.
4. `list_operations` را با pagination combine کنید.

## سخت
5. `Job` را با retry logic extend کنید — max_retries, backoff.
6. `WebhookNotifier` اضافه کنید — call URL on job completion.
