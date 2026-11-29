import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

/// Adds an Authorization header to every outgoing request.
class AuthInterceptor extends Interceptor {
  final String token;
  AuthInterceptor(this.token);

  @override
  void onRequest(
      RequestOptions options, RequestInterceptorHandler handler) {
    options.headers['Authorization'] = 'Bearer $token';
    handler.next(options);
  }
}

/// Prints every request/response/error for debugging.
class LogInterceptor extends Interceptor {
  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    debugPrint('→ ${options.method} ${options.uri}');
    handler.next(options);
  }

  @override
  void onResponse(Response<dynamic> response,
      ResponseInterceptorHandler handler) {
    debugPrint('← ${response.statusCode} ${response.requestOptions.uri} '
        '(${response.data.toString().length} chars)');
    handler.next(response);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    debugPrint('✗ ${err.requestOptions.uri}: ${err.message}');
    handler.next(err);
  }
}

class User {
  final int id;
  final String name;
  final String email;
  const User({required this.id, required this.name, required this.email});

  factory User.fromJson(Map<String, dynamic> j) =>
      User(id: j['id'] as int, name: j['name'] as String,
          email: j['email'] as String);
}

void main() => runApp(const DioApp());

class DioApp extends StatelessWidget {
  const DioApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
        home: const DioPage(),
      );
}

class DioPage extends StatefulWidget {
  const DioPage({super.key});
  @override
  State<DioPage> createState() => _DioPageState();
}

class _DioPageState extends State<DioPage> {
  final _dio = Dio(BaseOptions(
    baseUrl: 'https://jsonplaceholder.typicode.com',
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 15),
  ))..interceptors.addAll([
      AuthInterceptor('demo-token'),
      LogInterceptor(),
    ]);

  List<User>? _users;
  String _status = 'آماده';

  Future<void> _load() async {
    setState(() => _status = 'در حال دریافت...');
    try {
      final r = await _dio.get<List<dynamic>>('/users',
          queryParameters: {'_limit': '8'});
      final users = (r.data!)
          .map((e) => User.fromJson(e as Map<String, dynamic>))
          .toList();
      setState(() {
        _users = users;
        _status = '${users.length} کاربر دریافت شد';
      });
    } on DioException catch (e) {
      setState(() => _status = 'خطا: ${e.message} (${e.response?.statusCode})');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dio + Interceptors')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(onPressed: _load, child: const Text('GET /users')),
                const SizedBox(width: 12),
                Expanded(child: Text(_status)),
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
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
