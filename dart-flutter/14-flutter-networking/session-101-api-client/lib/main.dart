import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

/// Unified error type for the whole API layer.
class ApiException implements Exception {
  final int? statusCode;
  final String message;
  const ApiException(this.statusCode, this.message);
  @override
  String toString() => 'ApiException($statusCode): $message';
}

/// Thin typed wrapper around Dio — the ONLY place that knows about HTTP.
class ApiClient {
  final Dio _dio;

  ApiClient({required String baseUrl, String? token})
      : _dio = Dio(BaseOptions(
          baseUrl: baseUrl,
          connectTimeout: const Duration(seconds: 10),
          receiveTimeout: const Duration(seconds: 15),
          headers: {
            'Accept': 'application/json',
            if (token != null) 'Authorization': 'Bearer $token',
          },
        ));

  Dio get dio => _dio;

  Future<T> get<T>(String path,
      {Map<String, String>? query, T Function(dynamic)? decode}) {
    return _send('GET', path, query: query, decode: decode);
  }

  Future<T> post<T>(String path, Object body,
      {T Function(dynamic)? decode}) {
    return _send('POST', path, body: body, decode: decode);
  }

  Future<T> put<T>(String path, Object body,
      {T Function(dynamic)? decode}) {
    return _send('PUT', path, body: body, decode: decode);
  }

  Future<T> patch<T>(String path, Object body,
      {T Function(dynamic)? decode}) {
    return _send('PATCH', path, body: body, decode: decode);
  }

  Future<T> delete<T>(String path, {T Function(dynamic)? decode}) {
    return _send('DELETE', path, decode: decode);
  }

  Future<T> _send<T>(String method, String path,
      {Map<String, String>? query,
      Object? body,
      T Function(dynamic)? decode}) async {
    try {
      final Response<dynamic> r;
      switch (method) {
        case 'POST':
          r = await _dio.post(path, data: body, queryParameters: query);
        case 'PUT':
          r = await _dio.put(path, data: body, queryParameters: query);
        case 'PATCH':
          r = await _dio.patch(path, data: body, queryParameters: query);
        case 'DELETE':
          r = await _dio.delete(path, queryParameters: query);
        default:
          r = await _dio.get(path, queryParameters: query);
      }
      final data = r.data;
      if (decode != null) return decode(data);
      return data as T;
    } on DioException catch (e) {
      throw ApiException(
        e.response?.statusCode,
        e.response?.data?.toString() ?? e.message ?? 'Network error',
      );
    }
  }
}

// ---------- Resource APIs ----------

class User {
  final int id;
  final String name;
  final String email;
  const User({required this.id, required this.name, required this.email});
  factory User.fromJson(Map<String, dynamic> j) => User(
      id: j['id'] as int, name: j['name'] as String, email: j['email'] as String);
}

class Post {
  final int id;
  final String title;
  const Post({required this.id, required this.title});
  factory Post.fromJson(Map<String, dynamic> j) =>
      Post(id: j['id'] as int, title: j['title'] as String);
}

class UsersApi {
  final ApiClient _c;
  const UsersApi(this._c);

  Future<List<User>> list({int limit = 10}) => _c.get(
        '/users',
        query: {'_limit': '$limit'},
        decode: (d) => (d as List)
            .map((e) => User.fromJson(e as Map<String, dynamic>))
            .toList(),
      );

  Future<User> getById(int id) =>
      _c.get('/users/$id', decode: (d) => User.fromJson(d as Map<String, dynamic>));
}

class PostsApi {
  final ApiClient _c;
  const PostsApi(this._c);

  Future<List<Post>> list({int userId = 0}) => _c.get(
        '/posts',
        query: userId > 0 ? {'userId': '$userId'} : null,
        decode: (d) => (d as List)
            .map((e) => Post.fromJson(e as Map<String, dynamic>))
            .toList(),
      );

  Future<Post> create(String title, String body) => _c.post(
        '/posts',
        {'title': title, 'body': body, 'userId': 1},
        decode: (d) => Post.fromJson(d as Map<String, dynamic>),
      );

  Future<void> delete(int id) => _c.delete('/posts/$id');
}

void main() => runApp(const ApiClientApp());

class ApiClientApp extends StatelessWidget {
  const ApiClientApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blueGrey, useMaterial3: true),
        home: const ApiPage(),
      );
}

class ApiPage extends StatefulWidget {
  const ApiPage({super.key});
  @override
  State<ApiPage> createState() => _ApiPageState();
}

class _ApiPageState extends State<ApiPage> {
  late final ApiClient _client = ApiClient(
      baseUrl: 'https://jsonplaceholder.typicode.com', token: 'demo');
  late final UsersApi _usersApi = UsersApi(_client);
  late final PostsApi _postsApi = PostsApi(_client);

  List<User>? _users;
  String _status = 'آماده';

  Future<void> _loadUsers() async {
    try {
      final users = await _usersApi.list(limit: 6);
      setState(() {
        _users = users;
        _status = 'OK — ${users.length} کاربر';
      });
    } on ApiException catch (e) {
      setState(() => _status = 'خطا: ${e.message}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('API Client')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(onPressed: _loadUsers, child: const Text('Load Users')),
                const SizedBox(width: 12),
                Expanded(child: Text(_status, overflow: TextOverflow.ellipsis)),
              ],
            ),
          ),
          Expanded(
            child: _users == null
                ? const Center(child: Text('دکمه را بزنید'))
                : ListView.builder(
                    itemCount: _users!.length,
                    itemBuilder: (_, i) => ListTile(
                      leading: CircleAvatar(child: Text('${_users![i].id}')),
                      title: Text(_users![i].name),
                      subtitle: Text(_users![i].email),
                      onTap: () async {
                        try {
                          final posts = await _postsApi.list(userId: _users![i].id);
                          if (context.mounted) {
                            ScaffoldMessenger.of(context).showSnackBar(
                                SnackBar(content: Text('${posts.length} پست برای این کاربر')));
                          }
                        } on ApiException catch (e) {
                          if (context.mounted) {
                            ScaffoldMessenger.of(context)
                                .showSnackBar(SnackBar(content: Text('خطا: ${e.message}')));
                          }
                        }
                      },
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
