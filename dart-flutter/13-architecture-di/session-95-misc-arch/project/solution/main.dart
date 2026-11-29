// جلسه ۹۵ — معماری متفرقه: Feature-first
// اجرا: flutter run
// ساختار: lib/features/*/data, domain, presentation
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const MiscArchApp());

// ==================== CORE ====================

// Core models — shared across features
class ApiResponse<T> {
  final T data;
  final bool success;
  final String? error;
  ApiResponse({required this.data, required this.success, this.error});
}

class AppConfig {
  static const String apiBaseUrl = 'https://api.example.com';
  static const int timeoutSeconds = 30;
}

// ==================== FEATURE: AUTH ====================

// Domain
class User {
  final String id;
  final String name;
  final String email;
  User({required this.id, required this.name, required this.email});
}

abstract class AuthRepository {
  Future<User?> getCurrentUser();
  Future<User> login(String email, String password);
  Future<void> logout();
}

// Data
class MockAuthRepository implements AuthRepository {
  User? _currentUser;

  @override
  Future<User?> getCurrentUser() async {
    await Future.delayed(const Duration(milliseconds: 300));
    return _currentUser;
  }

  @override
  Future<User> login(String email, String password) async {
    await Future.delayed(const Duration(milliseconds: 800));
    _currentUser = User(id: '1', name: 'John Doe', email: email);
    return _currentUser!;
  }

  @override
  Future<void> logout() async {
    _currentUser = null;
  }
}

// Presentation — ViewModel
class AuthViewModel extends ChangeNotifier {
  final AuthRepository _repository;
  User? _user;
  bool _isLoading = false;
  String? _error;

  AuthViewModel(this._repository);

  User? get user => _user;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isLoggedIn => _user != null;

  Future<void> checkAuth() async {
    _user = await _repository.getCurrentUser();
    notifyListeners();
  }

  Future<void> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _user = await _repository.login(email, password);
    } catch (e) {
      _error = e.toString();
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> logout() async {
    await _repository.logout();
    _user = null;
    notifyListeners();
  }
}

// Presentation — View
class LoginPage extends StatefulWidget {
  const LoginPage({super.key});

  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<AuthViewModel>();
    return Scaffold(
      appBar: AppBar(title: const Text('Login')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.person, size: 64),
              const SizedBox(height: 16),
              const Text('Welcome', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
              const SizedBox(height: 24),
              TextField(controller: _emailController, decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder())),
              const SizedBox(height: 12),
              TextField(controller: _passwordController, decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder()), obscureText: true),
              if (vm.error != null) ...[
                const SizedBox(height: 8),
                Text(vm.error!, style: const TextStyle(color: Colors.red)),
              ],
              const SizedBox(height: 24),
              vm.isLoading
                  ? const CircularProgressIndicator()
                  : FilledButton.icon(
                      onPressed: () => vm.login(_emailController.text, _passwordController.text),
                      icon: const Icon(Icons.login),
                      label: const Text('Login'),
                    ),
            ],
          ),
        ),
      ),
    );
  }
}

// ==================== FEATURE: PRODUCTS ====================

// Domain
class Product {
  final String id;
  final String name;
  final double price;
  final String category;
  Product({required this.id, required this.name, required this.price, required this.category});
}

abstract class ProductRepository {
  Future<List<Product>> getProducts();
}

class MockProductRepository implements ProductRepository {
  @override
  Future<List<Product>> getProducts() async {
    await Future.delayed(const Duration(milliseconds: 600));
    return [
      Product(id: '1', name: 'Headphones', price: 99.99, category: 'Electronics'),
      Product(id: '2', name: 'Shirt', price: 29.99, category: 'Clothing'),
      Product(id: '3', name: 'Shoes', price: 89.99, category: 'Clothing'),
    ];
  }
}

// Presentation — ViewModel
class ProductListViewModel extends ChangeNotifier {
  final ProductRepository _repository;
  List<Product> _products = [];
  bool _isLoading = false;

  ProductListViewModel(this._repository);

  List<Product> get products => _products;
  bool get isLoading => _isLoading;

  Future<void> loadProducts() async {
    _isLoading = true;
    notifyListeners();
    _products = await _repository.getProducts();
    _isLoading = false;
    notifyListeners();
  }
}

// Presentation — View
class ProductListPage extends StatefulWidget {
  const ProductListPage({super.key});

  @override
  State<ProductListPage> createState() => _ProductListPageState();
}

class _ProductListPageState extends State<ProductListPage> {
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
      appBar: AppBar(title: const Text('Products')),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: vm.products.length,
              itemBuilder: (context, i) {
                final product = vm.products[i];
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    leading: CircleAvatar(child: Text(product.name[0])),
                    title: Text(product.name),
                    subtitle: Text(product.category),
                    trailing: Text('\$${product.price.toStringAsFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold)),
                  ),
                );
              },
            ),
    );
  }
}

// ==================== APP ====================

class MiscArchApp extends StatelessWidget {
  const MiscArchApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthViewModel(MockAuthRepository())),
        ChangeNotifierProvider(create: (_) => ProductListViewModel(MockProductRepository())),
      ],
      child: MaterialApp(
        title: 'Feature-First Architecture',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepOrange), useMaterial3: true),
        home: const HomePage(),
      ),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final authVm = context.watch<AuthViewModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Feature-First Demo'),
        actions: [
          if (authVm.isLoggedIn)
            IconButton(icon: const Icon(Icons.logout), onPressed: authVm.logout),
        ],
      ),
      body: authVm.isLoggedIn
          ? const ProductListPage()
          : const LoginPage(),
    );
  }
}
