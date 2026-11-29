import 'dart:convert';

import 'package:flutter/material.dart';

/// A typed model parsed from a JSON payload.
class ApiUser {
  final int id;
  final String name;
  final String email;
  final bool active;
  final List<String> tags;

  const ApiUser({
    required this.id,
    required this.name,
    required this.email,
    required this.active,
    required this.tags,
  });

  factory ApiUser.fromJson(Map<String, dynamic> json) {
    return ApiUser(
      id: json['id'] as int,
      name: json['name'] as String,
      email: json['email'] as String,
      active: json['active'] as bool,
      tags: (json['tags'] as List).cast<String>(),
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'email': email,
        'active': active,
        'tags': tags,
      };
}

/// Sample REST endpoints we will use throughout this phase.
const kEndpoints = [
  ('GET', '/api/users', 'لیست کاربران'),
  ('GET', '/api/users/42', 'یک کاربر خاص'),
  ('POST', '/api/users', 'ساخت کاربر جدید'),
  ('PUT', '/api/users/42', 'ویرایش کامل کاربر'),
  ('PATCH', '/api/users/42', 'ویرایش جزئی کاربر'),
  ('DELETE', '/api/users/42', 'حذف کاربر'),
];

const kStatusCodes = [
  ('200', 'OK — درخواست موفق'),
  ('201', 'Created — منبع ساخته شد'),
  ('400', 'Bad Request — درخواست نامعتبر'),
  ('401', 'Unauthorized — نیاز به احراز هویت'),
  ('404', 'Not Found — منبع پیدا نشد'),
  ('429', 'Too Many Requests — محدودیت نرخ'),
  ('500', 'Internal Server Error — خطای سرور'),
];

void main() => runApp(const NetIntroApp());

class NetIntroApp extends StatelessWidget {
  const NetIntroApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Networking Intro',
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: const ConceptsPage(),
    );
  }
}

class ConceptsPage extends StatelessWidget {
  const ConceptsPage({super.key});

  /// Parse a realistic JSON payload into a typed model —
  /// this is exactly what happens after every network response.
  ApiUser _demoUser() {
    const raw = '''
    {
      "id": 42,
      "name": "Ali Rezaei",
      "email": "ali@example.com",
      "active": true,
      "tags": ["flutter", "dart", "rest"]
    }
    ''';
    return ApiUser.fromJson(jsonDecode(raw) as Map<String, dynamic>);
  }

  @override
  Widget build(BuildContext context) {
    final user = _demoUser();
    return Scaffold(
      appBar: AppBar(title: const Text('مفاهیم شبکه')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('کاربر پارس‌شده از JSON',
                      style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Text('id: ${user.id}'),
                  Text('name: ${user.name}'),
                  Text('email: ${user.email}'),
                  Text('active: ${user.active}'),
                  Text('tags: ${user.tags.join(", ")}'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          const Text('Endpointهای REST',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          ...kEndpoints.map(
            (e) => ListTile(
              dense: true,
              leading: Chip(label: Text(e.$1)),
              title: Text(e.$2),
              subtitle: Text(e.$3),
            ),
          ),
          const SizedBox(height: 12),
          const Text('Status Codeهای مهم',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          ...kStatusCodes.map(
            (s) => ListTile(
              dense: true,
              leading: CircleAvatar(child: Text(s.$1)),
              title: Text(s.$2),
            ),
          ),
        ],
      ),
    );
  }
}
