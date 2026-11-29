import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class ApiException implements Exception {
  final int statusCode;
  final String body;
  const ApiException(this.statusCode, this.body);
  String get message => switch (statusCode) {
        400 => 'درخواست نامعتبر',
        401 || 403 => 'دسترسی غیرمجاز',
        404 => 'یافت نشد',
        429 => 'محدودیت نرخ',
        >= 500 => 'خطای سرور',
        _ => 'خطای $statusCode',
      };
  @override
  String toString() => 'ApiException($statusCode): $message';
}

class RequestLog {
  final String method;
  final String path;
  final int status;
  final Duration duration;
  const RequestLog(this.method, this.path, this.status, this.duration);
}

class ApiClient {
  final String baseUrl;
  final String? token;
  final List<RequestLog> logs = [];

  ApiClient({required this.baseUrl, this.token});

  Map<String, String> get _headers => {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        if (token != null) 'Authorization': 'Bearer $token',
      };

  Future<T> _send<T>(String method, String path,
      {Map<String, String>? query,
      Object? body,
      T Function(dynamic)? decode}) async {
    final uri = Uri.parse('$baseUrl$path').replace(queryParameters: query);
    final sw = Stopwatch()..start();
    final http.Response r;
    switch (method) {
      case 'POST':
        r = await http.post(uri,
            headers: _headers, body: body == null ? null : jsonEncode(body));
      case 'PUT':
        r = await http.put(uri,
            headers: _headers, body: body == null ? null : jsonEncode(body));
      case 'DELETE':
        r = await http.delete(uri, headers: _headers);
      default:
        r = await http.get(uri, headers: _headers);
    }
    sw.stop();
    logs.add(RequestLog(method, path, r.statusCode, sw.elapsed));
    if (r.statusCode < 200 || r.statusCode >= 300) {
      throw ApiException(r.statusCode, r.body);
    }
    if (r.body.isEmpty) return decode?.call(null) ?? null as T;
    final data = jsonDecode(r.body);
    return decode != null ? decode(data) : data as T;
  }

  Future<List<T>> getList<T>(String path,
          [Map<String, String>? query,
          T Function(Map<String, dynamic>)? decode]) =>
      _send('GET', path, query: query, decode: (d) => (d as List)
          .map((e) => decode!(e as Map<String, dynamic>))
          .toList());

  Future<T> getOne<T>(String path, T Function(Map<String, dynamic>) decode,
          [Map<String, String>? query]) =>
      _send('GET', path, query: query, decode: (d) => decode(d as Map<String, dynamic>));
}

class User {
  final int id;
  final String name;
  const User({required this.id, required this.name});
  factory User.fromJson(Map<String, dynamic> j) =>
      User(id: j['id'] as int, name: j['name'] as String);
}

void main() => runApp(const TypedClientApp());

class TypedClientApp extends StatelessWidget {
  const TypedClientApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const ClientPage(),
      );
}

class ClientPage extends StatefulWidget {
  const ClientPage({super.key});
  @override
  State<ClientPage> createState() => _ClientPageState();
}

class _ClientPageState extends State<ClientPage> {
  final _client = ApiClient(
      baseUrl: 'https://jsonplaceholder.typicode.com', token: 'demo');
  String _output = '';

  Future<void> _load() async {
    try {
      final users = await _client.getList<User>('/users',
          {'_limit': '5'}, User.fromJson);
      setState(() => _output =
          users.map((u) => '#${u.id} ${u.name}').join('\n'));
    } on ApiException catch (e) {
      setState(() => _output = 'خطا: ${e.message}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Typed API Client')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            FilledButton(onPressed: _load, child: const Text('GET /users')),
            const SizedBox(height: 12),
            Expanded(
              child: Card(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(12),
                  child: SelectableText(_output),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text('${_client.logs.length} request — آخرین‌ها:',
                style: const TextStyle(fontWeight: FontWeight.bold)),
            ..._client.logs.reversed.take(5).map((l) => Text(
                '${l.method} ${l.path} → ${l.status} (${l.duration.inMilliseconds}ms)')),
          ],
        ),
      ),
    );
  }
}
