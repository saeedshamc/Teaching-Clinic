import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() {
  debugPrint('App starting...');
  runApp(const DevToolsApp());
}

class DevToolsApp extends StatelessWidget {
  const DevToolsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'DevTools Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      showPerformanceOverlay: kDebugMode,
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  int _counter = 0;
  bool _rebuildChild = false;

  void _increment() {
    debugPrint('Counter incremented to ${_counter + 1}');
    setState(() => _counter++);
  }

  void _toggleRebuild() {
    setState(() => _rebuildChild = !_rebuildChild);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('DevTools Demo'),
        actions: [
          IconButton(
            icon: const Icon(Icons.bug_report),
            onPressed: () => debugPrint('Bug report clicked'),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Counter section
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  const Text('Counter',
                      style: TextStyle(fontSize: 18)),
                  const SizedBox(height: 8),
                  Text('$_counter',
                      style: const TextStyle(
                          fontSize: 48, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  FilledButton(
                    onPressed: _increment,
                    child: const Text('Increment'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Rebuild demo
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Text('Rebuild Demo',
                          style: TextStyle(fontSize: 18)),
                      const Spacer(),
                      Switch(
                        value: _rebuildChild,
                        onChanged: (_) => _toggleRebuild(),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  if (_rebuildChild)
                    const _ExpensiveChild()
                  else
                    const Text('Child disabled — enable to see rebuilds'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Performance tips
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: const [
                  Text('DevTools Tips',
                      style: TextStyle(
                          fontSize: 18, fontWeight: FontWeight.bold)),
                  SizedBox(height: 8),
                  Text('• Use Rebuild Rainbow to see which widgets rebuild'),
                  Text('• Check Performance tab for frame times'),
                  Text('• Memory tab for leak detection'),
                  Text('• Network tab for API calls'),
                  Text('• debugPrint instead of print in production'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ExpensiveChild extends StatefulWidget {
  const _ExpensiveChild();

  @override
  State<_ExpensiveChild> createState() => _ExpensiveChildState();
}

class _ExpensiveChildState extends State<_ExpensiveChild> {
  int _localCounter = 0;

  @override
  Widget build(BuildContext context) {
    debugPrint('_ExpensiveChild built (localCounter: $_localCounter)');
    return Column(
      children: [
        Text('Local counter: $_localCounter'),
        ElevatedButton(
          onPressed: () => setState(() => _localCounter++),
          child: const Text('Local Increment'),
        ),
      ],
    );
  }
}
