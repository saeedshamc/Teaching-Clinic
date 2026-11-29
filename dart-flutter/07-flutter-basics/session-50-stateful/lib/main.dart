// جلسه ۵۰ — StatefulWidget و Lifecycle
// اجرا: flutter run
import 'dart:async';
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Stateful Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.green),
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
      appBar: AppBar(title: const Text('StatefulWidget')),
      body: const Column(
        children: [
          Expanded(child: CounterWidget()),
          Expanded(child: TimerWidget()),
        ],
      ),
    );
  }
}

// ---------- Counter ----------
class CounterWidget extends StatefulWidget {
  const CounterWidget({super.key});

  @override
  State<CounterWidget> createState() => _CounterWidgetState();
}

class _CounterWidgetState extends State<CounterWidget> {
  int _count = 0;

  void _increment() => setState(() => _count++);
  void _decrement() => setState(() => _count--);
  void _reset() => setState(() => _count = 0);

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('Counter', style: TextStyle(fontSize: 20)),
          Text('$_count', style: const TextStyle(fontSize: 60, fontWeight: FontWeight.bold)),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              IconButton(onPressed: _decrement, icon: const Icon(Icons.remove)),
              IconButton(onPressed: _reset, icon: const Icon(Icons.refresh)),
              IconButton(onPressed: _increment, icon: const Icon(Icons.add)),
            ],
          ),
        ],
      ),
    );
  }
}

// ---------- Timer با lifecycle ----------
class TimerWidget extends StatefulWidget {
  const TimerWidget({super.key});

  @override
  State<TimerWidget> createState() => _TimerWidgetState();
}

class _TimerWidgetState extends State<TimerWidget> {
  late final Timer _timer;
  int _seconds = 0;
  bool _running = false;

  @override
  void initState() {
    super.initState(); // همیشه اول
    debugPrint('TimerWidget: initState');
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (_running) setState(() => _seconds++);
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    debugPrint('TimerWidget: didChangeDependencies');
  }

  @override
  void dispose() {
    debugPrint('TimerWidget: dispose');
    _timer.cancel(); // cleanup الزامی
    super.dispose(); // همیشه آخر
  }

  void _toggle() => setState(() => _running = !_running);
  void _reset() => setState(() { _seconds = 0; _running = false; });

  String get _display {
    final m = (_seconds ~/ 60).toString().padLeft(2, '0');
    final s = (_seconds % 60).toString().padLeft(2, '0');
    return '$m:$s';
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('Timer', style: TextStyle(fontSize: 20)),
          Text(_display, style: const TextStyle(fontSize: 48, fontFamily: 'monospace')),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              IconButton(
                onPressed: _toggle,
                icon: Icon(_running ? Icons.pause : Icons.play_arrow),
                iconSize: 40,
              ),
              IconButton(onPressed: _reset, icon: const Icon(Icons.refresh), iconSize: 32),
            ],
          ),
        ],
      ),
    );
  }
}
