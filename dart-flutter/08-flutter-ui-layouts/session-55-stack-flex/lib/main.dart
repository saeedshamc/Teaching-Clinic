// جلسه ۵۵ — Stack و Flex
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Stack & Flex',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.pink)),
      home: const LayoutPage(),
    );
  }
}

class LayoutPage extends StatelessWidget {
  const LayoutPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Stack & Flex')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          _Section('Stack Examples'),
          StackDemo(),
          SizedBox(height: 24),
          _Section('Align & Center'),
          AlignDemo(),
          SizedBox(height: 24),
          _Section('Wrap'),
          WrapDemo(),
          SizedBox(height: 24),
          _Section('Flex Custom'),
          FlexDemo(),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  final String title;
  const _Section(this.title);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(title, style: Theme.of(context).textTheme.titleMedium),
    );
  }
}

// ---------- Stack ----------
class StackDemo extends StatelessWidget {
  const StackDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            SizedBox(
              height: 200,
              child: Stack(
                fit: StackFit.expand,
                children: [
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [Colors.blue[300]!, Colors.blue[700]!],
                      ),
                    ),
                  ),
                  const Positioned(
                    top: 16, left: 16,
                    child: Icon(Icons.favorite, color: Colors.white, size: 32),
                  ),
                  const Positioned(
                    bottom: 16, right: 16,
                    child: CircleAvatar(radius: 20, child: Icon(Icons.person)),
                  ),
                  const Positioned(
                    bottom: 20, left: 20,
                    child: Text('Overlay text', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ---------- Align ----------
class AlignDemo extends StatelessWidget {
  const AlignDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            _AlignBox(Alignment.topLeft, 'Top Left'),
            _AlignBox(Alignment.topRight, 'Top Right'),
            _AlignBox(Alignment.bottomLeft, 'Bottom Left'),
            _AlignBox(Alignment.center, 'Center'),
          ],
        ),
      ),
    );
  }
}

class _AlignBox extends StatelessWidget {
  final Alignment alignment;
  final String label;
  const _AlignBox(this.alignment, this.label);

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 60,
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: Colors.grey[200],
        border: Border.all(color: Colors.grey[400]!),
      ),
      child: Align(
        alignment: alignment,
        child: Container(
          padding: const EdgeInsets.all(8),
          color: Theme.of(context).colorScheme.primary,
          child: Text(label, style: const TextStyle(color: Colors.white, fontSize: 12)),
        ),
      ),
    );
  }
}

// ---------- Wrap ----------
class WrapDemo extends StatelessWidget {
  const WrapDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            'Dart', 'Flutter', 'Firebase', 'Riverpod', 'Go Router',
            'SQLite', 'REST API', 'GraphQL', 'WebSocket', 'Docker',
          ].map((t) => Chip(label: Text(t))).toList(),
        ),
      ),
    );
  }
}

// ---------- Flex ----------
class FlexDemo extends StatelessWidget {
  const FlexDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            const Text('Flex direction: vertical', style: TextStyle(fontSize: 12)),
            SizedBox(
              height: 150,
              child: Flex(
                direction: Axis.vertical,
                children: [
                  Expanded(flex: 2, child: _Box(Colors.red, '2/3')),
                  Expanded(flex: 1, child: _Box(Colors.blue, '1/3')),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Box extends StatelessWidget {
  final Color color;
  final String label;
  const _Box(this.color, this.label);

  @override
  Widget build(BuildContext context) {
    return Container(
      color: color.withValues(alpha: 0.7),
      child: Center(child: Text(label, style: const TextStyle(color: Colors.white))),
    );
  }
}
