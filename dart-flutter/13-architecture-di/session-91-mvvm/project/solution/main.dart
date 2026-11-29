// جلسه ۹۱ — MVVM Pattern
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const MvvmApp());

// ==================== MODEL ====================

class Product {
  final String id;
  final String name;
  final String description;
  final double price;
  final String category;
  Product({required this.id, required this.name, required this.description, required this.price, required this.category});
}

// Repository — data access
abstract class ProductRepository {
  Future<List<Product>> getProducts();
  Future<Product> getProduct(String id);
  Future<void> addToCart(String productId);
  Future<List<String>> getCartItems();
}

class MockProductRepository implements ProductRepository {
  final List<Product> _products = [
    Product(id: '1', name: 'Headphones', description: 'Noise cancelling', price: 99.99, category: 'Electronics'),
    Product(id: '2', name: 'Speaker', description: 'Portable Bluetooth', price: 79.99, category: 'Electronics'),
    Product(id: '3', name: 'Shirt', description: 'Cotton', price: 29.99, category: 'Clothing'),
    Product(id: '4', name: 'Shoes', description: 'Running', price: 89.99, category: 'Clothing'),
  ];
  final List<String> _cart = [];

  @override
  Future<List<Product>> getProducts() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return List.from(_products);
  }

  @override
  Future<Product> getProduct(String id) async {
    await Future.delayed(const Duration(milliseconds: 300));
    return _products.firstWhere((p) => p.id == id);
  }

  @override
  Future<void> addToCart(String productId) async {
    await Future.delayed(const Duration(milliseconds: 200));
    _cart.add(productId);
  }

  @override
  Future<List<String>> getCartItems() async => List.from(_cart);
}

// ==================== VIEWMODEL ====================

class ProductListViewModel extends ChangeNotifier {
  final ProductRepository _repository;
  List<Product> _products = [];
  bool _isLoading = false;
  String _searchQuery = '';
  String _selectedCategory = 'All';
  String? _error;

  ProductListViewModel(this._repository);

  List<Product> get products => _products;
  bool get isLoading => _isLoading;
  String? get error => _error;
  String get searchQuery => _searchQuery;
  String get selectedCategory => _selectedCategory;

  List<Product> get filteredProducts {
    return _products.where((p) {
      final matchesSearch = _searchQuery.isEmpty ||
          p.name.toLowerCase().contains(_searchQuery.toLowerCase());
      final matchesCategory = _selectedCategory == 'All' || p.category == _selectedCategory;
      return matchesSearch && matchesCategory;
    }).toList();
  }

  Future<void> loadProducts() async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _products = await _repository.getProducts();
    } catch (e) {
      _error = e.toString();
    }
    _isLoading = false;
    notifyListeners();
  }

  void search(String query) {
    _searchQuery = query;
    notifyListeners();
  }

  void filterByCategory(String category) {
    _selectedCategory = category;
    notifyListeners();
  }

  Future<void> addToCart(String productId) async {
    await _repository.addToCart(productId);
  }
}

class ProductDetailViewModel extends ChangeNotifier {
  final ProductRepository _repository;
  Product? _product;
  bool _isLoading = false;
  bool _addedToCart = false;

  ProductDetailViewModel(this._repository);

  Product? get product => _product;
  bool get isLoading => _isLoading;
  bool get addedToCart => _addedToCart;

  Future<void> loadProduct(String id) async {
    _isLoading = true;
    notifyListeners();
    try {
      _product = await _repository.getProduct(id);
    } catch (e) {
      // handle error
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> addToCart() async {
    if (_product != null) {
      await _repository.addToCart(_product!.id);
      _addedToCart = true;
      notifyListeners();
    }
  }
}

// ==================== VIEW ====================

class MvvmApp extends StatelessWidget {
  const MvvmApp({super.key});

  @override
  Widget build(BuildContext context) {
    final repository = MockProductRepository();
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => ProductListViewModel(repository)),
      ],
      child: MaterialApp(
        title: 'MVVM Demo',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal), useMaterial3: true),
        home: const ProductListView(),
      ),
    );
  }
}

