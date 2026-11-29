// جلسه ۸۱ — setState و Lifted State
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const SetStateApp());

class SetStateApp extends StatelessWidget {
  const SetStateApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'setState Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green), useMaterial3: true),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _counter = 0;
  bool _isDark = false;
  final List<String> _items = [];
  final _controller = TextEditingController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _increment() => setState(() => _counter++);
  void _decrement() => setState(() => _counter--);
  void _reset() => setState(() => _counter = 0);
  void _toggleTheme() => setState(() => _isDark = !_isDark);

  void _removeItem(int index) => setState(() => _items.removeAt(index));

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      themeMode: _isDark ? ThemeMode.dark : ThemeMode.light,
      darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green, brightness: Brightness.dark)),
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green)),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('setState Demo'),
          actions: [
            IconButton(
              icon: Icon(_isDark ? Icons.light_mode : Icons.dark_mode),
              onPressed: _toggleTheme,
            ),
          ],
        ),
        body: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            // Counter — local setState
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    const Text('Counter', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    Text('$_counter', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        IconButton.filled(onPressed: _decrement, icon: const Icon(Icons.remove)),
                        const SizedBox(width: 16),
                        IconButton.filled(onPressed: _increment, icon: const Icon(Icons.add)),
                        const SizedBox(width: 16),
                        IconButton.filledTonal(onPressed: _reset, icon: const Icon(Icons.refresh)),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),

            // Lifted state — parent owns list, child adds
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Items (Lifted State)', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    // Child widget — receives callback
                    _ItemInput(
                      onAdd: (text) => setState(() {
                        _items.add(text);
                        _controller.clear();
                      }),
                      controller: _controller,
                    ),
                    const SizedBox(height: 16),
                    if (_items.isEmpty)
                      const Text('No items yet', style: TextStyle(color: Colors.grey))
                    else
                      ..._items.asMap().entries.map((entry) => ListTile(
                            dense: true,
                            title: Text(entry.value),
                            trailing: IconButton(
                              icon: const Icon(Icons.delete, size: 20),
                              onPressed: () => _removeItem(entry.key),
                            ),
                          )),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),

            // Performance note
            Card(
              color: Colors.blue[50],
              child: const Padding(
                padding: EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Performance', style: TextStyle(fontWeight: FontWeight.bold)),
                    SizedBox(height: 8),
                    Text('• setState rebuilds the whole widget subtree\n'
                         '• For large trees, use const widgets or extract to separate widgets\n'
                         '• Consider Provider/Riverpod/Bloc for complex state'),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// Child widget — stateless, receives callback
class _ItemInput extends StatelessWidget {
  final void Function(String) onAdd;
  final TextEditingController controller;
  const _ItemInput({required this.onAdd, required this.controller});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: TextField(
            controller: controller,
            decoration: const InputDecoration(
              hintText: 'Enter item',
              border: OutlineInputBorder(),
              contentPadding: EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            ),
            onSubmitted: onAdd,
          ),
        ),
        const SizedBox(width: 8),
        IconButton.filled(onPressed: () => onAdd(controller.text), icon: const Icon(Icons.add)),
      ],
    );
  }
}
