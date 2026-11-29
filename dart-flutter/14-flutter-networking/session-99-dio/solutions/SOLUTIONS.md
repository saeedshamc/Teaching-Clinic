# پاسخ تمرین‌های جلسه ۹۹

## آسان

### ۱. RetryInterceptor
```dart
class RetryInterceptor extends Interceptor {
  final Dio dio;
  final int maxRetries;
  RetryInterceptor(this.dio, {this.maxRetries = 2});

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    final retries = err.requestOptions.extra['retries'] as int? ?? 0;
    if (err.type == DioExceptionType.connectionTimeout &&
        retries < maxRetries) {
      await Future.delayed(const Duration(seconds: 1));
      err.requestOptions.extra['retries'] = retries + 1;
      try {
        final response = await dio.fetch(err.requestOptions);
        return handler.resolve(response);
      } on DioException catch (e) {
        return handler.next(e);
      }
    }
    handler.next(err);
  }
}
```
نکته: از `dio.fetch` برای اجرای مجدد همان `RequestOptions` استفاده می‌شود.

### ۲. CancelToken
```dart
final cancel = CancelToken();
dio.get('/posts', cancelToken: cancel);
// بعداً:
cancel.cancel('user cancelled');
```
در `catch` چک کنید `e.type == DioExceptionType.cancel`.

## متوسط

### ۳. TokenRefreshInterceptor
```dart
class TokenRefreshInterceptor extends Interceptor {
  final Dio dio;
  bool _refreshing = false;
  TokenRefreshInterceptor(this.dio);

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    if (err.response?.statusCode == 401 &&
        err.requestOptions.extra['retried'] != true) {
      err.requestOptions.extra['retried'] = true;
      // اینجا token جدید بگیرید و ذخیره کنید
      final newToken = await refreshToken();
      err.requestOptions.headers['Authorization'] = 'Bearer $newToken';
      try {
        final r = await dio.fetch(err.requestOptions);
        return handler.resolve(r);
      } on DioException catch (e) {
        return handler.next(e);
      }
    }
    handler.next(err);
  }
}
```
نکته: از یک Dio جداگانه برای refresh استفاده کنید تا interceptor دوباره trigger نشود.

### ۴. download
```dart
dio.download(
  'https://example.com/file.zip',
  '/path/to/file.zip',
  onReceiveProgress: (received, total) {
    if (total != -1) {
      final pct = (received / total * 100).toStringAsFixed(0);
      debugPrint('$pct%');
    }
  },
);
```

## سخت

### ۵. CacheInterceptor
در `onResponse` پاسخ‌های GET موفق را در `Map<String, Response>` ذخیره کنید (key = uri.toString()). در `onError` اگر request اصلی GET بود و کش داشت، `handler.resolve(cached)` کنید.

### ۶. Mock adapter
`dio.httpClientAdapter = FakeAdapter()` پیاده‌سازی کنید که `fetch` را override کند و به‌جای شبکه، دادهٔ تست برگرداند — برای unit test کلاینت شبکه بدون اینترنت.
