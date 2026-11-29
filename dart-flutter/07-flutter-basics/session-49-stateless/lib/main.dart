// جلسه ۴۹ — StatelessWidget
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Stateless Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('StatelessWidget')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          GreetingCard(name: 'Ali', subtitle: 'Flutter Developer'),
          SizedBox(height: 12),
          InfoTile(icon: Icons.code, title: 'Dart', subtitle: 'Language'),
          InfoTile(icon: Icons.widgets, title: 'Widgets', subtitle: 'UI building blocks'),
          InfoTile(icon: Icons.phone_android, title: 'Mobile', subtitle: 'Target platform'),
        ],
      ),
    );
  }
}

// ---------- reusable stateless widget ----------
class GreetingCard extends StatelessWidget {
  final String name;
  final String subtitle;

  const GreetingCard({
    super.key,
    required this.name,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context); // BuildContext → دسترسی به theme
    return Card(
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: theme.colorScheme.primary,
          child: Text(name[0], style: const TextStyle(color: Colors.white)),
        ),
        title: Text(name, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(subtitle),
      ),
    );
  }
}

class InfoTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;

  const InfoTile({
    super.key,
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
        title: Text(title),
        subtitle: Text(subtitle),
        trailing: const Icon(Icons.chevron_right),
      ),
    );
  }
}
