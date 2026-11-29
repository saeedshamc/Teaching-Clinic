import 'package:flutter/material.dart';

void main() => runApp(const FinalCapstoneApp());

class FinalCapstoneApp extends StatelessWidget {
  const FinalCapstoneApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Dart & Flutter Mastery',
      theme: ThemeData(
        colorSchemeSeed: Colors.deepPurple,
        useMaterial3: true,
      ),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('Congratulations!'),
          centerTitle: true,
        ),
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.emoji_events, size: 100, color: Colors.amber),
                const SizedBox(height: 24),
                Text(
                  'You completed the Dart & Flutter course!',
                  style: Theme.of(context).textTheme.headlineMedium,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),
                Text(
                  '150 sessions • 10 phases • Full-stack mastery',
                  style: Theme.of(context).textTheme.bodyLarge,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 32),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  alignment: WrapAlignment.center,
                  children: const [
                    Chip(label: Text('Dart')),
                    Chip(label: Text('Flutter')),
                    Chip(label: Text('Firebase')),
                    Chip(label: Text('Testing')),
                    Chip(label: Text('i18n')),
                    Chip(label: Text('Multiplatform')),
                    Chip(label: Text('CI/CD')),
                    Chip(label: Text('Server-side')),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
