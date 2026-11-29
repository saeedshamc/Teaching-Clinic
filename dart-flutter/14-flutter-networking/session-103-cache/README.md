# جلسه ۱۰۳ — Cache و Offline

## اهداف یادگیری
- استراتژی‌های caching (cache-first, network-first, stale-while-revalidate)
- ذخیرهٔ پاسخ API در حافظه و دیسک
- نمایش دادهٔ کش در حالت آفلاین
- TTL و invalidation
- ساخت `CachedApiClient`

## پیش‌نیازها
- جلسه‌های ۹۷–۱۰۲ (http, dio, error handling)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### استراتژی‌های cache
| استراتژی | رفتار | کاربرد |
|---|---|---|
| **Cache-first** | اول کش، اگر نبود شبکه | داده‌های کم‌تغییر (config, categories) |
| **Network-first** | اول شبکه، اگر fail شد کش | داده‌های تازه (news, feed) با offline fallback |
| **Stale-while-revalidate** | کش فوری + refresh در پس‌زمینه | UX روان (مثل Twitter) |

### HttpCache با shared_preferences
برای دموی ساده از `shared_preferences` برای ذخیرهٔ JSON + timestamp استفاده می‌کنیم:

```dart
class CachedResponse {
  final String body;
  final int statusCode;
  final DateTime cachedAt;
  const CachedResponse(this.body, this.statusCode, this.cachedAt);

  Map<String, dynamic> toJson() => {
    'body': body,
    'statusCode': statusCode,
    'cachedAt': cachedAt.toIso8601String(),
  };

  factory CachedResponse.fromJson(Map<String, dynamic> j) => CachedResponse(
    j['body'] as String,
    j['statusCode'] as int,
    DateTime.parse(j['cachedAt'] as String),
  );
}
```

### تابع fetch با cache
```dart
Future<http.Response> fetchWithCache(
  SharedPreferences prefs,
  String key,
  Uri uri, {
  Duration ttl = const Duration(minutes: 5),
}) async {
  // ۱. کش را بخوان
  final raw = prefs.getString('cache:$key');
  if (raw != null) {
    final cached = CachedResponse.fromJson(jsonDecode(raw));
    if (DateTime.now().difference(cached.cachedAt) < ttl) {
      return http.Response(cached.body, cached.statusCode);
    }
  }

  // ۲. شبکه
  try {
    final response = await http.get(uri).timeout(const Duration(seconds: 10));
    if (response.statusCode == 200) {
      await prefs.setString('cache:$key', jsonEncode(CachedResponse(
        response.body, response.statusCode, DateTime.now()).toJson()));
    }
    return response;
  } catch (_) {
    // ۳. fallback به کش حتی اگر expire شده
    if (raw != null) {
      final cached = CachedResponse.fromJson(jsonDecode(raw));
      return http.Response(cached.body, cached.statusCode);
    }
    rethrow;
  }
}
```

### UI: نشان دادن وضعیت کش
در UI می‌توانید `isStale` یا `fromCache` را به کاربر نشان دهید:
```dart
Text(isFromCache ? 'داده‌ها ممکن است قدیمی باشند' : 'به‌روز')
```

## خطاهای رایج
- ذخیرهٔ دادهٔ حساس (token, password) در cache عمومی → فقط داده‌های عمومی
- TTL خیلی طولانی → دادهٔ قدیمی؛ خیلی کوتاه → cache بی‌فایده
- فراموش کردن fallback به کش در حالت خطا
- key collision بین endpointهای مختلف → key را با URL کامل بسازید

## کد این جلسه
`lib/main.dart` یک `CachedApi` با TTL + fallback آفلاین + نشان‌دادن وضعیت «از کش» در UI می‌سازد.

## جمع‌بندی
- سه استراتژی cache: cache-first, network-first, stale-while-revalidate
- همیشه TTL و fallback داشته باشید
- در UI وضعیت داده (تازه/کش) را شفاف کنید

**جلسه بعد:** جلسه ۱۰۴ — پروژهٔ شبکه (capstone).
