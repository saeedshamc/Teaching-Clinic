// جلسه ۷۵ — E-commerce Navigation Capstone
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

void main() => runApp(const ShopApp());

class Product {
  final String id;
  final String name;
  final String description;
  final double price;
  final String category;
  final String image;
  Product({required this.id, required this.name, required this.description, required this.price, required this.category, required this.image});
}

final _products = [
  Product(id: '1', name: 'Wireless Headphones', description: 'Noise cancelling', price: 99.99, category: 'Electronics', image: '🎧'),
  Product(id: '2', name: 'Running Shoes', description: 'Lightweight', price: 129.99, category: 'Sports', image: '👟'),
  Product(id: '3', name: 'Coffee Maker', description: 'Programmable', price: 79.99, category: 'Home', image: '☕'),
  Product(id: '4', name: 'Backpack', description: 'Waterproof', price: 59.99, category: 'Accessories', image: '🎒'),
];

class ShopApp extends StatefulWidget {
  const ShopApp({super.key});

  @override
  State<ShopApp> createState() => _ShopAppState();
}

class _ShopAppState extends State<ShopApp> {
  final List<Product> _cart = [];
  bool _loggedIn = false;

  late final GoRouter _router = GoRouter(
    initialLocation: '/',
    redirect: (context, state) {
      final goingToCheckout = state.uri.path == '/checkout';
      if (goingToCheckout && !_loggedIn) return '/login';
      if (_loggedIn && state.uri.path == '/login') return '/profile';
      return null;
    },
    routes: [
      ShellRoute(
        builder: (context, state, child) => ScaffoldWithNavBar(cartCount: _cart.length, child: child),
        routes: [
          GoRoute(path: '/', builder: (context, state) => const HomePage()),
          GoRoute(
            path: '/shop',
            builder: (context, state) => const ShopPage(),
            routes: [
              GoRoute(
                path: ':id',
                builder: (context, state) {
                  final id = state.pathParameters['id']!;
                  return ProductDetailPage(productId: id);
                },
              ),
            ],
          ),
          GoRoute(path: '/cart', builder: (context, state) => const CartPage()),
          GoRoute(path: '/profile', builder: (context, state) => const ProfilePage()),
        ],
      ),
      GoRoute(path: '/checkout', builder: (context, state) => const CheckoutPage()),
      GoRoute(path: '/login', builder: (context, state) => const LoginPage()),
    ],
    errorBuilder: (context, state) => Scaffold(body: Center(child: Text('Not found: ${state.uri}'))),
  );

  void _addToCart(Product product) {
    setState(() => _cart.add(product));
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('${product.name} added to cart')));
  }

  void _removeFromCart(int index) {
    setState(() => _cart.removeAt(index));
  }

  void _login() {
    setState(() => _loggedIn = true);
    context.go('/profile');
  }

  void _logout() {
    setState(() => _loggedIn = false);
    context.go('/');
  }

  double get _cartTotal => _cart.fold(0.0, (sum, p) => sum + p.price);

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Shop',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepOrange), useMaterial3: true),
      routerConfig: _router,
    );
  }
}

class ScaffoldWithNavBar extends StatelessWidget {
  final Widget child;
  final int cartCount;
  const ScaffoldWithNavBar({super.key, required this.child, required this.cartCount});

  int _selectedIndex(BuildContext context) {
    final location = GoRouterState.of(context).uri.path;
    if (location.startsWith('/shop')) return 1;
    if (location.startsWith('/cart')) return 2;
    if (location.startsWith('/profile')) return 3;
    return 0;
  }

  void _onTap(BuildContext context, int index) {
    switch (index) {
      case 0: context.go('/'); break;
      case 1: context.go('/shop'); break;
      case 2: context.go('/cart'); break;
      case 3: context.go('/profile'); break;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: child,
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex(context),
        onDestinationSelected: (i) => _onTap(context, i),
        destinations: [
          const NavigationDestination(icon: Icon(Icons.home), label: 'Home'),
          const NavigationDestination(icon: Icon(Icons.store), label: 'Shop'),
          NavigationDestination(icon: Badge(label: Text('$cartCount'), child: const Icon(Icons.shopping_cart)), label: 'Cart'),
          const NavigationDestination(icon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Welcome to Shop')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Featured Products', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  ..._products.take(3).map((p) => ListTile(
                    leading: Text(p.image, style: const TextStyle(fontSize: 32)),
                    title: Text(p.name),
                    subtitle: Text('\$${p.price.toStringAsFixed(2)}'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => context.push('/shop/${p.id}'),
                  )),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: () => context.go('/shop'),
            icon: const Icon(Icons.store),
            label: const Text('Browse All Products'),
          ),
        ],
      ),
    );
  }
}

