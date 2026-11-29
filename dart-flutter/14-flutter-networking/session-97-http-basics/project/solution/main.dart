import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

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

Future<List<User>> fetchUsers() async {
  final r = await http
      .get(Uri.parse('https://jsonplaceholder.typicode.com/users'))
      .timeout(const Duration(seconds: 10));
  if (r.statusCode != 200) throw Exception('HTTP ${r.statusCode}');
  return (jsonDecode(r.body) as List)
      .map((e) => User.fromJson(e as Map<String, dynamic>))
      .toList();
}

Future<List<Post>> fetchPosts(int userId) async {
  final r = await http
      .get(Uri.parse(
          'https://jsonplaceholder.typicode.com/posts?userId=$userId'))
      .timeout(const Duration(seconds: 10));
  if (r.statusCode != 200) throw Exception('HTTP ${r.statusCode}');
  return (jsonDecode(r.body) as List)
      .map((e) => Post.fromJson(e as Map<String, dynamic>))
      .toList();
}

void main() => runApp(const ProfileApp());

class ProfileApp extends StatelessWidget {
  const ProfileApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
        home: const UsersPage(),
      );
}

class UsersPage extends StatefulWidget {
  const UsersPage({super.key});
  @override
  State<UsersPage> createState() => _UsersPageState();
}

class _UsersPageState extends State<UsersPage> {
  final Future<List<User>> _future = fetchUsers();
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('کاربران')),
      body: FutureBuilder<List<User>>(
        future: _future,
        builder: (context, snap) {
          if (snap.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snap.hasError) {
            return Center(child: Text('خطا: ${snap.error}'));
          }
          final users = snap.data!;
          return ListView.builder(
            itemCount: users.length,
            itemBuilder: (_, i) => ListTile(
              leading: CircleAvatar(child: Text('${users[i].id}')),
              title: Text(users[i].name),
              subtitle: Text(users[i].email),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => PostsPage(user: users[i])),
              ),
            ),
          );
        },
      ),
    );
  }
}

class PostsPage extends StatelessWidget {
  final User user;
  const PostsPage({super.key, required this.user});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('پست‌های ${user.name}')),
      body: FutureBuilder<List<Post>>(
        future: fetchPosts(user.id),
        builder: (context, snap) {
          if (snap.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snap.hasError) {
            return Center(child: Text('خطا: ${snap.error}'));
          }
          return ListView.builder(
            itemCount: snap.data!.length,
            itemBuilder: (_, i) => ListTile(
              leading: Text('#${snap.data![i].id}'),
              title: Text(snap.data![i].title),
            ),
          );
        },
      ),
    );
  }
}
