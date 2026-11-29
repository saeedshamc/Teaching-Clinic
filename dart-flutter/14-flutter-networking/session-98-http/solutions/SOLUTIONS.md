# پاسخ تمرین‌های جلسه ۹۸

## آسان

### ۱. متد patch
```dart
Future<dynamic> patch(String path, Map<String, dynamic> body) async {
  final r = await http.patch(
    Uri.parse('$baseUrl$path'),
    headers: _jsonHeaders,
    body: jsonEncode(body),
  );
  _ensureOk(r);
  return r.body.isEmpty ? null : jsonDecode(r.body);
}
```

### ۲. متد head
```dart
Future<int> head(String path) async {
  final r = await http.head(Uri.parse('$baseUrl$path'), headers: _jsonHeaders);
  return r.statusCode;
}
```

## متوسط

### ۳. پشتیبانی token
```dart
final String? token;
const ApiClient({required this.baseUrl, this.headers = const {}, this.token});

Map<String, String> get _jsonHeaders => {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  if (token != null) 'Authorization': 'Bearer $token',
  ...headers,
};
```
نکته: `if` collection element در Map literal تمیزترین راه است.

### ۴. fetchUserPosts
```dart
Future<List<Map<String, dynamic>>> fetchUserPosts(int userId) async {
  final data = await get('/posts', {'userId': '$userId'});
  return (data as List).cast<Map<String, dynamic>>();
}
```

## سخت

### ۵. ApiException بهتر
```dart
class ApiException implements Exception {
  final int statusCode;
  final String body;
  const ApiException(this.statusCode, this.body);
  String get message => switch (statusCode) {
    400 => 'درخواست نامعتبر است',
    401 || 403 => 'دسترسی غیرمجاز',
    404 => 'مورد پیدا نشد',
    429 => 'تعداد درخواست‌ها زیاد است',
    >= 500 => 'خطای سرور',
    _ => 'خطای نامشخص ($statusCode)',
  };
  @override
  String toString() => 'ApiException($statusCode): $body';
}
```

### ۶. ApiClient جنریک
```dart
Future<T> get<T>(String path,
    [Map<String, String>? query,
    T Function(Map<String, dynamic>)? decoder]) async {
  final uri = Uri.parse('$baseUrl$path').replace(queryParameters: query);
  final r = await http.get(uri, headers: _jsonHeaders);
  _ensureOk(r);
  final data = jsonDecode(r.body);
  return decoder != null ? decoder(data as Map<String, dynamic>) : data as T;
}
```
استفاده: `final user = await client.get<User>('/users/1', decoder: User.fromJson);`
