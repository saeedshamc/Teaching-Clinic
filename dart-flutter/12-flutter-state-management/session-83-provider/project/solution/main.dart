// جلسه ۸۳ — Provider
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

void main() => runApp(const ProviderApp());

// ChangeNotifier for counter
class Counter extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void increment() {
    _count++;
    notifyListeners();
  }

  void decrement() {
    _count--;
    notifyListeners();
  }

  void reset() {
    _count = 0;
    notifyListeners();
  }
}

// ChangeNotifier for theme
class ThemeState extends ChangeNotifier {
  bool _isDark = false;
  bool get isDark => _isDark;

  void toggle() {
    _isDark = !_isDark;
    notifyListeners();
  }
}

class ProviderApp extends StatelessWidget {
  const ProviderApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => Counter()),
        ChangeNotifierProvider(create: (_) => ThemeState()),
      ],
      child: const MyApp(),
    );
  }
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    final themeState = context.watch<ThemeState>();
    return MaterialApp(
      themeMode: themeState.isDark ? ThemeMode.dark : ThemeMode.light,
      darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue, brightness: Brightness.dark)),
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue)),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final themeState = context.watch<ThemeState>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Provider Demo'),
        actions: [
          IconButton(
            icon: Icon(themeState.isDark ? Icons.light_mode : Icons.dark_mode),
            onPressed: () => context.read<ThemeState>().toggle(),
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // Consumer for counter
            Consumer<Counter>(
              builder: (context, counter, child) {
                return Column(
                  children: [
                    const Text('Counter', style: TextStyle(fontSize: 18)),
                    Text('${counter.count}', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        IconButton.filled(
                          onPressed: () => context.read<Counter>().decrement(),
                          icon: const Icon(Icons.remove),
                        ),
                        const SizedBox(width: 16),
                        IconButton.filled(
                          onPressed: () => context.read<Counter>().increment(),
                          icon: const Icon(Icons.add),
                        ),
                        const SizedBox(width: 16),
                        IconButton.filledTonal(
                          onPressed: () => context.read<Counter>().reset(),
                          icon: const Icon(Icons.refresh),
                        ),
                      ],
                    ),
                  ],
                );
              },
            ),
            const SizedBox(height: 32),
            // Selector for selective rebuild
            Consumer<Counter>(
              builder: (context, counter, child) {
                return Text(
                  counter.count % 2 == 0 ? 'Even' : 'Odd',
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                );
              },
            ),
            const SizedBox(height: 16),
            // Read without rebuild
            ElevatedButton(
              onPressed: () {
                final count = context.read<Counter>().count;
                ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Current count: $count')));
              },
              child: const Text('Show Count (read)'),
            ),
          ],
        ),
      ),
    );
  }
}
