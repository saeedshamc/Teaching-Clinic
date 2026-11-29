// جلسه ۷۳ — go_router
// اجرا: flutter run -d chrome (برای deep link test)
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

void main() => runApp(const GoRouterApp());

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
        final extra = state.extra as Map<String, dynamic>?;
        return DetailPage(id: id, title: extra?['title'] ?? 'Item $id');
      },
    ),
    GoRoute(
      path: '/settings',
      builder: (context, state) => const SettingsPage(),
    ),
    GoRoute(
      path: '/profile/:userId',
      name: 'profile',
      builder: (context, state) {
        final userId = state.pathParameters['userId']!;
        final tab = state.uri.queryParameters['tab'] ?? 'info';
        return ProfilePage(userId: userId, tab: tab);
      },
    ),
  ],
  errorBuilder: (context, state) => Scaffold(
    body: Center(child: Text('Page not found: ${state.uri}')),
  ),
);

class GoRouterApp extends StatelessWidget {
  const GoRouterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'go_router Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal), useMaterial3: true),
      routerConfig: _router,
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: ListView(
        children: [
          ListTile(
            leading: const Icon(Icons.article),
            title: const Text('Item 1'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.push('/detail/1', extra: {'title': 'Item 1'}),
          ),
          ListTile(
            leading: const Icon(Icons.article),
            title: const Text('Item 2'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.pushNamed('detail', pathParameters: {'id': '2'}, extra: {'title': 'Item 2'}),
          ),
          ListTile(
            leading: const Icon(Icons.settings),
            title: const Text('Settings'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.go('/settings'),
          ),
          ListTile(
            leading: const Icon(Icons.person),
            title: const Text('Profile with query param'),
            subtitle: const Text('/profile/123?tab=settings'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => context.go('/profile/123?tab=settings'),
          ),
        ],
      ),
    );
  }
}

class DetailPage extends StatelessWidget {
  final String id;
  final String title;
  const DetailPage({super.key, required this.id, required this.title});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('ID: $id', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            const Text('This is detail page content.'),
            const SizedBox(height: 24),
            FilledButton.icon(
              onPressed: () => context.go('/'),
              icon: const Icon(Icons.home),
              label: const Text('Go Home (go)'),
            ),
            const SizedBox(height: 8),
            OutlinedButton.icon(
              onPressed: () => context.pop(),
              icon: const Icon(Icons.arrow_back),
              label: const Text('Back (pop)'),
            ),
          ],
        ),
      ),
    );
  }
}

class SettingsPage extends StatelessWidget {
  const SettingsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: ListView(
        children: [
          ListTile(title: const Text('Theme'), trailing: const Icon(Icons.chevron_right)),
          ListTile(title: const Text('Notifications'), trailing: const Icon(Icons.chevron_right)),
          ListTile(
            title: const Text('Back to Home'),
            leading: const Icon(Icons.home),
            onTap: () => context.go('/'),
          ),
        ],
      ),
    );
  }
}

class ProfilePage extends StatelessWidget {
  final String userId;
  final String tab;
  const ProfilePage({super.key, required this.userId, required this.tab});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Profile $userId')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('User ID: $userId', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            Text('Tab: $tab', style: const TextStyle(fontSize: 16)),
            const SizedBox(height: 16),
            Text('URL: ${GoRouterState.of(context).uri}'),
          ],
        ),
      ),
    );
  }
}
