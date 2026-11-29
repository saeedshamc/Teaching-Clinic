# پاسخ تمرین‌های جلسه ۹۷

## آسان

### ۱. fetchUser
```dart
Future<User> fetchUser(int id) async {
  final uri = Uri.parse('https://jsonplaceholder.typicode.com/users/$id');
  final response = await http.get(uri).timeout(const Duration(seconds: 10));
  if (response.statusCode == 200) {
    return User.fromJson(jsonDecode(response.body) as Map<String, dynamic>);
  }
  throw Exception('User not found (${response.statusCode})');
}
```

### ۲. دکمهٔ refresh
در `State` یک متد بسازید:
```dart
void _reload() => setState(() => _usersFuture = fetchUsers());
```
و آن را به `onPressed` دکمه وصل کنید.

## متوسط

### ۳. fetchPosts
```dart
class Post {
  final int id;
  final String title;
  final String body;
  Post({required this.id, required this.title, required this.body});
  factory Post.fromJson(Map<String, dynamic> j) =>
      Post(id: j['id'], title: j['title'], body: j['body']);
}

Future<List<Post>> fetchPosts() async {
  final uri = Uri.parse('https://jsonplaceholder.typicode.com/posts');
  final r = await http.get(uri);
  if (r.statusCode != 200) throw Exception('HTTP ${r.statusCode}');
  return (jsonDecode(r.body) as List)
      .map((e) => Post.fromJson(e as Map<String, dynamic>))
      .toList();
}
```

### ۴. جستجوی کاربر با id
در `State` متغیر `_future` را نگه دارید؛ `TextField` مقدار را در `_id` ذخیره کند و دکمه با `setState(() => _future = fetchUser(int.parse(_id)))` آپدیت شود. برای ورودی نامعتبر `int.tryParse` استفاده کنید و پیام خطا نشان دهید.

## سخت

### ۵. fetchWithRetry
```dart
Future<T> fetchWithRetry<T>(Future<T> Function() req,
    {int retries = 3}) async {
  var attempt = 0;
  while (true) {
    try {
      return await req();
    } catch (e) {
      attempt++;
      if (attempt > retries) rethrow;
      await Future.delayed(Duration(seconds: attempt)); // backoff
    }
  }
}
```
نکته: `retries` یعنی چند بار *اضافه* تلاش کند؛ برای ۳ تلاش کل، شرط را `attempt >= retries` بگذارید.

### ۶. بازنویسی با setState
مزایا: کنترل کامل‌تر روی stateهای میانی (مثلاً می‌توانید همزمان چند request داشته باشید). معایب: کد بیشتر، stateهای `_loading`/`_error` دستی. `FutureBuilder` تمیزتر است ولی برای سناریوهای پیچیده (cancel، چند request) setState انعطاف بیشتری دارد.
