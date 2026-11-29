import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

class AuthInterceptor extends Interceptor {
  final String token;
  AuthInterceptor(this.token);
  @override
  void onRequest(RequestOptions o, RequestInterceptorHandler h) {
    o.headers['Authorization'] = 'Bearer $token';
    h.next(o);
  }
}

class LogInterceptor extends Interceptor {
  @override
  void onResponse(Response r, ResponseInterceptorHandler h) {
    debugPrint('${r.requestOptions.method} ${r.requestOptions.uri} → ${r.statusCode}');
    h.next(r);
  }

  @override
  void onError(DioException e, ErrorInterceptorHandler h) {
    debugPrint('ERR ${e.requestOptions.uri}: ${e.message}');
    h.next(e);
  }
}

class ApiService {
  final Dio dio;
  ApiService(this.dio);

  Future<List<User>> getUsers() async {
    final r = await dio.get<List<dynamic>>('/users');
    return (r.data!)
        .map((e) => User.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<User> getUser(int id) async {
    final r = await dio.get<Map<String, dynamic>>('/users/$id');
    return User.fromJson(r.data!);
  }

  Future<Post> createPost(String title, String body) async {
    final r = await dio.post<Map<String, dynamic>>('/posts',
        data: {'title': title, 'body': body, 'userId': 1});
    return Post.fromJson(r.data!);
  }

  Future<void> deletePost(int id) => dio.delete('/posts/$id');
}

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

void main() => runApp(const DioLayerApp());

class DioLayerApp extends StatelessWidget {
  const DioLayerApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.deepPurple, useMaterial3: true),
        home: const HomePage(),
      );
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  late final ApiService _api = ApiService(Dio(BaseOptions(
    baseUrl: 'https://jsonplaceholder.typicode.com',
    connectTimeout: const Duration(seconds: 10),
  ))..interceptors.addAll([AuthInterceptor('demo'), LogInterceptor()]));

  List<User>? _users;
  String _status = '';

  Future<void> _load() async {
    try {
      final users = await _api.getUsers();
      setState(() {
        _users = users.take(8).toList();
        _status = 'OK';
      });
    } on DioException catch (e) {
      setState(() => _status = 'خطا: ${e.message}');
    }
  }

  Future<void> _create() async {
    try {
      final p = await _api.createPost('Test post', 'Body from app');
      setState(() => _status = 'پست ساخته شد: #${p.id}');
    } on DioException catch (e) {
      setState(() => _status = 'خطا: ${e.message}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dio API Layer')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(onPressed: _load, child: const Text('Users')),
                const SizedBox(width: 8),
                FilledButton.tonal(onPressed: _create, child: const Text('Create')),
                const SizedBox(width: 8),
                Expanded(child: Text(_status, overflow: TextOverflow.ellipsis)),
              ],
            ),
          ),
          Expanded(
            child: _users == null
                ? const Center(child: Text('دکمه‌ها را بزنید'))
                : ListView.builder(
                    itemCount: _users!.length,
                    itemBuilder: (_, i) => ListTile(
                      leading: CircleAvatar(child: Text('${_users![i].id}')),
                      title: Text(_users![i].name),
                      subtitle: Text(_users![i].email),
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
