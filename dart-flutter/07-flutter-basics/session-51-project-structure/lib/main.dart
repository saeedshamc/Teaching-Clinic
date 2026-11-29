// جلسه ۵۱ — ساختار پروژهٔ Flutter
// اجرا: flutter run
import 'package:flutter/material.dart';

// main.dart — فقط bootstrap می‌کند
void main() {
  runApp(const MyApp());
}

// app.dart — root widget
class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Structured App',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const HomeScreen(),
    );
  }
}

// ---------- screens/ ----------
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: const Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionTitle(title: 'Featured'),
            SizedBox(height: 8),
            ProductCard(name: 'Widget Pro', price: 29.99),
            SizedBox(height: 8),
            ProductCard(name: 'Dart Kit', price: 19.99),
            SizedBox(height: 16),
            SectionTitle(title: 'Stats'),
            StatRow(views: '1.2K', likes: '350', shares: '89'),
          ],
        ),
      ),
    );
  }
}

// ---------- widgets/ ----------
class SectionTitle extends StatelessWidget {
  final String title;
  const SectionTitle({super.key, required this.title});

  @override
  Widget build(BuildContext context) {
    return Text(title, style: Theme.of(context).textTheme.titleLarge);
  }
}

class ProductCard extends StatelessWidget {
  final String name;
  final double price;
  const ProductCard({super.key, required this.name, required this.price});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: const Icon(Icons.shopping_bag),
        title: Text(name),
        subtitle: Text('\$${price.toStringAsFixed(2)}'),
        trailing: FilledButton(onPressed: () {}, child: const Text('Buy')),
      ),
    );
  }
}

class StatRow extends StatelessWidget {
  final String views, likes, shares;
  const StatRow({super.key, required this.views, required this.likes, required this.shares});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceAround,
      children: [
        _Stat(label: 'Views', value: views),
        _Stat(label: 'Likes', value: likes),
        _Stat(label: 'Shares', value: shares),
      ],
    );
  }
}

class _Stat extends StatelessWidget {
  final String label, value;
  const _Stat({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
    ]);
  }
}

// ---------- models/ ----------
class Product {
  final String name;
  final double price;
  const Product(this.name, this.price);
}

// ---------- services/ ----------
class AnalyticsService {
  static void track(String event) {
    debugPrint('Analytics: $event');
  }
}
