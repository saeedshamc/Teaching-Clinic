# جلسهٔ ۱۹۶ — Capstone: لایهٔ داده و کش

## اهداف یادگیری
- پیاده‌سازی Repository pattern با لایهٔ کش
- الگوهای Cache-Aside و Write-Through
- Rate limiting با Redis
- Session management و Audit logging
- مدیریت conflict در appointment booking

## پیش‌نیازها
- جلسهٔ ۱۹۵ (معماری) + جلسات NoSQL/Cache (۱۱۵–۱۳۴)

## مدت پیشنهادی
۲ ساعت

## تئوری

### Repository Pattern

Repository لایهٔ abstraction بین business logic و data store است. در این جلسه:

- `PatientRepository` — CRUD با caching خودکار
- `AppointmentRepository` — با conflict detection (double-booking prevention)
- `AuditLogger` — ثبت رویدادها در MongoDB
- `SessionManager` — مدیریت session در Redis

### الگوهای کش

**Cache-Aside:**
```
GET patient → cache hit? → return
            → cache miss? → DB query → store in cache → return
```

**Write-Through:**
```
UPDATE patient → DB update → cache update (atomic)
```

**Cache Invalidation:**
- هر UPDATE/DELETE باید cache key مربوطه را invalidate کند
- در غیر این صورت دادهٔ stale سرو می‌شود

### Rate Limiting

Sliding window با Redis:
- هر request یک counter افزایش می‌دهد
- TTL = window size (۶۰ ثانیه)
- اگر count > limit → reject

### Conflict Detection

برای appointment booking:
- قبل از INSERT، چک می‌کنیم همان doctor در همان `date_time` نوبت نداشته باشد
- از distributed lock (Redis) برای race condition استفاده می‌شود (جلسهٔ ۱۲۸)

## walkthrough کد

`data_layer.py` شامل:
- Domain models: `Patient`, `Appointment`, `AuditLog`
- In-memory stores: `InMemoryPostgres`, `InMemoryMongoDB`, `InMemoryRedis`
- Cache patterns: `CacheAside`, `WriteThrough`, `RateLimiter`
- Repositories: `PatientRepository`, `AppointmentRepository`
- Services: `AuditLogger`, `SessionManager`

## «چه چیزی خراب می‌شود»

- فراموش کردن cache invalidation → دادهٔ قدیمی سرو می‌شود
- Race condition در appointment booking → double-booking
- TTL خیلی کوتاه → cache misses زیاد، DB overload
- TTL خیلی بلند → دادهٔ stale
- Rate limiter بدون reset → user برای همیشه block می‌شود

## بهترین Practices و Checklist

- [ ] همهٔ write operations cache را invalidate می‌کنند
- [ ] TTLها بر اساس data volatility تنظیم شده‌اند
- [ ] Rate limiting روی همهٔ public endpoints
- [ ] Session TTL مناسب (نه خیلی کوتاه، نه خیلی بلند)
- [ ] Audit log برای همهٔ sensitive operations
- [ ] Conflict detection برای resource allocation

## خلاصه

این جلسه لایهٔ داده و کش سیستم capstone را پیاده‌سازی کرد: Repository pattern با cache-aside، write-through، rate limiting، session management، و audit logging.

**جلسهٔ بعدی:** capstone-server-deploy — استقرار روی سرور
