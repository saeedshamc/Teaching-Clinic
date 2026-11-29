# جلسه ۹۹ — Dio و Interceptorها

## اهداف یادگیری
- چرا Dio بهتر از http است (interceptor, timeout, cancel, progress)
- ساخت `Dio` instance با `BaseOptions`
- ارسال request با `dio.get/post/...`
- نوشتن `Interceptor` برای log، auth و retry
- مدیریت `DioException`

## پیش‌نیازها
- جلسه‌های ۹۷–۹۸ (http)

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### چرا Dio؟
پکیج `http` ساده است ولی برای اپ واقعی به این‌ها نیاز دارید:
- **Interceptor** — کد مشترک روی همهٔ requestها (مثل افزودن token، لاگ)
- **Timeout** قابل تنظیم جداگانه برای connect/send/receive
- **CancelToken** — لغو request
- **Progress** برای upload/download
- مدیریت خطای یکدست با `DioException`

### ساخت Dio
```dart
import 'package:dio/dio.dart';

final dio = Dio(BaseOptions(
  baseUrl: 'https://api.example.com',
  connectTimeout: const Duration(seconds: 10),
  receiveTimeout: const Duration(seconds: 15),
  headers: {'Accept': 'application/json'},
));
```

### Request ساده
```dart
final response = await dio.get('/users', queryParameters: {'_limit': '5'});
final users = response.data; // dynamic — معمولاً از قبل JSON decode شده
```
تفاوت کلیدی با `http`: `response.data` از قبل `jsonDecode` شده برمی‌گردد (اگر content-type JSON باشد).

### Interceptor — الگوی روی همهٔ requestها
```dart
class AuthInterceptor extends Interceptor {
  final String token;
  AuthInterceptor(this.token);

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    options.headers['Authorization'] = 'Bearer $token';
    handler.next(options); // ادامه به interceptor بعدی
  }
}

dio.interceptors.add(AuthInterceptor('my-token'));
```

### Logger Interceptor
```dart
class LogInterceptor extends Interceptor {
  @override
  void onResponse(Response r, ResponseInterceptorHandler h) {
    debugPrint('${r.requestOptions.method} ${r.requestOptions.uri} → ${r.statusCode}');
    h.next(r);
  }

  @override
  void onError(DioException e, ErrorInterceptorHandler h) {
    debugPrint('ERROR ${e.requestOptions.uri}: ${e.message}');
    h.next(e);
  }
}
```

### DioException
به‌جای چک دستی statusCode، Dio برای statusهای غیر 2xx `DioException` پرتاب می‌کند:
```dart
try {
  await dio.get('/users/1');
} on DioException catch (e) {
  if (e.response?.statusCode == 404) { ... }
  if (e.type == DioExceptionType.connectionTimeout) { ... }
}
```
انواع `DioExceptionType`: `connectionTimeout`, `sendTimeout`, `receiveTimeout`, `badResponse`, `cancel`, `connectionError`, `unknown`.

## خطاهای رایج
- فراموش کردن `handler.next(...)` در interceptor → request گیر می‌کند
- فرض کردن `response.data` همیشه Map است — برای لیست‌ها `as List` لازم است
- استفاده از `http` و `dio` همزمان در یک پروژه → یکدست انتخاب کنید
- `baseUrl` با `/` انتهایی + path با `/` ابتدایی → URL دوتایی `/` می‌شود

## کد این جلسه
`lib/main.dart` یک Dio client با Auth + Log interceptor می‌سازد و کاربران را fetch می‌کند.

## جمع‌بندی
- Dio برای اپ‌های واقعی: interceptor، timeout، cancel
- `response.data` از قبل decode شده است
- خطاها به صورت `DioException` می‌آیند

**جلسه بعد:** جلسه ۱۰۰ — JSON Serialization و تبدیل JSON به مدل.
