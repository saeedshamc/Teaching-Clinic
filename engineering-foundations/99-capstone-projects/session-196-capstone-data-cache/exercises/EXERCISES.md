# تمرین‌ها — جلسهٔ ۱۹۶

## آسان

1. `DoctorRepository` بسازید با همان pattern `PatientRepository`.
2. `CacheAside.get_stats()` را گسترش دهید تا `hit_rate` را به صورت درصد نمایش دهد.
3. برای `RateLimiter` یک `check_batch(keys)` اضافه کنید که چند key را یکجا چک کند.

## متوسط

4. `AppointmentRepository` را طوری گسترش دهید که برای slotهای زمانی (مثلاً هر ۳۰ دقیقه) conflict check کند، نه فقط exact `date_time`.
5. `WriteThrough` را برای bulk update گسترش دهید (`update_many`).
6. یک `CacheWarming` service بنویسید که پس از deploy، cacheهای پرترافیک را pre-populate کند.

## سخت

7. یک `CircuitBreaker` برای DB connection پیاده‌سازی کنید که در صورت failure مکرر، درخواست‌ها را به cache-only mode هدایت کند.
8. `SessionManager` را طوری گسترش دهید که sliding expiration داشته باشد (هر request TTL را تمدید کند).
9. یک `DataMigration` framework بنویسید که schema changes را versioned و reversible کند.