class ShopPage extends StatelessWidget {
  const ShopPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Shop')),
      body: GridView.builder(
        padding: const EdgeInsets.all(16),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          childAspectRatio: 0.8,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
        ),
        itemCount: _products.length,
        itemBuilder: (context, i) {
          final p = _products[i];
          return Card(
            child: InkWell(
              onTap: () => context.push('/shop/${p.id}'),
              child: Column(
                children: [
                  Expanded(child: Center(child: Text(p.image, style: const TextStyle(fontSize: 48)))),
                  Padding(
                    padding: const EdgeInsets.all(8),
                    child: Column(
                      children: [
                        Text(p.name, style: const TextStyle(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
                        Text('\$${p.price.toStringAsFixed(2)}', style: TextStyle(color: Colors.grey[600])),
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
}

class ProductDetailPage extends StatelessWidget {
  final String productId;
  const ProductDetailPage({super.key, required this.productId});

  @override
  Widget build(BuildContext context) {
    final product = _products.firstWhere((p) => p.id == productId);
    return Scaffold(
      appBar: AppBar(title: Text(product.name)),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(child: Text(product.image, style: const TextStyle(fontSize: 80))),
            const SizedBox(height: 16),
            Text(product.name, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            Text(product.category, style: TextStyle(color: Colors.grey[600])),
            const SizedBox(height: 8),
            Text('\$${product.price.toStringAsFixed(2)}', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Colors.deepOrange)),
            const SizedBox(height: 16),
            Text(product.description),
            const SizedBox(height: 24),
            FilledButton.icon(
              onPressed: () {
                final appState = context.findAncestorStateOfType<_ShopAppState>();
                appState?._addToCart(product);
              },
              icon: const Icon(Icons.add_shopping_cart),
              label: const Text('Add to Cart'),
            ),
          ],
        ),
      ),
    );
  }
}

class CartPage extends StatelessWidget {
  const CartPage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.findAncestorStateOfType<_ShopAppState>()!;
    return Scaffold(
      appBar: AppBar(title: const Text('Cart')),
      body: appState._cart.isEmpty
          ? const Center(child: Text('Cart is empty'))
          : Column(
              children: [
                Expanded(
                  child: ListView.builder(
                    itemCount: appState._cart.length,
                    itemBuilder: (context, i) {
                      final p = appState._cart[i];
                      return ListTile(
                        leading: Text(p.image, style: const TextStyle(fontSize: 32)),
                        title: Text(p.name),
                        subtitle: Text('\$${p.price.toStringAsFixed(2)}'),
                        trailing: IconButton(
                          icon: const Icon(Icons.remove_circle_outline),
                          onPressed: () => appState._removeFromCart(i),
                        ),
                      );
                    },
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text('Total:', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                          Text('\$${appState._cartTotal.toStringAsFixed(2)}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                        ],
                      ),
                      const SizedBox(height: 12),
                      FilledButton.icon(
                        onPressed: () => context.push('/checkout'),
                        icon: const Icon(Icons.payment),
                        label: const Text('Checkout'),
                      ),
                    ],
                  ),
                ),
              ],
            ),
    );
  }
}

class CheckoutPage extends StatelessWidget {
  const CheckoutPage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.findAncestorStateOfType<_ShopAppState>()!;
    return Scaffold(
      appBar: AppBar(title: const Text('Checkout')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            const Icon(Icons.check_circle, size: 64, color: Colors.green),
            const SizedBox(height: 16),
            Text('Order Summary', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 16),
            ...appState._cart.map((p) => ListTile(
              leading: Text(p.image, style: const TextStyle(fontSize: 24)),
              title: Text(p.name),
              trailing: Text('\$${p.price.toStringAsFixed(2)}'),
            )),
            const Divider(),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Total:', style: TextStyle(fontWeight: FontWeight.bold)),
                Text('\$${appState._cartTotal.toStringAsFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold)),
              ],
            ),
            const SizedBox(height: 24),
            FilledButton(
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Order placed!')));
                appState._cart.clear();
                context.go('/');
              },
              child: const Text('Place Order'),
            ),
          ],
        ),
      ),
    );
  }
}

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.findAncestorStateOfType<_ShopAppState>()!;
    return Scaffold(
      appBar: AppBar(title: const Text('Profile')),
      body: ListView(
        children: [
          const ListTile(leading: Icon(Icons.person), title: Text('John Doe'), subtitle: Text('john@example.com')),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.logout),
            title: const Text('Logout'),
            onTap: appState._logout,
          ),
        ],
      ),
    );
  }
}

class LoginPage extends StatelessWidget {
  const LoginPage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.findAncestorStateOfType<_ShopAppState>()!;
    return Scaffold(
      appBar: AppBar(title: const Text('Login')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            const Icon(Icons.lock, size: 64),
            const SizedBox(height: 16),
            const Text('Login required for checkout', style: TextStyle(fontSize: 18)),
            const SizedBox(height: 24),
            FilledButton.icon(
              onPressed: appState._login,
              icon: const Icon(Icons.login),
              label: const Text('Login'),
            ),
            TextButton(onPressed: () => context.go('/'), child: const Text('Continue as guest')),
          ],
        ),
      ),
    );
  }
}
