# جلسهٔ ۹۹ — Idempotency و Safe Retries

## اهداف یادگیری
- Idempotency چیست و چرا مهم است
- Idempotency-Key header
- Safe retry logic
- Retry-After parsing
- Exponential backoff
- کدام methods idempotent هستند

## پیش‌نیازها
- session-91 (HTTP methods)، 98 (errors)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Idempotency؟

Network unreliable است — request ممکن است:
- timeout شود ولی server پردازش کند
- duplicate شود (retry)
- client دوباره بفرستد

بدون idempotency: `POST /payments` دوبار → دوبار charge!

**Idempotency:** همان request چندبار → همان نتیجه، فقط یک بار processed.

## مبحث ۲ — HTTP Methods

| Method | Idempotent | Safe |
|---|---|---|
| GET, HEAD, OPTIONS | ✅ | ✅ |
| PUT, DELETE | ✅ | ❌ |
| POST, PATCH | ❌ | ❌ |

**ولی:** POST می‌تواند با `Idempotency-Key` idempotent شود.

## مبحث ۳ — Idempotency-Key

```
POST /api/v1/payments
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000

# First request → 201 Created
# Retry same key → 201 (same response, not reprocessed)
# Different key → new payment
```

**Rules:**
- Client key می‌سازد (UUID)
- Server key + endpoint را store می‌کند
- TTL ~24h
- فقط successful responses cache می‌شوند

## مبحث ۴ — کد

`src/idempotency.py`:

- `IdempotencyStore` — key-value store با TTL
- `IdempotentAPI` — wrapper که POST/PUT را idempotent می‌کند
- `should_retry()` — retryable status codes
- `retry_after_seconds()` — parse Retry-After header
- `backoff_delay()` — exponential backoff با jitter
- `is_idempotent_method()` — HTTP method check

`src/test_idempotency.py` — ۴ تست.

## مبحث ۵ — Retry Strategy

```
attempt 0: immediate
attempt 1: ~0.5s
attempt 2: ~1s
attempt 3: ~2s
...
max_delay: 30s
+ jitter برای thundering herd
```

**Retryable:** 408, 429, 500, 502, 503, 504
**Not retryable:** 400, 401, 403, 404, 409, 422

## کد
- Idempotency store + retry logic + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Double charge | POST بدون idempotency | Idempotency-Key header |
| Retry storm | no backoff | exponential + jitter |
| Retry روی 4xx | client error | فقط 5xx و 429 |
| Key collision | weak key generation | UUID v4 |
| Stale key | TTL too short | 24h+ برای payments |

## بهترین Practices
- [ ] Idempotency-Key برای POST payments/orders
- [ ] TTL 24h برای financial operations
- [ ] exponential backoff + jitter
- [ ] respect Retry-After header
- [ ] max retries limit
- [ ] idempotency key در logs برای debugging

## جمع‌بندی

Idempotency و retry logic را پیاده کردید.

**جلسهٔ بعدی:** session-100 — Bulk Operations

## لینک‌های مرتبط
- session-91 — HTTP methods
- session-98 — error handling
- session-100 — bulk operations
- session-114 — idempotency در production
