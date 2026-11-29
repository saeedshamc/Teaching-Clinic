# جلسه ۱۰۲ — مدیریت خطا، Timeout و Retry

## اهداف یادگیری
- دسته‌بندی خطاهای شبکه (timeout, connection, badResponse, cancel)
- نگاشت خطاها به پیام‌های کاربرپسند
- پیاده‌سازی retry با exponential backoff
- Circuit breaker ساده
- نمایش خطا در UI به شکل استاندارد

## پیش‌نیازها
- جلسه‌های ۹۹–۱۰۱ (Dio, API client)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### انواع خطا در Dio
```dart
DioExceptionType.connectionTimeout  // connect timeout
DioExceptionType.sendTimeout        // send timeout
DioExceptionType.receiveTimeout     // receive timeout
DioExceptionType.badResponse        // status غیر 2xx
DioExceptionType.connectionError    // socket/DNS error
DioExceptionType.cancel             // کاربر cancel کرد
DioExceptionType.unknown            // سایر
```

### نگاشت به پیام کاربرپسند
```dart
String friendlyMessage(DioException e) {
  return switch (e.type) {
    DioExceptionType.connectionTimeout ||
    DioExceptionType.sendTimeout ||
    DioExceptionType.receiveTimeout => 'سرور پاسخ نداد. دوباره تلاش کنید',
    DioExceptionType.connectionError => 'اتصال اینترنت برقرار نیست',
    DioExceptionType.badResponse => switch (e.response?.statusCode) {
        400 => 'درخواست نامعتبر است',
        401 => 'لطفاً دوباره وارد شوید',
        403 => 'دسترسی ندارید',
        404 => 'مورد پیدا نشد',
        429 => 'تعداد درخواست‌ها زیاد است — کمی صبر کنید',
        >= 500 => 'خطای سرور — بعداً تلاش کنید',
        _ => 'خطای ناشناخته (${e.response?.statusCode})',
      },
    DioExceptionType.cancel => 'درخواست لغو شد',
    _ => 'خطای غیرمنتظره',
  };
}
```

### Retry با exponential backoff
```dart
Future<T> withRetry<T>(Future<T> Function() action,
    {int maxAttempts = 3}) async {
  var attempt = 0;
  while (true) {
    try {
      return await action();
    } on DioException catch (e) {
      attempt++;
      final retryable = switch (e.type) {
        DioExceptionType.connectionTimeout ||
        DioExceptionType.sendTimeout ||
        DioExceptionType.receiveTimeout ||
        DioExceptionType.connectionError => true,
        DioExceptionType.badResponse =>
          (e.response?.statusCode ?? 0) >= 500 ||
              e.response?.statusCode == 429,
        _ => false,
      };
      if (!retryable || attempt >= maxAttempts) rethrow;
      // backoff: 1s, 2s, 4s, ... + jitter
      final delay = Duration(milliseconds: 500 * (1 << attempt));
      await Future.delayed(delay);
    }
  }
}
```
نکته: فقط خطاهای موقت را retry کنید — 400/401/404 retry فایده‌ای ندارد.

### Circuit Breaker ساده
اگر سرور down است، هر request جدید را fail-fast کنید تا load اضافه نشود:
```dart
class CircuitBreaker {
  int failures = 0;
  DateTime? openedAt;
  static const _threshold = 5;
  static const _cooldown = Duration(seconds: 30);

  bool get isOpen =>
      openedAt != null &&
      DateTime.now().difference(openedAt!) < _cooldown &&
      failures >= _threshold;

  void recordSuccess() { failures = 0; openedAt = null; }
  void recordFailure() {
    failures++;
    if (failures >= _threshold) openedAt = DateTime.now();
  }
}
```

## خطاهای رایج
- retry روی 4xx → فقط 5xx و timeoutها retry شوند
- backoff ثابت بدون jitter → thundering herd
- نمایش `e.toString()` خام به کاربر → همیشه friendly message
- فراموش کردن `mounted` check بعد از await در UI

## کد این جلسه
`lib/main.dart` یک `ResilientApi` با retry + circuit breaker + friendly error پیام می‌سازد.

## جمع‌بندی
- خطاها را categorize کنید و فقط موقت‌ها را retry کنید
- backoff با jitter استفاده کنید
- circuit breaker از overload سرور جلوگیری می‌کند
- UI فقط پیام فارسی می‌بیند، نه DioException خام

**جلسه بعد:** جلسه ۱۰۳ — Cache و Offline.
