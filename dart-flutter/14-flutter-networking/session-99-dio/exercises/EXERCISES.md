# تمرین‌های جلسه ۹۹ — Dio و Interceptorها

## آسان
1. یک `RetryInterceptor` بنویسید که در `onError` اگر `e.type == DioExceptionType.connectionTimeout` بود، request را دوباره بسازد (حداکثر ۲ بار).
2. `CancelToken` را امتحان کنید: یک request طولانی شروع کنید و دکمه‌ای برای لغوش بگذارید.

## متوسط
3. یک `TokenRefreshInterceptor` بنویسید که وقتی پاسخ `401` می‌گیرد، token را refresh کند و request را یک بار retry کند.
4. `dio.download` را برای دانلود یک فایل از `https://jsonplaceholder.typicode.com` امتحان کنید و progress را با `onReceiveProgress` نمایش دهید.

## سخت
5. یک `CacheInterceptor` بنویسید که پاسخ‌های GET موفق را در حافظه نگه دارد و در صورت خطای شبکه، آخرین پاسخ کش را برگرداند.
6. `dio.options` را طوری تنظیم کنید که requestها را به proxy/mock هدایت کند و در test از `dio.httpClientAdapter` سفارشی استفاده کنید.
