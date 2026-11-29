// جلسه ۷۲ — Navigator 2.0 (Declarative)
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const Nav2App());

class Nav2App extends StatefulWidget {
  const Nav2App({super.key});

  @override
  State<Nav2App> createState() => _Nav2AppState();
}

class _Nav2AppState extends State<Nav2App> {
  final List<Page> _pages = [
    const MaterialPage(key: ValueKey('home'), child: HomePage2()),
  ];

  void _push(Widget page) {
    setState(() {
      _pages.add(MaterialPage(key: ValueKey('page${_pages.length}'), child: page));
    });
  }

  void _pop() {
    if (_pages.length > 1) {
      setState(() => _pages.removeLast());
    }
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Navigator 2.0 Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.purple), useMaterial3: true),
      home: Navigator(
        pages: _pages,
        onDidRemovePage: (page) {
          // Handle page removal (e.g., back button)
          setState(() {
            if (_pages.length > 1) _pages.removeLast();
          });
        },
      ),
    );
  }
}

class HomePage2 extends StatelessWidget {
  const HomePage2({super.key});

  @override
  Widget build(BuildContext context) {
    final navState = context.findAncestorStateOfType<_Nav2AppState>()!;
    return Scaffold(
      appBar: AppBar(title: const Text('Navigator 2.0')),
      body: ListView(
        children: [
          ListTile(
            leading: const Icon(Icons.article),
            title: const Text('Article 1'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => navState._push(const ArticlePage(title: 'Article 1')),
          ),
          ListTile(
            leading: const Icon(Icons.article),
            title: const Text('Article 2'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => navState._push(const ArticlePage(title: 'Article 2')),
          ),
          ListTile(
            leading: const Icon(Icons.settings),
            title: const Text('Settings'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => navState._push(const SettingsPage2()),
          ),
        ],
      ),
    );
  }
}

class ArticlePage extends StatelessWidget {
  final String title;
  const ArticlePage({super.key, required this.title});

  @override
  Widget build(BuildContext context) {
    final navState = context.findAncestorStateOfType<_Nav2AppState>()!;
    return Scaffold(
      appBar: AppBar(
        title: Text(title),
        leading: IconButton(icon: const Icon(Icons.arrow_back), onPressed: navState._pop),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            const Text('This is the article content. Navigator 2.0 uses pages declaratively.'),
            const SizedBox(height: 24),
            FilledButton(
              onPressed: () => navState._push(const ArticleDetailPage()),
              child: const Text('Read More'),
            ),
          ],
        ),
      ),
    );
  }
}

class ArticleDetailPage extends StatelessWidget {
  const ArticleDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    final navState = context.findAncestorStateOfType<_Nav2AppState>()!;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Details'),
        leading: IconButton(icon: const Icon(Icons.arrow_back), onPressed: navState._pop),
      ),
      body: const Center(child: Text('Article details here')),
    );
  }
}

class SettingsPage2 extends StatelessWidget {
  const SettingsPage2({super.key});

  @override
  Widget build(BuildContext context) {
    final navState = context.findAncestorStateOfType<_Nav2AppState>()!;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings'),
        leading: IconButton(icon: const Icon(Icons.arrow_back), onPressed: navState._pop),
      ),
      body: ListView(
        children: [
          ListTile(title: const Text('Theme'), trailing: const Icon(Icons.chevron_right)),
          ListTile(title: const Text('Notifications'), trailing: const Icon(Icons.chevron_right)),
        ],
      ),
    );
  }
}
