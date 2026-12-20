# تمرین‌های جلسهٔ ۱۴۲

## آسان
۱. یک endpoint `/api/echo` اضافه کنید که input را با validation برگرداند.
۲. `dotnet list package --vulnerable` را روی پروژه اجرا کنید.

## متوسط
۳. Rate limiting با `AddRateLimiter` اضافه کنید (مثلاً ۱۰ request/minute per IP).
۴. یک `IExceptionHandler` بنویسید که exceptionها را log کند ولی generic 500 برگرداند.

## سخت
۵. JWT authentication با `AddAuthentication().AddJwtBearer()` اضافه کنید.
۶. یک `SecurityHeadersMiddleware` جداگانه به‌صورت class بنویسید (نه lambda) با options pattern.
