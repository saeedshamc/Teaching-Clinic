# پروژهٔ جلسهٔ ۱۹۶ — Data Layer & Cache برای Capstone

## شرح

برای سیستم capstone (جلسهٔ ۱۹۵) لایهٔ داده را پیاده‌سازی کنید:

### الزامات
1. `PatientRepository` با cache-aside pattern
2. `AppointmentRepository` با conflict detection (no double-booking)
3. `RateLimiter` برای API endpoints
4. `SessionManager` برای Redis sessions
5. `AuditLogger` برای MongoDB audit trail
6. تست‌های واحد برای همهٔ کلاس‌ها

### خروجی
- `src/data_layer.py` — پیاده‌سازی کامل
- `src/test_data_layer.py` — حداقل ۱۰ تست
- همهٔ تست‌ها پاس شوند

## راهنمایی

- از InMemory stores استفاده کنید تا بدون Docker تست شود
- TTLها را واقع‌بینانه تنظیم کنید (patient: 5min, appointments: 1min, session: 24h)
- Cache invalidation را فراموش نکنید