class ProductListView extends StatefulWidget {
  const ProductListView({super.key});

  @override
  State<ProductListView> createState() => _ProductListViewState();
}

class _ProductListViewState extends State<ProductListView> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<ProductListViewModel>().loadProducts();
    });
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<ProductListViewModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Products'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(100),
          child: Column(
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: TextField(
                  decoration: const InputDecoration(
                    hintText: 'Search products...',
                    prefixIcon: Icon(Icons.search),
                    border: OutlineInputBorder(),
                  ),
                  onChanged: vm.search,
                ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                height: 40,
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  children: ['All', 'Electronics', 'Clothing'].map((c) => Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(
                      label: Text(c),
                      selected: vm.selectedCategory == c,
                      onSelected: (_) => vm.filterByCategory(c),
                    ),
                  )).toList(),
                ),
              ),
            ],
          ),
        ),
      ),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : vm.error != null
              ? Center(child: Text('Error: ${vm.error}'))
              : vm.filteredProducts.isEmpty
                  ? const Center(child: Text('No products found'))
                  : GridView.builder(
                      padding: const EdgeInsets.all(16),
                      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 2,
                        childAspectRatio: 0.8,
                        crossAxisSpacing: 12,
                        mainAxisSpacing: 12,
                      ),
                      itemCount: vm.filteredProducts.length,
                      itemBuilder: (context, i) {
                        final product = vm.filteredProducts[i];
                        return Card(
                          child: InkWell(
                            onTap: () => _openDetail(context, product.id),
                            child: Column(
                              children: [
                                Expanded(child: Center(child: Text(product.name[0], style: const TextStyle(fontSize: 40)))),
                                Padding(
                                  padding: const EdgeInsets.all(8),
                                  child: Column(
                                    children: [
                                      Text(product.name, style: const TextStyle(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
                                      Text('\$${product.price.toStringAsFixed(2)}', style: TextStyle(color: Colors.grey[600])),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
    );
  }

  void _openDetail(BuildContext context, String productId) {
    final repository = MockProductRepository();
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => ChangeNotifierProvider(
          create: (_) => ProductDetailViewModel(repository),
          child: ProductDetailView(productId: productId),
        ),
      ),
    );
  }
}

class ProductDetailView extends StatefulWidget {
  final String productId;
  const ProductDetailView({super.key, required this.productId});

  @override
  State<ProductDetailView> createState() => _ProductDetailViewState();
}

class _ProductDetailViewState extends State<ProductDetailView> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<ProductDetailViewModel>().loadProduct(widget.productId);
    });
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<ProductDetailViewModel>();
    return Scaffold(
      appBar: AppBar(title: Text(vm.product?.name ?? 'Product')),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : vm.product == null
              ? const Center(child: Text('Product not found'))
              : SingleChildScrollView(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Center(child: Text(vm.product!.name[0], style: const TextStyle(fontSize: 80))),
                      const SizedBox(height: 16),
                      Text(vm.product!.name, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                      Text(vm.product!.category, style: TextStyle(color: Colors.grey[600])),
                      const SizedBox(height: 8),
                      Text('\$${vm.product!.price.toStringAsFixed(2)}', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                      const SizedBox(height: 16),
                      Text(vm.product!.description),
                      const SizedBox(height: 24),
                      vm.addedToCart
                          ? FilledButton.icon(icon: const Icon(Icons.check), label: const Text('Added!'), onPressed: null)
                          : FilledButton.icon(
                              onPressed: () => vm.addToCart(),
                              icon: const Icon(Icons.add_shopping_cart),
                              label: const Text('Add to Cart'),
                            ),
                    ],
                  ),
                ),
    );
  }
}
