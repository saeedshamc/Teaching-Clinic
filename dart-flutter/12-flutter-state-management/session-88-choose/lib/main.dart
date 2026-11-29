// جلسه ۸۸ — انتخاب استراتژی State Management
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const ChooseApp());

class ChooseApp extends StatelessWidget {
  const ChooseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Choose State Management',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal), useMaterial3: true),
      home: const DecisionPage(),
    );
  }
}

class DecisionPage extends StatefulWidget {
  const DecisionPage({super.key});

  @override
  State<DecisionPage> createState() => _DecisionPageState();
}

class _DecisionPageState extends State<DecisionPage> {
  String _appSize = 'Medium';
  String _complexity = 'Medium';
  String _teamExp = 'Intermediate';
  String _recommendation = '';

  void _analyze() {
    String result = '';
    if (_appSize == 'Small') {
      result = _complexity == 'Simple' ? 'setState or Provider' : 'Provider';
    } else if (_appSize == 'Medium') {
      if (_complexity == 'Simple') {
        result = 'Provider';
      } else if (_complexity == 'Medium') {
        result = 'Riverpod or Provider';
      } else {
        result = 'Riverpod or Bloc';
      }
    } else {
      result = _complexity == 'Simple' ? 'Riverpod' : (_complexity == 'Medium' ? 'Riverpod or Bloc' : 'Bloc');
    }
    if (_teamExp == 'Beginner' && result.contains('Bloc')) {
      result = result.replaceAll('Bloc', 'Riverpod');
    }
    setState(() => _recommendation = result);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('State Management Decision')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text('App Size', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          SegmentedButton<String>(
            segments: const [
              ButtonSegment(value: 'Small', label: Text('Small')),
              ButtonSegment(value: 'Medium', label: Text('Medium')),
              ButtonSegment(value: 'Large', label: Text('Large')),
            ],
            selected: {_appSize},
            onSelectionChanged: (s) => setState(() => _appSize = s.first),
          ),
          const SizedBox(height: 24),

          const Text('State Complexity', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          SegmentedButton<String>(
            segments: const [
              ButtonSegment(value: 'Simple', label: Text('Simple')),
              ButtonSegment(value: 'Medium', label: Text('Medium')),
              ButtonSegment(value: 'Complex', label: Text('Complex')),
            ],
            selected: {_complexity},
            onSelectionChanged: (s) => setState(() => _complexity = s.first),
          ),
          const SizedBox(height: 24),

          const Text('Team Experience', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          SegmentedButton<String>(
            segments: const [
              ButtonSegment(value: 'Beginner', label: Text('Beginner')),
              ButtonSegment(value: 'Intermediate', label: Text('Intermediate')),
              ButtonSegment(value: 'Advanced', label: Text('Advanced')),
            ],
            selected: {_teamExp},
            onSelectionChanged: (s) => setState(() => _teamExp = s.first),
          ),
          const SizedBox(height: 24),

          FilledButton.icon(
            onPressed: _analyze,
            icon: const Icon(Icons.analytics),
            label: const Text('Get Recommendation'),
          ),
          const SizedBox(height: 24),

          if (_recommendation.isNotEmpty)
            Card(
              color: Colors.green[50],
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Recommendation', style: TextStyle(fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    Text(_recommendation, style: const TextStyle(fontSize: 18, color: Colors.green)),
                  ],
                ),
              ),
            ),

          const SizedBox(height: 24),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Quick Reference', style: TextStyle(fontWeight: FontWeight.bold)),
                  SizedBox(height: 8),
                  Text('• Small app + simple state → setState\n'
                       '• Medium app + simple state → Provider\n'
                       '• Medium app + complex state → Riverpod\n'
                       '• Large app + complex state → Bloc\n'
                       '• Rapid prototyping → GetX'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
