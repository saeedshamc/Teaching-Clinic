# پاسخ تمرین‌های جلسه ۱۰۴

## آسان

### ۱. userId در Article
```dart
class Article {
  final int id;
  final int userId;
  final String title;
  final String body;
  // fromJson: userId: j['userId'] as int? ?? 0
}
```

### ۲. صفحهٔ جزئیات
```dart
Navigator.push(context, MaterialPageRoute(
  builder: (_) => ArticleDetailPage(article: a),
));
```

## متوسط

### ۳. fetchArticle
```dart
Future<Article> fetchArticle(int id) async {
  final key = 'article:$id';
  try {
    final r = await _dio.get('/posts/$id');
    await _cache.write(key, jsonEncode(r.data));
    return Article.fromJson(r.data as Map<String, dynamic>);
  } on DioException {
    final cached = _cache.read(key);
    if (cached != null) {
      return Article.fromJson(jsonDecode(cached) as Map<String, dynamic>);
    }
    rethrow;
  }
}
```

### ۴. clearAll
```dart
Future<void> clearAll() async {
  final keys = prefs.getKeys().where((k) => k.startsWith('cache:')).toList();
  for (final k in keys) await prefs.remove(k);
}
```

## سخت

### ۵. Stream-based repository
```dart
Stream<(List<Article>, bool)> watchArticles() async* {
  // ۱. کش را emit کن
  final cached = _cache.read(_key);
  if (cached != null) {
    yield (_parse(jsonDecode(cached) as List), true);
  }
  // ۲. شبکه را بگیر و emit کن
  try {
    final r = await _dio.get('/posts', queryParameters: {'_limit': '10'});
    await _cache.write(_key, jsonEncode(r.data));
    yield (_parse(r.data as List), false);
  } on DioException {
    if (cached == null) rethrow;
    // قبلاً کش را emit کردیم — کاربر چیزی دارد
  }
}
```
در UI با `StreamBuilder` استفاده کنید.

### ۶. Injectable API
```dart
abstract class ArticleSource {
  Future<List<Article>> fetchArticles();
}

class DioArticleSource implements ArticleSource { ... }
class FakeArticleSource implements ArticleSource {
  @override
  Future<List<Article>> fetchArticles() async => [
    const Article(id: 1, title: 'Fake', body: 'Test'),
  ];
}
```
