# جلسه ۹۸ — پکیج http به صورت عمیق

## اهداف یادگیری
- تمام متدهای http: `get`, `post`, `put`, `patch`, `delete`, `head`
- ارسال headers و body (JSON و form)
- ساخت `Uri` با query parameters
- timeout و خطاهای رایج شبکه
- مقایسه با `dart:io HttpClient`

## پیش‌نیازها
- جلسه ۹۷ (اولین درخواست HTTP)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### تمام متدهای http
```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

// GET
await http.get(uri);

// POST با JSON body
await http.post(
  uri,
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({'title': 'foo', 'body': 'bar'}),
);

// PUT — جایگزینی کامل
await http.put(uri, headers: h, body: jsonEncode(data));

// PATCH — به‌روزرسانی جزئی
await http.patch(uri, headers: h, body: jsonEncode(data));

// DELETE
await http.delete(uri);

// HEAD — فقط headers بدون body
await http.head(uri);
```

### هدرهای رایج
```dart
final headers = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'Authorization': 'Bearer $token',
};
```

### Uri با query parameters
```dart
final uri = Uri.parse('https://api.example.com/posts').replace(
  queryParameters: {'userId': '5', 'sort': 'desc', '_limit': '10'},
);
// → https://api.example.com/posts?userId=5&sort=desc&_limit=10
```

### خطاهای شبکه
```dart
try {
  final r = await http.get(uri).timeout(const Duration(seconds: 10));
} on TimeoutException {
  // سرور پاسخ نداد
} on SocketException {
  // اتصال برقرار نشد (اینترنت قطع)
} on http.ClientException {
  // خطای عمومی کلاینت
}
```

### مقایسه با dart:io HttpClient
`package:http` یک wrapper ساده و cross-platform است (موبایل/وب/دسکتاپ). `dart:io HttpClient` سطح پایین‌تر است، روی web کار نمی‌کند و کنترل بیشتری می‌دهد (مثل stream کردن پاسخ). برای اکثر اپ‌ها `http` یا `dio` کافی است.

## خطاهای رایج
- فرستادن body بدون `Content-Type: application/json` → سرور JSON را نمی‌شناسد
- فراموش کردن `jsonEncode` روی body — http فقط String/bytes/List<int> می‌پذیرد
- `Uri.parse` روی URL حاوی فاصله یا کاراکتر خاص → خطا؛ از `Uri.encodeComponent` برای مقادیر query استفاده کنید
- `http.post` با Map به عنوان body فقط form-urlencoded می‌فرستد، نه JSON

## کد این جلسه
`lib/main.dart` یک `ApiClient` کوچک با متدهای typed برای GET/POST/PUT/DELETE روی jsonplaceholder می‌سازد و آن را در UI نمایش می‌دهد.

## جمع‌بندی
- `http` همهٔ متدهای REST را پوشش می‌دهد
- body همیشه String است → برای JSON از `jsonEncode` + header مناسب استفاده کنید
- `Uri.replace(queryParameters:)` برای query تمیز است
- خطاهای شبکه را با try/catch هندل کنید

**جلسه بعد:** جلسه ۹۹ — Dio و Interceptorها.
