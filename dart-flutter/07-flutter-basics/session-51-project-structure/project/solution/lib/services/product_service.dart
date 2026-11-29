import '../models/product.dart';

class ProductService {
  static const products = [
    Product('iPhone 15', 999, 'Electronics', 'phone_iphone'),
    Product('MacBook Pro', 1999, 'Electronics', 'laptop_mac'),
    Product('Cotton T-Shirt', 25, 'Clothing', 'checkroom'),
    Product('Dart Book', 39, 'Books', 'menu_book'),
    Product('Running Shoes', 120, 'Clothing', 'directions_run'),
  ];

  static List<Product> getByCategory(String category) {
    if (category == 'All') return products;
    return products.where((p) => p.category == category).toList();
  }
}
