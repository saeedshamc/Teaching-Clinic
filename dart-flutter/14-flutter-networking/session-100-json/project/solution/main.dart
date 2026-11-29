import 'dart:convert';

import 'package:flutter/material.dart';

class Comment {
  final int id;
  final String text;
  const Comment({required this.id, required this.text});
  factory Comment.fromJson(Map<String, dynamic> j) =>
      Comment(id: j['id'] as int, text: j['text'] as String? ?? '');
  Map<String, dynamic> toJson() => {'id': id, 'text': text};
}

class Post {
  final int id;
  final String title;
  final List<Comment> comments;
  const Post({required this.id, required this.title, required this.comments});
  factory Post.fromJson(Map<String, dynamic> j) => Post(
        id: j['id'] as int,
        title: j['title'] as String? ?? '',
        comments: (j['comments'] as List? ?? [])
            .map((e) => Comment.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'comments': comments.map((c) => c.toJson()).toList(),
      };
}

class User {
  final int id;
  final String name;
  final List<Post> posts;
  const User({required this.id, required this.name, required this.posts});
  factory User.fromJson(Map<String, dynamic> j) => User(
        id: j['id'] as int,
        name: j['name'] as String? ?? 'Unknown',
        posts: (j['posts'] as List? ?? [])
            .map((e) => Post.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'posts': posts.map((p) => p.toJson()).toList(),
      };
}

List<T> parseList<T>(String body, T Function(Map<String, dynamic>) decode) {
  final decoded = jsonDecode(body);
  if (decoded is! List) throw const FormatException('Expected JSON array');
  return decoded.map((e) => decode(e as Map<String, dynamic>)).toList();
}

class PagedResult<T> {
  final List<T> data;
  final int page;
  final int totalPages;
  const PagedResult(
      {required this.data, required this.page, required this.totalPages});

  factory PagedResult.fromJson(Map<String, dynamic> j,
          T Function(Map<String, dynamic>) decode) =>
      PagedResult(
        data: (j['data'] as List? ?? [])
            .map((e) => decode(e as Map<String, dynamic>))
            .toList(),
        page: j['page'] as int? ?? 1,
        totalPages: j['totalPages'] as int? ?? 1,
      );
}

const kApiResponse = '''
{
  "id": 3,
  "name": "Leila",
  "posts": [
    {"id": 10, "title": "First", "comments": [{"id": 1, "text": "Nice!"}]},
    {"id": 11, "title": "Second", "comments": []}
  ]
}
''';

void main() => runApp(const ParserApp());

class ParserApp extends StatelessWidget {
  const ParserApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.brown, useMaterial3: true),
        home: const ParserPage(),
      );
}

class ParserPage extends StatelessWidget {
  const ParserPage({super.key});
  @override
  Widget build(BuildContext context) {
    final user = User.fromJson(jsonDecode(kApiResponse) as Map<String, dynamic>);
    return Scaffold(
      appBar: AppBar(title: const Text('Response Parser')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text(user.name, style: const TextStyle(fontSize: 20)),
          const SizedBox(height: 8),
          ...user.posts.expand((p) => [
                ListTile(
                  dense: true,
                  leading: Text('#${p.id}'),
                  title: Text(p.title),
                  subtitle: Text('${p.comments.length} کامنت'),
                ),
                ...p.comments.map((c) => Padding(
                      padding: const EdgeInsets.only(right: 32, bottom: 4),
                      child: Text('💬 ${c.text}'),
                    )),
              ]),
        ],
      ),
    );
  }
}
