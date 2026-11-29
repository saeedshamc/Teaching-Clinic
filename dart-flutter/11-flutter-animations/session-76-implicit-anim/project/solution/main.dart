// جلسه ۷۶ — Implicit Animations
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const ImplicitApp());

class ImplicitApp extends StatefulWidget {
  const ImplicitApp({super.key});

  @override
  State<ImplicitApp> createState() => _ImplicitAppState();
}

class _ImplicitAppState extends State<ImplicitApp> {
  bool _expanded = false;
  bool _loading = false;
  bool _showFirst = true;
  double _opacity = 1.0;
  Color _color = Colors.blue;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Implicit Animations',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.pink), useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('Implicit Animations')),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('AnimatedContainer', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              AnimatedContainer(
                duration: const Duration(milliseconds: 300),
                curve: Curves.easeInOut,
                width: _expanded ? 200 : 100,
                height: _expanded ? 200 : 100,
                decoration: BoxDecoration(
                  color: _color,
                  borderRadius: BorderRadius.circular(_expanded ? 20 : 8),
                ),
                child: Center(
                  child: Text(
                    _expanded ? 'Expanded' : 'Tap',
                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
                  ),
                ),
              ),
              const SizedBox(height: 8),
              FilledButton(
                onPressed: () => setState(() {
                  _expanded = !_expanded;
                  _color = _color == Colors.blue ? Colors.purple : Colors.blue;
                }),
                child: const Text('Toggle Container'),
              ),
              const SizedBox(height: 24),

              const Text('AnimatedOpacity', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              AnimatedOpacity(
                opacity: _opacity,
                duration: const Duration(milliseconds: 500),
                child: Container(
                  width: 100, height: 100,
                  color: Colors.green,
                  child: const Center(child: Text('Fade', style: TextStyle(color: Colors.white))),
                ),
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  FilledButton(onPressed: () => setState(() => _opacity = 0.3), child: const Text('Fade Out')),
                  const SizedBox(width: 8),
                  FilledButton(onPressed: () => setState(() => _opacity = 1.0), child: const Text('Fade In')),
                ],
              ),
              const SizedBox(height: 24),

              const Text('AnimatedSwitcher', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              AnimatedSwitcher(
                duration: const Duration(milliseconds: 300),
                child: _loading
                    ? const CircularProgressIndicator(key: ValueKey('loading'))
                    : const Text('Content loaded', key: ValueKey('content')),
              ),
              const SizedBox(height: 8),
              FilledButton(
                onPressed: () => setState(() {
                  _loading = !_loading;
                }),
                child: Text(_loading ? 'Stop Loading' : 'Start Loading'),
              ),
              const SizedBox(height: 24),

              const Text('AnimatedCrossFade', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              AnimatedCrossFade(
                firstChild: const Text('First widget', style: TextStyle(fontSize: 24)),
                secondChild: const Text('Second widget', style: TextStyle(fontSize: 24, color: Colors.red)),
                crossFadeState: _showFirst ? CrossFadeState.showFirst : CrossFadeState.showSecond,
                duration: const Duration(milliseconds: 500),
              ),
              const SizedBox(height: 8),
              FilledButton(
                onPressed: () => setState(() => _showFirst = !_showFirst),
                child: const Text('Cross Fade'),
              ),
              const SizedBox(height: 24),

              const Text('AnimatedDefaultTextStyle', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              AnimatedDefaultTextStyle(
                duration: const Duration(milliseconds: 300),
                style: TextStyle(
                  fontSize: _expanded ? 24 : 16,
                  fontWeight: _expanded ? FontWeight.bold : FontWeight.normal,
                  color: _expanded ? Colors.deepPurple : Colors.black,
                ),
                child: const Text('Text style animation'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
