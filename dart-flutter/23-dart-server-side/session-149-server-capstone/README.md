# جلسه ۱۴۹ — پروژهٔ capstone: Dart Server-side

## اهداف یادگیری
- REST API کامل با shelf
- Authentication ساده (token)
- CRUD operations
- Error handling و validation
- تست با `test` package

## پیش‌نیازها
- جلسات ۱۴۷–۱۴۸

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک REST API برای **Clinic Management** بسازید:

### Features
1. `GET /doctors` — لیست پزشکان
2. `GET /doctors/<id>` — جزئیات پزشک
3. `POST /appointments` — رزرو نوبت
4. `GET /appointments` — لیست نوبت‌ها
5. Auth middleware (Bearer token ساده)
6. Error handling (404, 400, 401)
7. `test` برای همهٔ endpoints

### ساختار
```
lib/
  main.dart          # server entry
  api.dart           # router + handlers
  models.dart        # Doctor, Appointment
  auth.dart          # token check
test/
  api_test.dart
```

## کد مرجع
`lib/` یک پیاده‌سازی کامل ارائه می‌دهد.

## Deliverables
- `dart analyze` بدون خطا
- `dart test` pass
- README با API documentation

**جلسه بعد:** جلسه ۱۵۰ — پروژهٔ نهایی جامع.
