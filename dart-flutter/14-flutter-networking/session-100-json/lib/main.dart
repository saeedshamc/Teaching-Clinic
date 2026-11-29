import 'dart:convert';

import 'package:flutter/material.dart';

enum Role { user, admin, guest }

class Address {
  final String city;
  final String street;
  const Address({required this.city, required this.street});
  factory Address.fromJson(Map<String, dynamic> j) =>
      Address(city: j['city'] as String? ?? '—', street: j['street'] as String? ?? '—');
  Map<String, dynamic> toJson() => {'city': city, 'street': street};
}

class Order {
  final int id;
  final double total;
  const Order({required this.id, required this.total});
  factory Order.fromJson(Map<String, dynamic> j) => Order(
      id: j['id'] as int,
      total: (j['total'] as num? ?? 0).toDouble());
  Map<String, dynamic> toJson() => {'id': id, 'total': total};
}

class User {
  final int id;
  final String name;
  final String? avatarUrl;
  final Address address;
  final List<Order> orders;
  final Role role;

  const User({
    required this.id,
    required this.name,
    this.avatarUrl,
    required this.address,
    required this.orders,
    required this.role,
  });

  factory User.fromJson(Map<String, dynamic> j) => User(
        id: j['id'] as int? ?? 0,
        name: j['name'] as String? ?? 'Unknown',
        avatarUrl: j['avatarUrl'] as String?,
        address: j['address'] is Map<String, dynamic>
            ? Address.fromJson(j['address'] as Map<String, dynamic>)
            : const Address(city: '—', street: '—'),
        orders: (j['orders'] as List? ?? [])
            .map((e) => Order.fromJson(e as Map<String, dynamic>))
            .toList(),
        role: Role.values.asNameMap()[j['role'] as String? ?? 'user'] ?? Role.user,
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'avatarUrl': avatarUrl,
        'address': address.toJson(),
        'orders': orders.map((o) => o.toJson()).toList(),
        'role': role.name,
      };
}

const kComplexJson = '''
{
  "id": 7,
  "name": "Sara",
  "avatarUrl": null,
  "address": {"city": "Tehran", "street": "Valiasr"},
  "orders": [
    {"id": 101, "total": 250000},
    {"id": 102, "total": 89000.5}
  ],
  "role": "admin"
}
''';

void main() => runApp(const JsonApp());

class JsonApp extends StatelessWidget {
  const JsonApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.orange, useMaterial3: true),
        home: const JsonPage(),
      );
}

class JsonPage extends StatelessWidget {
  const JsonPage({super.key});

  @override
  Widget build(BuildContext context) {
    final user = User.fromJson(
        jsonDecode(kComplexJson) as Map<String, dynamic>);
    final roundTrip = jsonEncode(user.toJson());
    return Scaffold(
      appBar: AppBar(title: const Text('JSON Serialization')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.person),
              title: Text('${user.name} (${user.role.name})'),
              subtitle: Text('${user.address.city} — ${user.address.street}'),
            ),
          ),
          const SizedBox(height: 8),
          ...user.orders.map((o) => Card(
                child: ListTile(
                  leading: const Icon(Icons.receipt),
                  title: Text('Order #${o.id}'),
                  trailing: Text('${o.total}'),
                ),
              )),
          const SizedBox(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Round-trip toJson → jsonEncode',
                      style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  SelectableText(roundTrip,
                      style: const TextStyle(
                          fontFamily: 'monospace', fontSize: 11)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
