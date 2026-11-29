# پاسخ تمرین‌های جلسه ۱۰۳

## آسان

### ۱. key بر اساس URL
در `CachedApi.get` از `uri.toString()` به‌عنوان key استفاده می‌شود — این خودش endpoint را یکتا می‌کند. برای چند endpoint کافی است که `cacheKey` را null بگذارید تا URL استفاده شود. اگر می‌خواهید namespace جداگانه داشته باشید:
```dart
final key = 'cache:${cacheKey ?? uri.toString()}';
```

### ۲. پاک کردن کش
```dart
Future<void> clearAll() async {
  final keys = _prefs.getKeys().where((k) => k.startsWith('cache:')).toList();
  for (final k in keys) {
    await _prefs.remove(k);
  }
}
```

## متوسط

### ۳. Stale-while-revalidate
```dart
Future<http.Response> getStaleWhileRevalidate(Uri uri) async {
  final cached = await _readCache(uri);
  // فوراً کش را برگردان (حتی اگر stale باشد)
  if (cached != null) {
    // در پس‌زمینه refresh کن
    _refreshInBackground(uri);
    return http.Response(cached.body, cached.statusCode);
  }
  // کش نیست → منتظر شبکه
  return _fetchAndCache(uri);
}

void _refreshInBackground(Uri uri) {
  http.get(uri).then((r) {
    if (r.statusCode == 200) _writeCache(uri, r);
  }).catchError((_) {});
}
```
در UI می‌توانید `Stream` یا `ValueNotifier` برای اطلاع از آپدیت پس‌زمینه استفاده کنید.

### ۴. TTL per-endpoint
```dart
Duration ttlFor(String url) {
  if (url.contains('/settings')) return const Duration(days: 1);
  if (url.contains('/users')) return const Duration(minutes: 5);
  return const Duration(minutes: 2);
}
```

## سخت

### ۵. Dio CacheInterceptor
```dart
class CacheInterceptor extends Interceptor {
  final SharedPreferences prefs;
  final Duration ttl;
  CacheInterceptor(this.prefs, {this.ttl = const Duration(minutes: 5)});

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) async {
    if (options.method == 'GET') {
      final raw = prefs.getString('cache:${options.uri}');
      if (raw != null) {
        final cached = jsonDecode(raw) as Map<String, dynamic>;
        final age = DateTime.now()
            .difference(DateTime.parse(cached['cachedAt'] as String));
        if (age < ttl) {
          // پاسخ را از کش resolve کن
          handler.resolve(Response(
            requestOptions: options,
            statusCode: cached['statusCode'] as int,
            data: cached['data'],
          ));
          return;
        }
      }
    }
    handler.next(options);
  }

  @override
  void onResponse(Response response, ResponseInterceptorHandler handler) async {
    if (response.requestOptions.method == 'GET' &&
        response.statusCode == 200) {
      await prefs.setString('cache:${response.requestOptions.uri}',
          jsonEncode({
            'statusCode': response.statusCode,
            'data': response.data,
            'cachedAt': DateTime.now().toIso8601String(),
          }));
    }
    handler.next(response);
  }
}
```

### ۶. compute برای parse بزرگ
```dart
import 'package:flutter/foundation.dart';

final users = await compute(_parseUsers, response.body);

List<User> _parseUsers(String body) {
  return (jsonDecode(body) as List)
      .map((e) => User.fromJson(e as Map<String, dynamic>))
      .toList();
}
```
نکته: تابعی که به `compute` پاس می‌دهید باید top-level یا static باشد و فقط داده‌های قابل‌ارسال (primitive) بگیرد.
