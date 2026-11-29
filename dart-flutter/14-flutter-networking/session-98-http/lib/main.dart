import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

/// A tiny typed REST client built on package:http.
class ApiClient {
  final String baseUrl;
  final Map<String, String> headers;

  const ApiClient({required this.baseUrl, this.headers = const {}});

  Map<String, String> get _jsonHeaders => {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...headers,
      };

  Future<dynamic> get(String path, [Map<String, String>? query]) async {
    final uri = Uri.parse('$baseUrl$path').replace(
      queryParameters: query,
    );
    final r = await http.get(uri, headers: _jsonHeaders);
    _ensureOk(r);
    return jsonDecode(r.body);
  }

  Future<dynamic> post(String path, Map<String, dynamic> body) async {
    final r = await http.post(
      Uri.parse('$baseUrl$path'),
      headers: _jsonHeaders,
      body: jsonEncode(body),
    );
    _ensureOk(r);
    return jsonDecode(r.body);
  }

  Future<dynamic> put(String path, Map<String, dynamic> body) async {
    final r = await http.put(
      Uri.parse('$baseUrl$path'),
      headers: _jsonHeaders,
      body: jsonEncode(body),
    );
    _ensureOk(r);
    return r.body.isEmpty ? null : jsonDecode(r.body);
  }

  Future<void> delete(String path) async {
    final r = await http.delete(Uri.parse('$baseUrl$path'), headers: _jsonHeaders);
    _ensureOk(r);
  }

  void _ensureOk(http.Response r) {
    if (r.statusCode < 200 || r.statusCode >= 300) {
      throw ApiException(r.statusCode, r.body);
    }
  }
}

class ApiException implements Exception {
  final int statusCode;
  final String body;
  const ApiException(this.statusCode, this.body);
  @override
  String toString() => 'ApiException($statusCode): $body';
}

void main() => runApp(const HttpDeepApp());

class HttpDeepApp extends StatelessWidget {
  const HttpDeepApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const DemoPage(),
    );
  }
}

class DemoPage extends StatefulWidget {
  const DemoPage({super.key});
  @override
  State<DemoPage> createState() => _DemoPageState();
}

class _DemoPageState extends State<DemoPage> {
  final _client = const ApiClient(
      baseUrl: 'https://jsonplaceholder.typicode.com');
  String _log = 'آماده';

  Future<void> _run(String label, Future<dynamic> Function() action) async {
    setState(() => _log = '$label: در حال انجام...');
    try {
      final result = await action();
      setState(() => _log = '$label ✓\n${result.toString().substring(0, result.toString().length.clamp(0, 300))}');
    } catch (e) {
      setState(() => _log = '$label ✗\n$e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('http package')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton(
                  onPressed: () => _run('GET /posts', () => _client.get('/posts', {'_limit': '3'})),
                  child: const Text('GET'),
                ),
                FilledButton.tonal(
                  onPressed: () => _run('POST /posts', () => _client.post('/posts', {'title': 'hi', 'body': 'demo', 'userId': 1})),
                  child: const Text('POST'),
                ),
                FilledButton.tonal(
                  onPressed: () => _run('PUT /posts/1', () => _client.put('/posts/1', {'id': 1, 'title': 'updated', 'body': 'x', 'userId': 1})),
                  child: const Text('PUT'),
                ),
                FilledButton.tonal(
                  onPressed: () => _run('DELETE /posts/1', () => _client.delete('/posts/1')),
                  child: const Text('DELETE'),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Expanded(
              child: Card(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(12),
                  child: SelectableText(_log,
                      style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
