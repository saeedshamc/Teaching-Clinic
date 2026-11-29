// Inventory Management — پاسخ capstone جلسهٔ ۳۰
// ترکیب OOP + Collections + Generics + Comparable + Extensions

enum Category { electronics, books, clothing, food }

class Product implements Comparable<Product> {
  String name;
  double price;
  int stock;
  Category category;

  Product(this.name, this.price, this.stock, this.category);

  double get totalValue => price * stock;
  bool get isLowStock => stock < 5;

  @override
  int compareTo(Product other) => name.compareTo(other.name);

  @override String toString() =>
      '$name (\$${price.toStringAsFixed(2)}, stock: $stock, ${category.name})';
}

class Inventory<T> {
  final List<T> _items = [];

  void add(T item) => _items.add(item);
  bool remove(T item) => _items.remove(item);
  List<T> getAll() => List.unmodifiable(_items);
  int get count => _items.length;

  T? find(bool Function(T) test) =>
      _items.where(test).firstOrNull;

  List<T> search(bool Function(T) test) =>
      _items.where(test).toList();

  void sort([int Function(T, T)? compare]) =>
      _items.sort(compare);

  void clear() => _items.clear();
}

extension on List<Product> {
  double get totalValue => fold(0.0, (sum, p) => sum + p.totalValue);
  List<Product> get lowStock => where((p) => p.isLowStock).toList();
  Map<Category, int> get byCategory {
    var map = <Category, int>{};
    for (var p in this) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }
}

void main() {
  var inventory = Inventory<Product>();

  // ---------- add products ----------
  inventory.add(Product('Laptop', 999.99, 10, Category.electronics));
  inventory.add(Product('Mouse', 25.50, 50, Category.electronics));
  inventory.add(Product('Dart Book', 45.00, 3, Category.books));
  inventory.add(Product('T-Shirt', 15.00, 100, Category.clothing));
  inventory.add(Product('Apple', 1.20, 2, Category.food));

  var products = inventory.getAll();

  print('=== Inventory System ===');
  print('Products: ${inventory.count}');
  print('Total value: \$${products.totalValue.toStringAsFixed(2)}');
  print('Low stock: ${products.lowStock.length} items');

  print('\n=== Low Stock Items ===');
  for (var p in products.lowStock) {
    print('  $p');
  }

  print('\n=== By Category ===');
  products.byCategory.forEach((cat, count) {
    print('  ${cat.name}: $count');
  });

  print('\n=== Sorted by Name ===');
  var sorted = List.of(products)..sort();
  for (var p in sorted) print('  $p');

  print('\n=== Sorted by Price (desc) ===');
  var byPrice = List.of(products)
    ..sort((a, b) => b.price.compareTo(a.price));
  for (var p in byPrice) print('  $p');

  print('\n=== Search electronics ===');
  var electronics = inventory.search((p) => p.category == Category.electronics);
  for (var p in electronics) print('  $p');

  // ---------- remove ----------
  inventory.remove(products.firstWhere((p) => p.name == 'Apple'));
  print('\nAfter removing Apple: ${inventory.count} products');
}
