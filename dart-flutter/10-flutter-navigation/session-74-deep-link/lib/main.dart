// جلسه ۷۴ — Deep Link با go_router
// اجرا: flutter run -d chrome
// تست deep link: https://localhost:port/detail/123
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

void main() => runApp(const DeepLinkApp());

final _router = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const HomePage(),
    ),
    GoRoute(
      path: '/detail/:id',
      name: 'detail',
      builder: (context, state) {
        final id = state.pathParameters['id']!;
        return DetailPage(id: id);
      },
    ),
    GoRoute(
      path: '/product/:productId/reviews/:reviewId',
      name: 'review',
      builder: (context, state) {
        final productId = state.pathParameters['productId']!;
        final reviewId = state.pathParameters['reviewId']!;
        return ReviewPage(productId: productId, reviewId: reviewId);
      },
    ),
    GoRoute(
      path: '/user/:userId',
      name: 'user',
      builder: (context, state) {
        final userId = state.pathParameters['userId']!;
        final tab = state.uri.queryParameters['tab'];
        return UserPage(userId: userId, tab: tab);
      },
    ),
  ],
  errorBuilder: (context, state) => Scaffold(
    body: Center(child: Text('Not found: ${state.uri}')),
  ),
);

class DeepLinkApp extends StatelessWidget {
  const DeepLinkApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Deep Link Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue), useMaterial3: true),
      routerConfig: _router,
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final uri = GoRouterState.of(context).uri;
    return Scaffold(
      appBar: AppBar(title: const Text('Deep Link Demo')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Current URL', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Text(uri.toString(), style: const TextStyle(fontFamily: 'monospace')),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          const Text('Test deep links:', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          _LinkTile(
            label: 'Detail 123',
            url: '/detail/123',
            onTap: () => context.go('/detail/123'),
          ),
          _LinkTile(
            label: 'Review',
            url: '/product/456/reviews/789',
            onTap: () => context.go('/product/456/reviews/789'),
          ),
          _LinkTile(
            label: 'User with query',
            url: '/user/42?tab=settings',
            onTap: () => context.go('/user/42?tab=settings'),
          ),
        ],
      ),
    );
  }
}

class _LinkTile extends StatelessWidget {
  final String label;
  final String url;
  final VoidCallback onTap;
  const _LinkTile({required this.label, required this.url, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: const Icon(Icons.link),
        title: Text(label),
        subtitle: Text(url, style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
        trailing: const Icon(Icons.open_in_new),
        onTap: onTap,
      ),
    );
  }
}

class DetailPage extends StatelessWidget {
  final String id;
  const DetailPage({super.key, required this.id});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Detail $id')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Item ID: $id', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            Text('URL: ${GoRouterState.of(context).uri}'),
          ],
        ),
      ),
    );
  }
}

class ReviewPage extends StatelessWidget {
  final String productId;
  final String reviewId;
  const ReviewPage({super.key, required this.productId, required this.reviewId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Review')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Product: $productId', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            Text('Review: $reviewId', style: const TextStyle(fontSize: 18)),
            const SizedBox(height: 16),
            Text('URL: ${GoRouterState.of(context).uri}'),
          ],
        ),
      ),
    );
  }
}

class UserPage extends StatelessWidget {
  final String userId;
  final String? tab;
  const UserPage({super.key, required this.userId, this.tab});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('User $userId')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('User ID: $userId', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            Text('Tab: ${tab ?? 'default'}'),
            const SizedBox(height: 16),
            Text('URL: ${GoRouterState.of(context).uri}'),
          ],
        ),
      ),
    );
  }
}
