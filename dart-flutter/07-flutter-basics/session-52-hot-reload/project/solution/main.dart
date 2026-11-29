// Debug Dashboard — پاسخ پروژهٔ جلسه ۵۲
import 'package:flutter/material.dart';

void main() => runApp(const DebugApp());

class DebugApp extends StatelessWidget {
  const DebugApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Debug Dashboard',
      debugShowCheckedModeBanner: false,
      showPerformanceOverlay: true, // Performance overlay
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blueGrey)),
      home: const DebugDashboard(),
    );
  }
}

class DebugDashboard extends StatefulWidget {
  const DebugDashboard({super.key});

  @override
  State<DebugDashboard> createState() => _DebugDashboardState();
}

class _DebugDashboardState extends State<DebugDashboard> {
  int _counter = 0;
  final _logs = <String>[];
  bool _debugMode = true;

  void _log(String msg) {
    setState(() => _logs.add('${DateTime.now().toIso8601String().substring(11, 19)}: $msg'));
    debugPrint(msg);
  }

  void _increment() {
    setState(() => _counter++);
    _log('Counter incremented to $_counter');
  }

  void _simulateBreakpoint() {
    _log('Breakpoint demo: before');
    var result = _heavyComputation(1000000); // ← breakpoint here
    _log('Breakpoint demo: after ($result)');
  }

  int _heavyComputation(int n) {
    var sum = 0;
    for (var i = 0; i < n; i++) {
      sum += i;
    }
    return sum;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Debug Dashboard')),
      body: Column(
        children: [
          // Debug Panel
          Card(
            margin: const EdgeInsets.all(12),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  const Text('Debug Panel', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceAround,
                    children: [
                      _Stat('Counter', '$_counter'),
                      _Stat('Logs', '${_logs.length}'),
                      _Stat('Mode', _debugMode ? 'Debug' : 'Release'),
                    ],
                  ),
                ],
              ),
            ),
          ),
          // Controls
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Wrap(
              spacing: 8,
              children: [
                FilledButton(onPressed: _increment, child: const Text('Increment')),
                FilledButton.tonal(
                  onPressed: _simulateBreakpoint,
                  child: const Text('Breakpoint Demo'),
                ),
                FilledButton.tonal(
                  onPressed: () => setState(() => _debugMode = !_debugMode),
                  child: Text(_debugMode ? 'Debug ON' : 'Debug OFF'),
                ),
              ],
            ),
          ),
          const Divider(),
          // Log Viewer
          Expanded(
            child: _logs.isEmpty
                ? const Center(child: Text('No logs yet'))
                : ListView.builder(
                    padding: const EdgeInsets.all(8),
                    itemCount: _logs.length,
                    itemBuilder: (context, i) => Text(
                      _logs[i],
                      style: const TextStyle(fontFamily: 'monospace', fontSize: 12),
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}

class _Stat extends StatelessWidget {
  final String label, value;
  const _Stat(this.label, this.value);

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
      Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
    ]);
  }
}
