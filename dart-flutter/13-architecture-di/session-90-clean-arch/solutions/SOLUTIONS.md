# پاسخ تمرین‌های جلسه ۹۰

## آسان
```dart
// Domain — entity
class Product {
  final String id;
  final String name;
  final double price;
  Product({required this.id, required this.name, required this.price});
}

// Repository interface
abstract class ProductRepository {
  Future<List<Product>> getProducts();
  Future<Product> getProduct(String id);
}
```

## متوسط
```dart
// Use case
class GetProducts {
  final ProductRepository repository;
  GetProducts(this.repository);
  Future<List<Product>> call() => repository.getProducts();
}

// Data layer
class MockProductDataSource {
  Future<List<Product>> getAll() async => [...];
}

class ProductRepositoryImpl implements ProductRepository {
  final MockProductDataSource dataSource;
  ProductRepositoryImpl(this.dataSource);
  @override
  Future<List<Product>> getProducts() => dataSource.getAll();
}
```

## سخت
```dart
// Multiple data sources
class ProductRepositoryImpl implements ProductRepository {
  final RemoteDataSource remote;
  final LocalDataSource local;

  Future<List<Product>> getProducts() async {
    try {
      final products = await remote.getProducts();
      await local.cacheProducts(products);
      return products;
    } catch (e) {
      return await local.getCachedProducts();
    }
  }
}
```
