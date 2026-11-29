import 'package:flutter/material.dart';

/// Simple calculator for unit testing demo
class Calculator {
  int add(int a, int b) => a + b;
  int subtract(int a, int b) => a - b;
  double divide(double a, double b) {
    if (b == 0) throw ArgumentError('Division by zero');
    return a / b;
  }
}

/// Shopping cart for unit testing demo
class Item {
  final String name;
  final double price;
  final int quantity;

  const Item(this.name, this.price, [this.quantity = 1]);

  double get total => price * quantity;
}

class ShoppingCart {
  final List<Item> _items = [];

  void add(Item item) => _items.add(item);
  void clear() => _items.clear();
  int get itemCount => _items.length;

  double get total => _items.fold(0.0, (sum, item) => sum + item.total);

  List<Item> get items => List.unmodifiable(_items);
}

void main() => runApp(const UnitTestApp());

class UnitTestApp extends StatelessWidget {
  const UnitTestApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Unit Test Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const DemoPage(),
    );
  }
}

class DemoPage extends StatelessWidget {
  const DemoPage({super.key});

  @override
  Widget build(BuildContext context) {
    final calc = Calculator();
    final cart = ShoppingCart()
      ..add(const Item('Apple', 1.50))
      ..add(const Item('Banana', 0.75, 2));

    return Scaffold(
      appBar: AppBar(title: const Text('Unit Test Demo')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('2 + 3 = ${calc.add(2, 3)}'),
            Text('10 - 4 = ${calc.subtract(10, 4)}'),
            Text('10 / 2 = ${calc.divide(10, 2)}'),
            const Divider(),
            Text('Cart total: \$${cart.total.toStringAsFixed(2)}'),
            Text('Items: ${cart.itemCount}'),
          ],
        ),
      ),
    );
  }
}
