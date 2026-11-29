import 'package:flutter/material.dart';

void main() => runApp(const LintApp());

class LintApp extends StatelessWidget {
  const LintApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Lint Demo',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const LintPage(),
    );
  }
}

class LintPage extends StatefulWidget {
  const LintPage({super.key});

  @override
  State<LintPage> createState() => _LintPageState();
}

class _LintPageState extends State<LintPage> {
  final _controller = TextEditingController();
  String _result = '';

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _process() {
    final text = _controller.text.trim();
    if (text.isEmpty) {
      setState(() => _result = 'Please enter text');
      return;
    }
    setState(() => _result = 'Processed: ${text.toUpperCase()}');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Lint Demo')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            TextField(
              controller: _controller,
              decoration: const InputDecoration(
                labelText: 'Enter text',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: _process,
              child: const Text('Process'),
            ),
            const SizedBox(height: 16),
            if (_result.isNotEmpty)
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(_result),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
