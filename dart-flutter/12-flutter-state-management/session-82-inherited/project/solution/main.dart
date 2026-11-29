// جلسه ۸۲ — InheritedWidget
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const InheritedApp());

// InheritedWidget for app state
class AppState extends InheritedWidget {
  final int counter;
  final bool isDark;
  final VoidCallback increment;
  final VoidCallback toggleTheme;

  const AppState({
    super.key,
    required this.counter,
    required this.isDark,
    required this.increment,
    required this.toggleTheme,
    required super.child,
  });

  static AppState of(BuildContext context) {
    final result = context.dependOnInheritedWidgetOfExactType<AppState>();
    assert(result != null, 'No AppState found in context');
    return result!;
  }

  @override
  bool updateShouldNotify(AppState oldWidget) {
    return counter != oldWidget.counter || isDark != oldWidget.isDark;
  }
}

class InheritedApp extends StatefulWidget {
  const InheritedApp({super.key});

  @override
  State<InheritedApp> createState() => _InheritedAppState();
}

class _InheritedAppState extends State<InheritedApp> {
  int _counter = 0;
  bool _isDark = false;

  void _increment() => setState(() => _counter++);
  void _toggleTheme() => setState(() => _isDark = !_isDark);

  @override
  Widget build(BuildContext context) {
    return AppState(
      counter: _counter,
      isDark: _isDark,
      increment: _increment,
      toggleTheme: _toggleTheme,
      child: MaterialApp(
        themeMode: _isDark ? ThemeMode.dark : ThemeMode.light,
        darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue, brightness: Brightness.dark)),
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue)),
        home: const HomePage(),
      ),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppState.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text('InheritedWidget Demo'),
        actions: [
          IconButton(
            icon: Icon(state.isDark ? Icons.light_mode : Icons.dark_mode),
            onPressed: state.toggleTheme,
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('Counter', style: TextStyle(fontSize: 18)),
            Text('${state.counter}', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: state.increment,
              icon: const Icon(Icons.add),
              label: const Text('Increment'),
            ),
            const SizedBox(height: 32),
            // Deeply nested widget that accesses state
            const _NestedWidget(),
          ],
        ),
      ),
    );
  }
}

// Deeply nested widget — no prop drilling needed
class _NestedWidget extends StatelessWidget {
  const _NestedWidget();

  @override
  Widget build(BuildContext context) {
    final state = AppState.of(context);
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Text('Nested widget sees counter: ${state.counter}'),
            Text('Theme: ${state.isDark ? "Dark" : "Light"}'),
            const SizedBox(height: 8),
            ElevatedButton(
              onPressed: state.increment,
              child: const Text('Increment from nested'),
            ),
          ],
        ),
      ),
    );
  }
}
