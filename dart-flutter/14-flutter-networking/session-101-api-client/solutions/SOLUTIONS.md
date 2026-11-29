# پاسخ تمرین‌های جلسه ۱۰۱

## آسان

### ۱. patch در PostsApi
```dart
Future<Post> updateTitle(int id, String title) => _c.patch(
  '/posts/$id',
  {'title': title},
  decode: Post.fromJson,
);
```

### ۲. CommentsApi
```dart
class Comment {
  final int id;
  final String body;
  const Comment({required this.id, required this.body});
  factory Comment.fromJson(Map<String, dynamic> j) =>
      Comment(id: j['id'] as int, body: j['body'] as String? ?? '');
}

class CommentsApi {
  final ApiClient _c;
  const CommentsApi(this._c);

  Future<List<Comment>> listByPost(int postId) => _c.get(
    '/comments',
    query: {'postId': '$postId'},
    decode: (d) => (d as List)
        .map((e) => Comment.fromJson(e as Map<String, dynamic>))
        .toList(),
  );

  Future<Comment> create(int postId, String body) => _c.post(
    '/comments',
    {'postId': postId, 'body': body},
    decode: Comment.fromJson,
  );
}
```

## متوسط

### ۳. دو ApiClient
```dart
final v1 = ApiClient(baseUrl: 'https://api.example.com/v1', token: token);
final v2 = ApiClient(baseUrl: 'https://api.example.com/v2', token: token);
```
چون هر `ApiClient` یک `Dio` جدا می‌سازد، interceptorها و timeoutها کاملاً مستقل‌اند.

### ۴. PaginatedApi جنریک
```dart
class PagedResult<T> {
  final List<T> data;
  final int page;
  final int totalPages;
  const PagedResult({required this.data, required this.page, required this.totalPages});
}

class PaginatedApi<T> {
  final ApiClient _c;
  final String path;
  final T Function(Map<String, dynamic>) decode;
  const PaginatedApi(this._c, this.path, this.decode);

  Future<PagedResult<T>> fetch({int page = 1, int limit = 10}) async {
    // اگر API شما page/limit را پشتیبانی می‌کند:
    final data = await _c.get(path,
        query: {'page': '$page', 'limit': '$limit'},
        decode: (d) => PagedResult(
          data: (d['data'] as List)
              .map((e) => decode(e as Map<String, dynamic>))
              .toList(),
          page: d['page'] as int? ?? page,
          totalPages: d['totalPages'] as int? ?? 1,
        ));
    return data as PagedResult<T>;
  }
}
```

## سخت

### ۵. HttpTransport abstraction
```dart
abstract class HttpTransport {
  Future<dynamic> send(String method, String url,
      {Map<String, String>? headers, Object? body});
}

class DioTransport implements HttpTransport {
  final Dio dio;
  DioTransport(this.dio);
  @override
  Future<dynamic> send(String method, String url,
      {Map<String, String>? headers, Object? body}) async {
    final r = await dio.request(url,
        options: Options(method: method, headers: headers), data: body);
    return r.data;
  }
}

class FakeTransport implements HttpTransport {
  final Map<String, dynamic> responses = {};
  @override
  Future<dynamic> send(String method, String url,
      {Map<String, String>? headers, Object? body}) async {
    if (!responses.containsKey('$method $url')) {
      throw Exception('No fake response for $method $url');
    }
    return responses['$method $url'];
  }
}
```

### ۶. RequestDeduplicator
```dart
class RequestDeduplicator {
  final Map<String, Future<dynamic>> _inFlight = {};

  Future<T> dedupe<T>(String key, Future<T> Function() request) {
    if (_inFlight.containsKey(key)) {
      return _inFlight[key]!.then((v) => v as T);
    }
    final future = request();
    _inFlight[key] = future;
    return future.whenComplete(() => _inFlight.remove(key));
  }
}
```
