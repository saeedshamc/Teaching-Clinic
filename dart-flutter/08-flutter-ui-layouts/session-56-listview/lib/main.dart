// جلسه ۵۶ — ListView و GridView
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Lists & Grids',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      home: const ListsPage(),
    );
  }
}

class ListsPage extends StatelessWidget {
  const ListsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 3,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Lists & Grids'),
          bottom: const TabBar(tabs: [
            Tab(text: 'List'),
            Tab(text: 'Grid'),
            Tab(text: 'Horizontal'),
          ]),
        ),
        body: const TabBarView(children: [
          _ListTab(),
          _GridTab(),
          _HorizontalTab(),
        ]),
      ),
    );
  }
}

// ---------- ListView ----------
class _ListTab extends StatelessWidget {
  const _ListTab();

  @override
  Widget build(BuildContext context) {
    return ListView.separated(
      padding: const EdgeInsets.all(16),
      itemCount: 50,
      itemBuilder: (context, i) => ListTile(
        leading: CircleAvatar(child: Text('${i + 1}')),
        title: Text('Item ${i + 1}'),
        subtitle: Text('Description for item ${i + 1}'),
        trailing: const Icon(Icons.chevron_right),
      ),
      separatorBuilder: (context, i) => const Divider(height: 1),
    );
  }
}

// ---------- GridView ----------
class _GridTab extends StatelessWidget {
  const _GridTab();

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        childAspectRatio: 1.2,
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
      ),
      itemCount: 20,
      itemBuilder: (context, i) => Card(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.image, size: 40, color: Colors.grey[400]),
            const SizedBox(height: 8),
            Text('Card ${i + 1}', style: const TextStyle(fontSize: 14)),
          ],
        ),
      ),
    );
  }
}

// ---------- Horizontal ----------
class _HorizontalTab extends StatelessWidget {
  const _HorizontalTab();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const Padding(
          padding: EdgeInsets.all(16),
          child: Text('Horizontal ListView', style: TextStyle(fontWeight: FontWeight.bold)),
        ),
        SizedBox(
          height: 140,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            itemCount: 10,
            itemBuilder: (context, i) => Container(
              width: 120,
              decoration: BoxDecoration(
                color: Theme.of(context).colorScheme.primaryContainer,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Center(child: Text('Card $i', style: const TextStyle(fontSize: 18))),
            ),
            separatorBuilder: (context, i) => const SizedBox(width: 12),
          ),
        ),
        const Expanded(child: SizedBox()),
      ],
    );
  }
}
