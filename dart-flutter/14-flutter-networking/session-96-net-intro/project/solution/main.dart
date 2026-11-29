import 'dart:convert';

import 'package:flutter/material.dart';

class Address {
  final String city;
  final String street;
  const Address({required this.city, required this.street});
  factory Address.fromJson(Map<String, dynamic> j) =>
      Address(city: j['city'] as String, street: j['street'] as String);
}

class Order {
  final int id;
  final double total;
  const Order({required this.id, required this.total});
  factory Order.fromJson(Map<String, dynamic> j) =>
      Order(id: j['id'] as int, total: (j['total'] as num).toDouble());
}

class User {
  final int id;
  final String name;
  final Address address;
  final List<Order> orders;
  const User({
    required this.id,
    required this.name,
    required this.address,
    required this.orders,
  });
  factory User.fromJson(Map<String, dynamic> j) => User(
        id: j['id'] as int,
        name: j['name'] as String,
        address: Address.fromJson(j['address'] as Map<String, dynamic>),
        orders: (j['orders'] as List)
            .map((e) => Order.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
}

const kRawJson = '''
{
  "id": 7,
  "name": "Sara",
  "address": {"city": "Tehran", "street": "Valiasr"},
  "orders": [
    {"id": 101, "total": 250000},
    {"id": 102, "total": 89000.5}
  ]
}
''';

void main() => runApp(const JsonExplorerApp());

class JsonExplorerApp extends StatelessWidget {
  const JsonExplorerApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const ExplorerPage(),
    );
  }
}

class ExplorerPage extends StatefulWidget {
  const ExplorerPage({super.key});
  @override
  State<ExplorerPage> createState() => _ExplorerPageState();
}

class _ExplorerPageState extends State<ExplorerPage> {
  late final User user;
  late final String pretty;
  String? error;

  @override
  void initState() {
    super.initState();
    try {
      user = User.fromJson(jsonDecode(kRawJson) as Map<String, dynamic>);
      pretty = const JsonEncoder.withIndent('  ').convert(
          jsonDecode(kRawJson) as Map<String, dynamic>);
    } on FormatException catch (e) {
      error = e.message;
      user = const User(
          id: 0,
          name: '-',
          address: Address(city: '-', street: '-'),
          orders: []);
      pretty = '';
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('JSON Explorer')),
      body: error != null
          ? Center(child: Text('خطا: $error'))
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Card(
                  child: ListTile(
                    title: Text(user.name),
                    subtitle: Text(
                        '${user.address.city} — ${user.address.street}'),
                    trailing: Text('#${user.id}'),
                  ),
                ),
                const SizedBox(height: 8),
                ...user.orders.map((o) => Card(
                      child: ListTile(
                        leading: const Icon(Icons.receipt_long),
                        title: Text('Order #${o.id}'),
                        trailing: Text('${o.total} تومان'),
                      ),
                    )),
                const SizedBox(height: 12),
                ExpansionTile(
                  title: const Text('JSON خام (pretty)'),
                  children: [
                    Padding(
                      padding: const EdgeInsets.all(12),
                      child: SelectableText(pretty,
                          style: const TextStyle(
                              fontFamily: 'monospace', fontSize: 12)),
                    ),
                  ],
                ),
              ],
            ),
    );
  }
}
