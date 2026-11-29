import 'dart:convert';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

// ---------- Model ----------
class Article {
  final int id;
  final String title;
  final String body;
  const Article({required this.id, required this.title, required this.body});
  factory Article.fromJson(Map<String, dynamic> j) => Article(
      id: j['id'] as int,
      title: j['title'] as String? ?? '',
      body: j['body'] as String? ?? '');
}

// ---------- API exception ----------
class ApiException implements Exception {
  final int? statusCode;
  final String message;
  const ApiException(this.statusCode, this.message);
  @override
  String toString() => 'ApiException($statusCode): $message';
}

String friendlyMessage(DioException e) {
  final code = e.response?.statusCode ?? 0;
  return switch (e.type) {
    DioExceptionType.connectionTimeout ||
    DioExceptionType.sendTimeout ||
    DioExceptionType.receiveTimeout => 'سرور پاسخ نداد',
    DioExceptionType.connectionError => 'اینترنت قطع است',
    DioExceptionType.badResponse => switch (code) {
        404 => 'مورد پیدا نشد',
        429 => 'درخواست‌ها زیاد است',
        >= 500 => 'خطای سرور',
        _ => 'خطا ($code)',
      },
    _ => 'خطای غیرمنتظره',
  };
}

// ---------- Cache ----------
class Cache {
  final SharedPreferences prefs;
  final Duration ttl;
  Cache(this.prefs, {this.ttl = const Duration(minutes: 10)});

  String? read(String key) {
    final raw = prefs.getString('cache:$key');
    if (raw == null) return null;
    final j = jsonDecode(raw) as Map<String, dynamic>;
    final age = DateTime.now().difference(DateTime.parse(j['at'] as String));
    if (age > ttl) return null; // expired
    return j['body'] as String;
  }

  Future<void> write(String key, String body) => prefs.setString(
      'cache:$key',
      jsonEncode({'body': body, 'at': DateTime.now().toIso8601String()}));

  Future<void> clear(String key) => prefs.remove('cache:$key');
}

// ---------- Repository: network-first, cache fallback ----------
class ArticleRepository {
  final Dio _dio;
  final Cache _cache;
  static const _key = 'articles';

  ArticleRepository(this._dio, this._cache);

  Future<(List<Article>, bool)> fetchArticles() async {
    try {
      final r = await _dio.get<List<dynamic>>('/posts',
          queryParameters: {'_limit': '10'});
      final body = jsonEncode(r.data);
      await _cache.write(_key, body);
      return (_parse(r.data!), false);
    } on DioException catch (e) {
      final cached = _cache.read(_key);
      if (cached != null) {
        return (_parse(jsonDecode(cached) as List), true);
      }
      throw ApiException(e.response?.statusCode, friendlyMessage(e));
    }
  }

  Future<void> refresh() => _cache.clear(_key);

  List<Article> _parse(List<dynamic> data) => data
      .map((e) => Article.fromJson(e as Map<String, dynamic>))
      .toList();
}

void main() => runApp(const NewsApp());

class NewsApp extends StatelessWidget {
  const NewsApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
        home: const NewsPage(),
      );
}

class NewsPage extends StatefulWidget {
  const NewsPage({super.key});
  @override
  State<NewsPage> createState() => _NewsPageState();
}

class _NewsPageState extends State<NewsPage> {
  ArticleRepository? _repo;
  List<Article>? _articles;
  String _status = 'آماده';
  bool _fromCache = false;
  bool _loading = false;

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then((prefs) {
      setState(() => _repo = ArticleRepository(
          Dio(BaseOptions(
              baseUrl: 'https://jsonplaceholder.typicode.com',
              connectTimeout: const Duration(seconds: 10))),
          Cache(prefs)));
    });
  }

  Future<void> _load({bool refresh = false}) async {
    if (_repo == null) return;
    setState(() {
      _loading = true;
      _status = refresh ? 'به‌روزرسانی...' : 'در حال دریافت...';
    });
    try {
      if (refresh) await _repo!.refresh();
      final (articles, fromCache) = await _repo!.fetchArticles();
      if (!mounted) return;
      setState(() {
        _articles = articles;
        _fromCache = fromCache;
        _status = fromCache ? 'داده قدیمی (کش)' : 'به‌روز';
      });
    } on ApiException catch (e) {
      if (mounted) setState(() => _status = e.message);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('News Reader')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(
                    onPressed: _repo == null || _loading
                        ? null
                        : () => _load(),
                    child: const Text('Load')),
                const SizedBox(width: 8),
                FilledButton.tonal(
                    onPressed: _repo == null || _loading
                        ? null
                        : () => _load(refresh: true),
                    child: const Text('Refresh')),
                const Spacer(),
                Text(_status, style: const TextStyle(fontSize: 12)),
              ],
            ),
          ),
          if (_fromCache)
            Container(
              width: double.infinity,
              color: Colors.orange.withValues(alpha: 0.15),
              padding:
                  const EdgeInsets.symmetric(vertical: 4, horizontal: 12),
              child: const Text('⚠ داده از کش', style: TextStyle(fontSize: 12)),
            ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : _articles == null
                    ? const Center(child: Text('دکمه را بزنید'))
                    : ListView.builder(
                        itemCount: _articles!.length,
                        itemBuilder: (_, i) {
                          final a = _articles![i];
                          return ListTile(
                            leading: CircleAvatar(child: Text('${a.id}')),
                            title: Text(a.title,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis),
                            subtitle: Text(a.body,
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis),
                            onTap: () => showDialog(
                              context: context,
                              builder: (_) => AlertDialog(
                                title: Text(a.title),
                                content: SingleChildScrollView(
                                    child: Text(a.body)),
                                actions: [
                                  TextButton(
                                      onPressed: () =>
                                          Navigator.pop(context),
                                      child: const Text('بستن')),
                                ],
                              ),
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
    );
  }
}
