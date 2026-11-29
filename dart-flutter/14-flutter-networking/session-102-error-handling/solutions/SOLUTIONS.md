# پاسخ تمرین‌های جلسه ۱۰۲

## آسان

### ۱. friendlyMessage کامل‌تر
```dart
String friendlyMessage(DioException e) {
  final code = e.response?.statusCode;
  return switch (e.type) {
    DioExceptionType.connectionTimeout ||
    DioExceptionType.sendTimeout ||
    DioExceptionType.receiveTimeout =>
      'سرور پاسخ نداد — دوباره تلاش کنید',
    DioExceptionType.connectionError => 'اتصال اینترنت برقرار نیست',
    DioExceptionType.badCertificate => 'مشکل امنیتی اتصال',
    DioExceptionType.badResponse => switch (code) {
        400 => 'درخواست نامعتبر است',
        401 => 'لطفاً دوباره وارد شوید',
        403 => 'دسترسی ندارید',
        404 => 'مورد پیدا نشد',
        409 => 'تداخل داده‌ها',
        422 => 'داده‌ها معتبر نیستند',
        429 => 'درخواست‌ها زیاد است — کمی صبر کنید',
        >= 500 => 'خطای سرور — بعداً تلاش کنید',
        _ => 'خطای ناشناخته ($code)',
      },
    DioExceptionType.cancel => 'درخواست لغو شد',
    _ => 'خطای غیرمنتظره: ${e.message}',
  };
}
```

### ۲. withRetry با onRetry
```dart
Future<T> withRetry<T>(Future<T> Function() action,
    {int maxAttempts = 3,
    void Function(int attempt, DioException error)? onRetry}) async {
  var attempt = 0;
  while (true) {
    try {
      return await action();
    } on DioException catch (e) {
      attempt++;
      final retryable = ...; // همان منطق قبلی
      if (!retryable || attempt >= maxAttempts) rethrow;
      onRetry?.call(attempt, e);
      await Future.delayed(Duration(milliseconds: 400 * (1 << attempt)));
    }
  }
}
```

## متوسط

### ۳. CircuitBreaker با half-open
```dart
class CircuitBreaker {
  int failures = 0;
  DateTime? _openedAt;
  bool _halfOpen = false;
  static const _threshold = 4;
  static const _cooldown = Duration(seconds: 20);

  bool get isOpen {
    if (failures < _threshold) return false;
    if (_openedAt == null) return false;
    final elapsed = DateTime.now().difference(_openedAt!);
    if (elapsed > _cooldown) {
      _halfOpen = true; // اجازهٔ یک probe
      return false;
    }
    return true;
  }

  void recordSuccess() {
    failures = 0;
    _openedAt = null;
    _halfOpen = false;
  }

  void recordFailure() {
    if (_halfOpen) {
      // probe failed → باز کن دوباره
      _openedAt = DateTime.now();
      _halfOpen = false;
      return;
    }
    failures++;
    if (failures >= _threshold) _openedAt = DateTime.now();
  }
}
```

### ۴. ErrorState widget
```dart
class ErrorState extends StatelessWidget {
  final String message;
  final VoidCallback onRetry;
  const ErrorState({super.key, required this.message, required this.onRetry});

  @override
  Widget build(BuildContext context) => Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off, size: 64, color: Colors.grey),
            const SizedBox(height: 16),
            Text(message, textAlign: TextAlign.center),
            const SizedBox(height: 16),
            FilledButton.icon(
              onPressed: onRetry,
              icon: const Icon(Icons.refresh),
              label: const Text('تلاش مجدد'),
            ),
          ],
        ),
      );
}
```

## سخت

### ۵. RetryInterceptor
```dart
class RetryInterceptor extends Interceptor {
  final Dio dio;
  final int maxRetries;
  RetryInterceptor(this.dio, {this.maxRetries = 2});

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    final retries = err.requestOptions.extra['retryCount'] as int? ?? 0;
    final retryable = switch (err.type) {
      DioExceptionType.connectionTimeout ||
      DioExceptionType.sendTimeout ||
      DioExceptionType.receiveTimeout ||
      DioExceptionType.connectionError => true,
      DioExceptionType.badResponse =>
        (err.response?.statusCode ?? 0) >= 500,
      _ => false,
    };
    if (!retryable || retries >= maxRetries) {
      return handler.next(err);
    }
    err.requestOptions.extra['retryCount'] = retries + 1;
    await Future.delayed(Duration(milliseconds: 300 * (retries + 1)));
    try {
      final response = await dio.fetch(err.requestOptions);
      handler.resolve(response);
    } on DioException catch (e) {
      handler.next(e);
    }
  }
}
```

### ۶. Retry-After parser
```dart
Duration? retryAfterDelay(DioException e) {
  final header = e.response?.headers.value('retry-after');
  if (header == null) return null;
  final seconds = int.tryParse(header);
  if (seconds != null) return Duration(seconds: seconds);
  final date = DateTime.tryParse(header);
  if (date != null) {
    final diff = date.difference(DateTime.now());
    return diff.isNegative ? Duration.zero : diff;
  }
  return null;
}
```
