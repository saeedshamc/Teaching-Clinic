import 'package:flutter/material.dart';
import '../models/product.dart';

class ProductCard extends StatelessWidget {
  final Product product;
  const ProductCard({super.key, required this.product});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: Icon(_iconFor(product.icon), size: 32),
        title: Text(product.name),
        subtitle: Text(product.category),
        trailing: Text('\$${product.price.toStringAsFixed(0)}',
            style: const TextStyle(fontWeight: FontWeight.bold)),
      ),
    );
  }

  IconData _iconFor(String name) => switch (name) {
        'phone_iphone' => Icons.phone_iphone,
        'laptop_mac' => Icons.laptop_mac,
        'checkroom' => Icons.checkroom,
        'menu_book' => Icons.menu_book,
        'directions_run' => Icons.directions_run,
        _ => Icons.shopping_bag,
      };
}
