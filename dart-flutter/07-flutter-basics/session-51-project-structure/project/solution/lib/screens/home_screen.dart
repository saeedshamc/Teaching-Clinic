import 'package:flutter/material.dart';
import '../services/product_service.dart';
import '../widgets/category_chips.dart';
import '../widgets/product_card.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String _category = 'All';

  @override
  Widget build(BuildContext context) {
    final products = ProductService.getByCategory(_category);
    return Scaffold(
      appBar: AppBar(title: const Text('Shop')),
      body: Column(
        children: [
          CategoryChips(
            selected: _category,
            onSelected: (c) => setState(() => _category = c),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(12),
              itemCount: products.length,
              itemBuilder: (context, i) => ProductCard(product: products[i]),
            ),
          ),
        ],
      ),
    );
  }
}
