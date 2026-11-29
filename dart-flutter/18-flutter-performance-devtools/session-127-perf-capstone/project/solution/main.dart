import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() {
  debugPrint('Catalog starting...');
  runApp(const CatalogApp());
}

class CatalogApp extends StatelessWidget {
  const CatalogApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Catalog',
        theme: ThemeData(colorSchemeSeed: Colors.deepPurple, useMaterial3: true),
        showPerformanceOverlay: kDebugMode,
        home: const CatalogPage(),
      );
}

class Product {
  final String id;
  final String name;
  final double price;
  final String category;
  const Product({required this.id, required this.name, required this.price, required this.category});
}

class CatalogPage extends StatefulWidget {
  const CatalogPage({super.key});
  @override
  State<CatalogPage> createState() => _CatalogPageState();
}

class _CatalogPageState extends State<CatalogPage> {
  final _searchCtrl = TextEditingController();
  final _searchNotifier = ValueNotifier<String>('');
  final _sortNotifier = ValueNotifier<String>('name');
  late final List<Product> _products;

  @override
  void initState() {
    super.initState();
    _products = List.generate(500, (i) => Product(
      id: 'p$i',
      name: 'Product ${i + 1}',
      price: (i + 1) * 9.99,
      category: ['Electronics', 'Clothing', 'Food', 'Books'][i % 4],
    ));
  }

  @override
  void dispose() {
    _searchCtrl.dispose();
    _searchNotifier.dispose();
    _sortNotifier.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Catalog'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(110),
          child: Padding(
            padding: const EdgeInsets.all(8),
            child: Column(
              children: [
                TextField(
                  controller: _searchCtrl,
                  decoration: const InputDecoration(
                    hintText: 'Search...',
                    prefixIcon: Icon(Icons.search),
                    border: OutlineInputBorder(),
                    isDense: true,
                  ),
                  onChanged: (v) => _searchNotifier.value = v,
                ),
                const SizedBox(height: 8),
                ValueListenableBuilder<String>(
                  valueListenable: _sortNotifier,
                  builder: (context, sort, _) => Row(
                    children: ['name', 'price', 'category'].map((s) => Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: ChoiceChip(
                        label: Text(s),
                        selected: sort == s,
                        onSelected: (_) => _sortNotifier.value = s,
                      ),
                    )).toList(),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
      body: ValueListenableBuilder<String>(
        valueListenable: _searchNotifier,
        builder: (context, search, _) {
          return ValueListenableBuilder<String>(
            valueListenable: _sortNotifier,
            builder: (context, sort, _) {
              var filtered = _products;
              if (search.isNotEmpty) {
                filtered = filtered.where((p) =>
                  p.name.toLowerCase().contains(search.toLowerCase())).toList();
              }
              switch (sort) {
                case 'price': filtered.sort((a,b) => a.price.compareTo(b.price)); break;
                case 'category': filtered.sort((a,b) => a.category.compareTo(b.category)); break;
                default: filtered.sort((a,b) => a.name.compareTo(b.name));
              }
              return ListView.builder(
                itemCount: filtered.length,
                itemBuilder: (context, i) => RepaintBoundary(
                  child: _ProductCard(product: filtered[i]),
                ),
              );
            },
          );
        },
      ),
    );
  }
}

class _ProductCard extends StatelessWidget {
  final Product product;
  const _ProductCard({required this.product});
  @override
  Widget build(BuildContext context) => Card(
    margin: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
    child: ListTile(
      leading: CircleAvatar(
        backgroundColor: Colors.deepPurple.shade100,
        child: Text(product.name[0], style: const TextStyle(color: Colors.deepPurple)),
      ),
      title: Text(product.name),
      subtitle: Text(product.category),
      trailing: Text('\$${product.price.toStringAsFixed(2)}',
        style: const TextStyle(fontWeight: FontWeight.bold)),
    ),
  );
}
