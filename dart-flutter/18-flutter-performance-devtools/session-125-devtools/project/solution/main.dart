import 'dart:developer' as developer;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() {
  debugPrint('App starting...');
  runApp(const PerfDashboardApp());
}

class PerfDashboardApp extends StatelessWidget {
  const PerfDashboardApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Performance Dashboard',
        theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
        showPerformanceOverlay: kDebugMode,
        home: const PerfPage(),
      );
}

class PerfPage extends StatefulWidget {
  const PerfPage({super.key});
  @override
  State<PerfPage> createState() => _PerfPageState();
}

class _PerfPageState extends State<PerfPage> {
  int _counter = 0;

  Future<void> _heavyOperation() async {
    final timeline = developer.Timeline.startSync('heavy_operation');
    await Future.delayed(const Duration(seconds: 1));
    timeline.finish();
    debugPrint('Heavy operation completed');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Performance Dashboard')),
      body: ListView(
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  const Text('Rebuild Counter'),
                  Text('$_counter', style: const TextStyle(fontSize: 36)),
                  FilledButton(
                    onPressed: () => setState(() => _counter++),
                    child: const Text('Increment'),
                  ),
                ],
              ),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.timer),
              title: const Text('Heavy Operation'),
              subtitle: const Text('1 second delay'),
              onTap: _heavyOperation,
            ),
          ),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: const [
                  Text('Performance Checklist',
                      style: TextStyle(fontWeight: FontWeight.bold)),
                  SizedBox(height: 8),
                  Text('✓ Performance Overlay enabled'),
                  Text('✓ debugPrint in use'),
                  Text('✓ Rebuild Rainbow ready'),
                  Text('✓ dart:developer Timeline'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 200), // scroll space
          ...List.generate(50, (i) => ListTile(
                title: Text('Item $i'),
                subtitle: Text('Build timestamp: ${DateTime.now().second}'),
              )),
        ],
      ),
    );
  }
}
