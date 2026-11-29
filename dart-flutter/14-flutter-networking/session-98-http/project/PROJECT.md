# پروژه جلسه ۹۸ — Typed REST Client

## صورت پروژه
یک `ApiClient` کامل بسازید که:
1. از baseUrl و token اختیاری پشتیبانی کند
2. متدهای `getList<T>` و `getOne<T>` داشته باشد که با decoder کاربر به مدل تبدیل کنند
3. خطاها را به `ApiException` با `statusCode` و `message` تبدیل کند
4. یک `RequestLog` درون‌حافظه‌ای نگه دارد (method, path, status, duration) و در UI قابل مشاهده باشد

## محدودیت‌ها
- فقط `package:http` مجاز است
- هیچ state management لازم نیست — یک صفحهٔ ساده کافی است
