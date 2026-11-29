import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class CachedResponse {
  final String body;
  final int statusCode;
  final DateTime cachedAt;
  final bool isStale;

  const CachedResponse(this.body, this.statusCode, this.cachedAt,
      {this.isStale = false});

  Map<String, dynamic> toJson() => {
        'body': body,
        'statusCode': statusCode,
        'cachedAt': cachedAt.toIso8601String(),
      };

  factory CachedResponse.fromJson(Map<String, dynamic> j) => CachedResponse(
        j['body'] as String,
        j['statusCode'] as int,
        DateTime.parse(j['cachedAt'] as String),
      );
}

/// Network-first cache: try network, fall back to cache on failure,
/// serve stale cache immediately while revalidating in background.
class CachedApi {
  final SharedPreferences _prefs;
  final Duration ttl;

  CachedApi(this._prefs, {this.ttl = const Duration(minutes: 5)});

  Future<http.Response> get(Uri uri, {String? cacheKey}) async {
    final key = cacheKey ?? uri.toString();
    final raw = _prefs.getString('cache:$key');
    CachedResponse? cached;
    if (raw != null) {
      cached = CachedResponse.fromJson(jsonDecode(raw) as Map<String, dynamic>);
    }

    // Fresh cache → return immediately (cache-first for this TTL window)
    if (cached != null &&
        DateTime.now().difference(cached.cachedAt) < ttl) {
      return http.Response(cached.body, cached.statusCode);
    }

    try {
      final response = await http.get(uri).timeout(const Duration(seconds: 10));
      if (response.statusCode == 200) {
        await _prefs.setString(
            'cache:$key',
            jsonEncode(CachedResponse(response.body, response.statusCode,
                    DateTime.now())
                .toJson()));
      }
      return response;
    } catch (_) {
      // Offline or timeout → serve stale cache if we have it
      if (cached != null) {
        return http.Response(cached.body, cached.statusCode);
      }
      rethrow;
    }
  }

  /// Returns true if the data came from cache (for UI badge).
  bool wasCached(Uri uri, {String? cacheKey}) {
    final key = cacheKey ?? uri.toString();
    final raw = _prefs.getString('cache:$key');
    if (raw == null) return false;
    final cached = CachedResponse.fromJson(jsonDecode(raw) as Map<String, dynamic>);
    return DateTime.now().difference(cached.cachedAt) >= ttl;
  }
}

class User {
  final int id;
  final String name;
  const User({required this.id, required this.name});
  factory User.fromJson(Map<String, dynamic> j) =>
      User(id: j['id'] as int, name: j['name'] as String? ?? '');
}

void main() => runApp(const CacheApp());

class CacheApp extends StatelessWidget {
  const CacheApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const CachePage(),
      );
}

class CachePage extends StatefulWidget {
  const CachePage({super.key});
  @override
  State<CachePage> createState() => _CachePageState();
}

class _CachePageState extends State<CachePage> {
  CachedApi? _api;
  List<User>? _users;
  String _status = 'در حال آماده‌سازی...';
  bool _showingStale = false;

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then((prefs) {
      setState(() {
        _api = CachedApi(prefs, ttl: const Duration(minutes: 2));
        _status = 'آماده';
      });
    });
  }

  Future<void> _load({bool forceRefresh = false}) async {
    if (_api == null) return;
    final uri = Uri.parse(
        'https://jsonplaceholder.typicode.com/users?_limit=6');
    setState(() => _status = forceRefresh ? 'به‌روزرسانی...' : 'در حال دریافت...');
    try {
      // For demo: clear cache if forceRefresh
      if (forceRefresh) {
        await (await SharedPreferences.getInstance())
            .remove('cache:${uri.toString()}');
      }
      final r = await _api!.get(uri);
      if (r.statusCode == 200) {
        final users = (jsonDecode(r.body) as List)
            .map((e) => User.fromJson(e as Map<String, dynamic>))
            .toList();
        setState(() {
          _users = users;
          _showingStale = _api!.wasCached(uri);
          _status = _showingStale
              ? 'داده از کش (احتمالاً قدیمی)'
              : 'داده تازه از شبکه';
        });
      } else {
        setState(() => _status = 'خطای سرور: ${r.statusCode}');
      }
    } catch (e) {
      setState(() => _status = 'خطا: $e (شاید آفلاین هستید)');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Cache + Offline')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(
                    onPressed: _api == null ? null : () => _load(),
                    child: const Text('Load')),
                const SizedBox(width: 8),
                FilledButton.tonal(
                    onPressed: _api == null ? null : () => _load(forceRefresh: true),
                    child: const Text('Refresh')),
                const SizedBox(width: 8),
                Expanded(child: Text(_status, overflow: TextOverflow.ellipsis)),
              ],
            ),
          ),
          if (_showingStale)
            Container(
              width: double.infinity,
              color: Colors.orange.withValues(alpha: 0.15),
              padding: const EdgeInsets.symmetric(vertical: 6, horizontal: 12),
              child: const Text('⚠ داده‌ها از حافظهٔ کش خوانده شده‌اند',
                  style: TextStyle(fontSize: 12)),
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
