import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class CachedResponse {
  final String body;
  final int statusCode;
  final DateTime cachedAt;
  const CachedResponse(this.body, this.statusCode, this.cachedAt);

  Map<String, dynamic> toJson() => {
        'body': body,
        'statusCode': statusCode,
        'cachedAt': cachedAt.toIso8601String(),
      };

  factory CachedResponse.fromJson(Map<String, dynamic> j) => CachedResponse(
      j['body'] as String,
      j['statusCode'] as int,
      DateTime.parse(j['cachedAt'] as String));
}

/// Returns (response, servedFromCache).
typedef CachedResult = (http.Response, bool);

class CachedApi {
  final SharedPreferences prefs;
  final Duration ttl;
  CachedApi(this.prefs, {this.ttl = const Duration(minutes: 5)});

  Future<CachedResult> get(Uri uri) async {
    final key = 'cache:${uri.toString()}';
    final raw = prefs.getString(key);
    CachedResponse? cached;
    if (raw != null) {
      cached =
          CachedResponse.fromJson(jsonDecode(raw) as Map<String, dynamic>);
    }
    final fresh = cached != null &&
        DateTime.now().difference(cached.cachedAt) < ttl;
    if (fresh) {
      return (http.Response(cached.body, cached.statusCode), true);
    }
    try {
      final r = await http.get(uri).timeout(const Duration(seconds: 10));
      if (r.statusCode == 200) {
        await prefs.setString(
            key,
            jsonEncode(CachedResponse(
                    r.body, r.statusCode, DateTime.now())
                .toJson()));
      }
      return (r, false);
    } catch (_) {
      if (cached != null) {
        return (http.Response(cached.body, cached.statusCode), true);
      }
      rethrow;
    }
  }

  Future<void> clear(Uri uri) => prefs.remove('cache:${uri.toString()}');
}

class Article {
  final int id;
  final String title;
  const Article({required this.id, required this.title});
  factory Article.fromJson(Map<String, dynamic> j) =>
      Article(id: j['id'] as int, title: j['title'] as String? ?? '');
}

void main() => runApp(const ReaderApp());

class ReaderApp extends StatelessWidget {
  const ReaderApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
        home: const ReaderPage(),
      );
}

class ReaderPage extends StatefulWidget {
  const ReaderPage({super.key});
  @override
  State<ReaderPage> createState() => _ReaderPageState();
}

class _ReaderPageState extends State<ReaderPage> {
  CachedApi? _api;
  List<Article>? _articles;
  String _status = 'آماده';
  bool _stale = false;
  bool _offline = false;

  static final _uri =
      Uri.parse('https://jsonplaceholder.typicode.com/posts?_limit=10');

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance()
        .then((p) => setState(() => _api = CachedApi(p)));
  }

  Future<void> _load({bool refresh = false}) async {
    if (_api == null) return;
    if (refresh) await _api!.clear(_uri);
    setState(() {
      _status = 'در حال دریافت...';
      _stale = false;
    });
    try {
      final target = _offline
          ? Uri.parse('https://jsonplaceholder.typicode.com/dead-endpoint')
          : _uri;
      final (r, fromCache) = await _api!.get(target);
      if (!mounted) return;
      if (r.statusCode == 200) {
        setState(() {
          _articles = (jsonDecode(r.body) as List)
              .map((e) => Article.fromJson(e as Map<String, dynamic>))
              .toList();
          _stale = fromCache;
          _status = fromCache ? 'داده قدیمی (کش)' : 'به‌روز از شبکه';
        });
      }
    } catch (e) {
      if (mounted) setState(() => _status = 'خطا: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Offline Reader')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(
                    onPressed: _api == null ? null : _load,
                    child: const Text('Load')),
                const SizedBox(width: 8),
                FilterChip(
                  label: const Text('آفلاین'),
                  selected: _offline,
                  onSelected: (v) => setState(() => _offline = v),
                ),
                const Spacer(),
                Text(_status, style: const TextStyle(fontSize: 12)),
              ],
            ),
          ),
          if (_stale)
            Container(
              width: double.infinity,
              color: Colors.orange.withValues(alpha: 0.15),
              padding:
                  const EdgeInsets.symmetric(vertical: 6, horizontal: 12),
              child: const Text('⚠ داده‌ها از حافظهٔ کش خوانده شده‌اند',
                  style: TextStyle(fontSize: 12)),
            ),
          Expanded(
            child: _articles == null
                ? const Center(child: Text('دکمه را بزنید'))
                : ListView.builder(
                    itemCount: _articles!.length,
                    itemBuilder: (_, i) => ListTile(
                      leading: Text('#${_articles![i].id}'),
                      title: Text(_articles![i].title),
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
