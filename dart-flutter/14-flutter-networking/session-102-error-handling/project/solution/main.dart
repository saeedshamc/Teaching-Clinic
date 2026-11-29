import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

String friendlyMessage(DioException e) {
  final code = e.response?.statusCode ?? 0;
  return switch (e.type) {
    DioExceptionType.connectionTimeout ||
    DioExceptionType.sendTimeout ||
    DioExceptionType.receiveTimeout => 'سرور پاسخ نداد',
    DioExceptionType.connectionError => 'اینترنت قطع است',
    DioExceptionType.badResponse => switch (code) {
        401 => 'احراز هویت لازم است',
        403 => 'دسترسی ندارید',
        404 => 'یافت نشد',
        429 => 'محدودیت نرخ',
        >= 500 => 'خطای سرور',
        _ => 'خطا ($code)',
      },
    DioExceptionType.cancel => 'لغو شد',
    _ => 'خطای غیرمنتظره',
  };
}

class RetryInterceptor extends Interceptor {
  final Dio dio;
  final int maxRetries;
  RetryInterceptor(this.dio, {this.maxRetries = 2});

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    final retries = err.requestOptions.extra['retry'] as int? ?? 0;
    final retryable = switch (err.type) {
      DioExceptionType.connectionTimeout ||
      DioExceptionType.sendTimeout ||
      DioExceptionType.receiveTimeout ||
      DioExceptionType.connectionError => true,
      DioExceptionType.badResponse => (err.response?.statusCode ?? 0) >= 500,
      _ => false,
    };
    if (!retryable || retries >= maxRetries) return handler.next(err);
    err.requestOptions.extra['retry'] = retries + 1;
    await Future.delayed(Duration(milliseconds: 300 * (retries + 1)));
    try {
      handler.resolve(await dio.fetch(err.requestOptions));
    } on DioException catch (e) {
      handler.next(e);
    }
  }
}

class CircuitBreaker {
  int failures = 0;
  DateTime? _openedAt;
  bool _probe = false;
  static const _threshold = 4;
  static const _cooldown = Duration(seconds: 30);

  bool get isOpen {
    if (failures < _threshold || _openedAt == null) return false;
    if (DateTime.now().difference(_openedAt!) > _cooldown) {
      _probe = true;
      return false;
    }
    return true;
  }

  void recordSuccess() {
    failures = 0;
    _openedAt = null;
    _probe = false;
  }

  void recordFailure() {
    if (_probe) {
      _openedAt = DateTime.now();
      _probe = false;
      return;
    }
    failures++;
    if (failures >= _threshold) _openedAt = DateTime.now();
  }
}

class ErrorState extends StatelessWidget {
  final String message;
  final VoidCallback onRetry;
  const ErrorState({super.key, required this.message, required this.onRetry});
  @override
  Widget build(BuildContext context) => Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off, size: 60),
            const SizedBox(height: 12),
            Text(message, textAlign: TextAlign.center),
            const SizedBox(height: 12),
            FilledButton.icon(
                onPressed: onRetry,
                icon: const Icon(Icons.refresh),
                label: const Text('تلاش مجدد')),
          ],
        ),
      );
}

class User {
  final int id;
  final String name;
  const User({required this.id, required this.name});
  factory User.fromJson(Map<String, dynamic> j) =>
      User(id: j['id'] as int, name: j['name'] as String? ?? '');
}

void main() => runApp(const ResilientApp());

class ResilientApp extends StatelessWidget {
  const ResilientApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
        home: const ResilientPage(),
      );
}

class ResilientPage extends StatefulWidget {
  const ResilientPage({super.key});
  @override
  State<ResilientPage> createState() => _ResilientPageState();
}

class _ResilientPageState extends State<ResilientPage> {
  late final Dio _dio = Dio(BaseOptions(
      baseUrl: 'https://jsonplaceholder.typicode.com',
      connectTimeout: const Duration(seconds: 8)))
    ..interceptors.add(RetryInterceptor(Dio(
        BaseOptions(baseUrl: 'https://jsonplaceholder.typicode.com'))));

  final _breaker = CircuitBreaker();
  List<User>? _users;
  String? _error;
  bool _loading = false;
  bool _offline = false;

  Future<void> _load() async {
    if (_breaker.isOpen) {
      setState(() => _error = 'سرویس موقتاً قطع است');
      return;
    }
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final path = _offline ? '/dead' : '/users';
      final r = await _dio.get<List<dynamic>>(path,
          queryParameters: {'_limit': '5'});
      _breaker.recordSuccess();
      setState(() => _users = (r.data!)
          .map((e) => User.fromJson(e as Map<String, dynamic>))
          .toList());
    } on DioException catch (e) {
      _breaker.recordFailure();
      setState(() => _error = friendlyMessage(e));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Resilient API')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilterChip(
                  label: const Text('آفلاین'),
                  selected: _offline,
                  onSelected: (v) => setState(() => _offline = v),
                ),
                const Spacer(),
                Text('${_breaker.failures} failures'),
              ],
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : _error != null
                    ? ErrorState(message: _error!, onRetry: _load)
                    : _users == null
                        ? const Center(child: Text('دکمهٔ تلاش مجدد را بزنید'))
                        : ListView.builder(
                            itemCount: _users!.length,
                            itemBuilder: (_, i) => ListTile(
                              leading: CircleAvatar(
                                  child: Text('${_users![i].id}')),
                              title: Text(_users![i].name),
                            ),
                          ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
          onPressed: _load, child: const Icon(Icons.refresh)),
    );
  }
}
