// جلسه ۵۴ — Row و Column Playground
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Layout Playground',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      home: const LayoutPage(),
    );
  }
}

class LayoutPage extends StatelessWidget {
  const LayoutPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Layout Playground')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          SectionTitle('Row Examples'),
          RowDemo(),
          SizedBox(height: 24),
          SectionTitle('Column Examples'),
          ColumnDemo(),
          SizedBox(height: 24),
          SectionTitle('Expanded/Flexible'),
          FlexDemo(),
          SizedBox(height: 24),
          SectionTitle('Alignment'),
          AlignmentDemo(),
        ],
      ),
    );
  }
}

class SectionTitle extends StatelessWidget {
  final String title;
  const SectionTitle(this.title, {super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(title, style: Theme.of(context).textTheme.titleMedium),
    );
  }
}

// ---------- Row ----------
class RowDemo extends StatelessWidget {
  const RowDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            const Row(
              children: [
                Icon(Icons.person),
                SizedBox(width: 8),
                Text('Ali Rezaei'),
                Spacer(),
                Icon(Icons.star, color: Colors.amber),
              ],
            ),
            const SizedBox(height: 12),
            const Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text('Left'),
                Text('Center'),
                Text('Right'),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: List.generate(5, (i) => CircleAvatar(child: Text('$i'))),
            ),
          ],
        ),
      ),
    );
  }
}

// ---------- Column ----------
class ColumnDemo extends StatelessWidget {
  const ColumnDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Title', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 4),
            const Text('Subtitle goes here', style: TextStyle(color: Colors.grey)),
            const SizedBox(height: 8),
            ElevatedButton(onPressed: () {}, child: const Text('Action')),
          ],
        ),
      ),
    );
  }
}

// ---------- Expanded/Flexible ----------
class FlexDemo extends StatelessWidget {
  const FlexDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            SizedBox(
              height: 60,
              child: Row(
                children: [
                  Expanded(flex: 2, child: _ColorBox(Colors.red, '2/3')),
                  Expanded(flex: 1, child: _ColorBox(Colors.blue, '1/3')),
                ],
              ),
            ),
            const SizedBox(height: 8),
            SizedBox(
              height: 60,
              child: Row(
                children: [
                  _ColorBox(Colors.green, 'Fixed'),
                  const Spacer(),
                  Flexible(child: _ColorBox(Colors.orange, 'Flexible')),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ColorBox extends StatelessWidget {
  final Color color;
  final String label;
  const _ColorBox(this.color, this.label);

  @override
  Widget build(BuildContext context) {
    return Container(
      color: color.withValues(alpha: 0.7),
      child: Center(child: Text(label, style: const TextStyle(color: Colors.white))),
    );
  }
}

// ---------- Alignment ----------
class AlignmentDemo extends StatelessWidget {
  const AlignmentDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            _AlignmentRow('spaceBetween', MainAxisAlignment.spaceBetween),
            _AlignmentRow('spaceAround', MainAxisAlignment.spaceAround),
            _AlignmentRow('spaceEvenly', MainAxisAlignment.spaceEvenly),
            _AlignmentRow('center', MainAxisAlignment.center),
          ],
        ),
      ),
    );
  }
}

class _AlignmentRow extends StatelessWidget {
  final String label;
  final MainAxisAlignment alignment;
  const _AlignmentRow(this.label, this.alignment);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          SizedBox(width: 100, child: Text(label, style: const TextStyle(fontSize: 12))),
          Expanded(
            child: Container(
              height: 30,
              color: Colors.grey[200],
              child: Row(
                mainAxisAlignment: alignment,
                children: const [
                  Icon(Icons.circle, size: 12),
                  Icon(Icons.circle, size: 12),
                  Icon(Icons.circle, size: 12),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
