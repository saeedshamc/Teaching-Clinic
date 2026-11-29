# تمرین‌های جلسه ۱۰۲ — مدیریت خطا و Retry

## آسان
1. `friendlyMessage` را برای `DioExceptionType.badCertificate` و `unknown` هم کامل کنید.
2. `withRetry` را طوری تغییر دهید که `onRetry` callback بگیرد تا UI بتواند «تلاش n از m» نشان دهد.

## متوسط
3. `CircuitBreaker` را طوری تغییر دهید که بعد از باز شدن، یک request «probe» اجازه دهد و اگر موفق بود ببندد (half-open state واقعی).
4. یک `ErrorState` widget بسازید که آیکون، پیام و دکمهٔ «تلاش مجدد» نشان دهد و در UI استفاده شود.

## سخت
5. `withRetry` را به `RetryInterceptor` برای Dio تبدیل کنید که روی همهٔ requestها اعمال شود.
6. برای `429` یک `Retry-After` header parser بنویسید و به‌جای backoff ثابت، دقیقاً همان مدت را صبر کند.
