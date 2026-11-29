// Resilient API Client — پاسخ پروژهٔ جلسه ۳۵
import 'dart:async';

class ApiException implements Exception {
  final String message;
  ApiException(this.message);
  @override
  String toString() => 'ApiException: $message';
}

class ApiClient {
  int _callCount = 0;

  Future<dynamic> _mockCall(String endpoint, bool shouldFail) async {
    await Future.delayed(Duration(milliseconds: 100));
    _callCount++;
    if (shouldFail && _callCount < 3) {
      throw ApiException('Network timeout');
    }
    return {'endpoint': endpoint, 'data': 'success'};
  }

  Future<dynamic> withRetry(Future<dynamic> Function() fn,
      {int maxRetries = 3}) async {
    for (var i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i == maxRetries - 1) rethrow;
        await Future.delayed(Duration(milliseconds: 100 * (i + 1)));
      }
    }
    throw ApiException('Max retries exceeded');
  }

  Future<Map<String, dynamic>> fetchUser(int id) async {
    return await withRetry(() => _mockCall('users/$id', false));
  }

  Future<dynamic> fetchPosts(int userId) async {
    return await withRetry(() => _mockCall('users/$userId/posts', true));
  }

  Future<Map<String, dynamic>> fetchAll(int userId) async {
    Future<dynamic> safe(Future<dynamic> f) =>
        f.catchError((e) => {'error': e.toString()});
    var results = await Future.wait([
      safe(fetchUser(userId)),
      safe(fetchPosts(userId)),
    ]);
    return {'user': results[0], 'posts': results[1]};
  }
}

void main() async {
  var client = ApiClient();
  var result = await client.fetchAll(1);
  print('User: ${result['user']}');
  print('Posts: ${result['posts']}');
}
