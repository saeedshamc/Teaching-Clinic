# تمرین‌ها — جلسهٔ ۱۲۸

## آسان
1. `DistributedLock` را برای `try_extend` (non-blocking extend) هم اضافه کنید.
2. `LockManager` را برای `lock_many` (multiple locks) هم پیاده کنید.

## متوسط
3. `FencedLock` را برای write validation هم تست کنید — write با token check.
4. `LockStats` اضافه کنید — track acquire/release/timeout counts.

## سخت
5. `Redlock` algorithm پیاده کنید — 3 Redis nodes، majority vote.
6. `LockQueue` برای fair lock ordering پیاده کنید — FIFO queue.
