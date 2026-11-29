import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

/// Maps any DioException to a user-friendly Persian message.
String friendlyMessage(DioException e) {
  final code = e.response?.statusCode ?? 0;
  return switch (e.type) {
    DioExceptionType.connectionTimeout ||
    DioExceptionType.sendTimeout ||
    DioExceptionType.receiveTimeout =>
      'سرور پاسخ نداد — دوباره تلاش کنید',
    DioExceptionType.connectionError => 'اتصال اینترنت برقرار نیست',
    DioExceptionType.badResponse => switch (code) {
        400 => 'درخواست نامعتبر است',
        401 => 'لطفاً دوباره وارد شوید',
        403 => 'دسترسی ندارید',
        404 => 'مورد پیدا نشد',
        429 => 'درخواست‌ها زیاد است — کمی صبر کنید',
        >= 500 => 'خطای سرور — بعداً تلاش کنید',
        _ => 'خطای ناشناخته ($code)',
      },
    DioExceptionType.cancel => 'درخواست لغو شد',
    _ => 'خطای غیرمنتظره: ${e.message}',
  };
}

/// Retry with exponential backoff — only retry transient failures.
Future<T> withRetry<T>(Future<T> Function() action,
    {int maxAttempts = 3}) async {
  var attempt = 0;
  while (true) {
    try {
      return await action();
    } on DioException catch (e) {
      attempt++;
      final retryable = switch (e.type) {
        DioExceptionType.connectionTimeout ||
        DioExceptionType.sendTimeout ||
        DioExceptionType.receiveTimeout ||
        DioExceptionType.connectionError =>
          true,
        DioExceptionType.badResponse =>
          (e.response?.statusCode ?? 0) >= 500 ||
              e.response?.statusCode == 429,
        _ => false,
      };
      if (!retryable || attempt >= maxAttempts) rethrow;
      final delay = Duration(milliseconds: 400 * (1 << attempt));
      await Future.delayed(delay);
    }
  }
}

/// Simple circuit breaker — stops hammering a dead server.
class CircuitBreaker {
  int failures = 0;
  DateTime? _openedAt;
  static const _threshold = 4;
  static const _cooldown = Duration(seconds: 20);

  bool get isOpen {
    if (failures < _threshold || _openedAt == null) return false;
    if (DateTime.now().difference(_openedAt!) > _cooldown) {
      failures = 0; // cooldown passed — half-open again
      _openedAt = null;
      return false;
    }
    return true;
  }

  void recordSuccess() {
    failures = 0;
    _openedAt = null;
  }

  void recordFailure() {
    failures++;
    if (failures >= _threshold) _openedAt = DateTime.now();
  }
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
        theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
        home: const ResilientPage(),
      );
}

class ResilientPage extends StatefulWidget {
  const ResilientPage({super.key});
  @override
  State<ResilientPage> createState() => _ResilientPageState();
}

class _ResilientPageState extends State<ResilientPage> {
  final _dio = Dio(BaseOptions(
    baseUrl: 'https://jsonplaceholder.typicode.com',
    connectTimeout: const Duration(seconds: 8),
  ));
  final _breaker = CircuitBreaker();

  List<User>? _users;
  String _status = 'آماده';
  bool _offlineMode = false;

  Future<void> _load() async {
    if (_breaker.isOpen) {
      setState(() => _status = 'سرویس موقتاً در دسترس نیست (circuit open)');
      return;
    }
    setState(() => _status = _offlineMode ? 'شبیه‌سازی آفلاین...' : 'در حال دریافت...');
    try {
      final users = await withRetry(() async {
        // offline simulation: hit a dead endpoint to force an error
        final path = _offlineMode ? '/nonexistent-endpoint-xyz' : '/users';
        final r = await _dio.get<List<dynamic>>(path,
            queryParameters: {'_limit': '5'});
        return (r.data!)
            .map((e) => User.fromJson(e as Map<String, dynamic>))
            .toList();
      });
      _breaker.recordSuccess();
      setState(() {
        _users = users;
        _status = 'OK — ${users.length} کاربر';
      });
    } on DioException catch (e) {
      _breaker.recordFailure();
      setState(() => _status = friendlyMessage(e));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Error Handling + Retry')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(onPressed: _load, child: const Text('Load')),
                const SizedBox(width: 8),
                FilterChip(
                  label: const Text('حالت آفلاین'),
                  selected: _offlineMode,
                  onSelected: (v) => setState(() => _offlineMode = v),
                ),
                const SizedBox(width: 8),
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
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
