import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() {
  debugPrint('Product Catalog starting...');
  runApp(const CatalogApp());
}

class CatalogApp extends StatelessWidget {
  const CatalogApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Product Catalog',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      showPerformanceOverlay: kDebugMode,
      home: const CatalogPage(),
    );
  }
}

class Product {
  final String id;
  final String name;
  final double price;
  final String category;

  const Product({
    required this.id,
    required this.name,
    required this.price,
    required this.category,
  });
}

class CatalogPage extends StatefulWidget {
  const CatalogPage({super.key});

  @override
  State<CatalogPage> createState() => _CatalogPageState();
}

class _CatalogPageState extends State<CatalogPage> {
  final _searchController = TextEditingController();
  final _searchNotifier = ValueNotifier<String>('');
  final _sortNotifier = ValueNotifier<String>('name');
  late List<Product> _products;

  @override
  void initState() {
    super.initState();
    debugPrint('CatalogPage initState');
    _products = _generateProducts();
  }

  @override
  void dispose() {
    _searchController.dispose();
    _searchNotifier.dispose();
    _sortNotifier.dispose();
    super.dispose();
  }

  List<Product> _generateProducts() {
    return List.generate(500, (i) => Product(
          id: 'prod_$i',
          name: 'Product ${i + 1}',
          price: (i + 1) * 10.0,
          category: ['Electronics', 'Clothing', 'Food', 'Books'][i % 4],
        ));
  }

  List<Product> _filterAndSort(List<Product> products, String search, String sort) {
    var filtered = products;
    if (search.isNotEmpty) {
      filtered = filtered
          .where((p) => p.name.toLowerCase().contains(search.toLowerCase()))
          .toList();
    }
    switch (sort) {
      case 'price':
        filtered.sort((a, b) => a.price.compareTo(b.price));
        break;
      case 'name':
        filtered.sort((a, b) => a.name.compareTo(b.name));
        break;
      case 'category':
        filtered.sort((a, b) => a.category.compareTo(b.category));
        break;
    }
    return filtered;
  }

  @override
  Widget build(BuildContext context) {
    debugPrint('CatalogPage build');
    return Scaffold(
      appBar: AppBar(
        title: const Text('Product Catalog'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(110),
          child: Padding(
            padding: const EdgeInsets.all(8),
            child: Column(
              children: [
                TextField(
                  controller: _searchController,
                  decoration: const InputDecoration(
                    hintText: 'Search products...',
                    prefixIcon: Icon(Icons.search),
                    border: OutlineInputBorder(),
                    isDense: true,
                  ),
                  onChanged: (v) => _searchNotifier.value = v,
                ),
                const SizedBox(height: 8),
                ValueListenableBuilder<String>(
                  valueListenable: _sortNotifier,
                  builder: (context, sort, child) {
                    return Row(
                      children: ['name', 'price', 'category'].map((s) {
                        return Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: ChoiceChip(
                            label: Text(s),
                            selected: sort == s,
                            onSelected: (_) => _sortNotifier.value = s,
                          ),
                        );
                      }).toList(),
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ),
      body: ValueListenableBuilder<String>(
        valueListenable: _searchNotifier,
        builder: (context, search, child) {
          return ValueListenableBuilder<String>(
            valueListenable: _sortNotifier,
            builder: (context, sort, child) {
              final products = _filterAndSort(_products, search, sort);
              return ListView.builder(
                itemCount: products.length,
                itemBuilder: (context, i) => RepaintBoundary(
                  child: _ProductCard(product: products[i]),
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
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: Colors.purple.shade100,
          child: Text(
            product.name[0],
            style: const TextStyle(color: Colors.purple),
          ),
        ),
        title: Text(product.name),
        subtitle: Text(product.category),
        trailing: Text(
          '\$${product.price.toStringAsFixed(2)}',
          style: const TextStyle(
            fontWeight: FontWeight.bold,
            fontSize: 16,
          ),
        ),
      ),
    );
  }
}
