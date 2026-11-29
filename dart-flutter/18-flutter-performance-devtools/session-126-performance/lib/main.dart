import 'package:flutter/material.dart';

void main() => runApp(const PerfApp());

class PerfApp extends StatelessWidget {
  const PerfApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Performance Demo',
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const PerfPage(),
    );
  }
}

class PerfPage extends StatefulWidget {
  const PerfPage({super.key});

  @override
  State<PerfPage> createState() => _PerfPageState();
}

class _PerfPageState extends State<PerfPage> {
  int _counter = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Performance Demo')),
      body: Column(
        children: [
          // Optimized: const widgets
          const Padding(
            padding: EdgeInsets.all(16),
            child: Column(
              children: [
                Text('Performance Tips',
                    style: TextStyle(fontSize: 18)),
                SizedBox(height: 8),
                Text('• const constructors'),
                Text('• ListView.builder'),
                Text('• RepaintBoundary'),
                Text('• compute for heavy work'),
                Text('• CachedNetworkImage'),
              ],
            ),
          ),
          const SizedBox(height: 16),
          // Counter — only this part rebuilds
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  const Text('Rebuild Test'),
                  Text('$_counter', style: const TextStyle(fontSize: 36)),
                  FilledButton(
                    onPressed: () => setState(() => _counter++),
                    child: const Text('Increment'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          const Text('Large List (1000 items)',
              style: TextStyle(fontSize: 16)),
          // Optimized: ListView.builder for large lists
          Expanded(
            child: ListView.builder(
              itemCount: 1000,
              itemBuilder: (context, i) {
                return RepaintBoundary(
                  child: ListTile(
                    leading: CircleAvatar(
                      child: Text('${i + 1}'),
                    ),
                    title: Text('Item ${i + 1}'),
                    subtitle: Text('Description for item ${i + 1}'),
                    trailing: const Icon(Icons.chevron_right),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
