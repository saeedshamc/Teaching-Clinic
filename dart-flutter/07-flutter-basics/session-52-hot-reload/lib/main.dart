// جلسه ۵۲ — Hot Reload و Debug Playground
// اجرا: flutter run
// تست: کد را تغییر دهید → 'r' برای Hot Reload → UI update می‌شود بدون از دست رفتن state
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Debug Playground',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.purple),
        useMaterial3: true,
      ),
      home: const PlaygroundPage(),
    );
  }
}

class PlaygroundPage extends StatefulWidget {
  const PlaygroundPage({super.key});

  @override
  State<PlaygroundPage> createState() => _PlaygroundPageState();
}

class _PlaygroundPageState extends State<PlaygroundPage> {
  int _counter = 0;
  bool _debugMode = true;

  void _increment() {
    setState(() => _counter++);
    debugPrint('Counter: $_counter'); // Hot Reload → state حفظ می‌شود
  }

  @override
  Widget build(BuildContext context) {
    // assert — فقط در debug mode اجرا می‌شود
    assert(_counter >= 0, 'Counter should never be negative');

    return Scaffold(
      appBar: AppBar(
        title: const Text('Debug Playground'),
        actions: [
          IconButton(
            icon: Icon(_debugMode ? Icons.bug_report : Icons.bug_report_outlined),
            onPressed: () => setState(() => _debugMode = !_debugMode),
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Counter: $_counter', style: const TextStyle(fontSize: 24)),
            const SizedBox(height: 16),
            Text('Debug mode: $_debugMode',
                style: TextStyle(color: _debugMode ? Colors.green : Colors.red)),
            const SizedBox(height: 24),
            FilledButton(onPressed: _increment, child: const Text('Increment')),
            const SizedBox(height: 16),
            const Text(
              'Try Hot Reload: change text above → press "r"\nState (_counter) will be preserved!',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 12, color: Colors.grey),
            ),
          ],
        ),
      ),
    );
  }
}
