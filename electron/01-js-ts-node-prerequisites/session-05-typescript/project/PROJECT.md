# پروژه جلسه ۵ — Typed API Client

## صورت مسئله
یک `api-client.ts` بنویسید که:

- `interface ApiResponse<T>` برای پاسخ API بسازد
- `interface User` و `interface Post` تعریف کند
- یک generic function `fetchData<T>` بنویسد که داده را با تایپ درست برگرداند
- از `Result<T, E>` برای مدیریت خطا استفاده کند
- چند نمونه فراخوانی با تایپ‌های مختلف نشان دهد

## معیارهای ارزیابی
- [ ] interface و type
- [ ] generic function
- [ ] Result type
- [ ] type narrowing
- [ ] بدون any
