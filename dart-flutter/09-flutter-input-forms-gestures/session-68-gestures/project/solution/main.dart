// جلسه ۶۸ — Gesture و Drag
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const GestureApp());

class GestureApp extends StatefulWidget {
  const GestureApp({super.key});

  @override
  State<GestureApp> createState() => _GestureAppState();
}

class _GestureAppState extends State<GestureApp> {
  int _tapCount = 0;
  int _doubleTapCount = 0;
  int _longPressCount = 0;
  Offset _dragPosition = const Offset(100, 100);
  double _scale = 1.0;
  final List<String> _items = ['Item 1', 'Item 2', 'Item 3'];
  final List<String> _dropped = [];
  String _lastGesture = 'None';

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Gesture Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.orange), useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('Gesture Demo')),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Tap Gestures', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              Wrap(
                spacing: 16,
                children: [
                  GestureDetector(
                    onTap: () => setState(() { _tapCount++; _lastGesture = 'Tap'; }),
                    child: Container(
                      width: 100, height: 60,
                      color: Colors.blue[200],
                      child: Center(child: Text('Tap: $_tapCount')),
                    ),
                  ),
                  GestureDetector(
                    onDoubleTap: () => setState(() { _doubleTapCount++; _lastGesture = 'Double Tap'; }),
                    child: Container(
                      width: 100, height: 60,
                      color: Colors.green[200],
                      child: Center(child: Text('Double: $_doubleTapCount')),
                    ),
                  ),
                  GestureDetector(
                    onLongPress: () => setState(() { _longPressCount++; _lastGesture = 'Long Press'; }),
                    child: Container(
                      width: 100, height: 60,
                      color: Colors.red[200],
                      child: Center(child: Text('Long: $_longPressCount')),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              const Text('Pan (Drag)', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              Container(
                height: 200,
                decoration: BoxDecoration(border: Border.all(color: Colors.grey), borderRadius: BorderRadius.circular(8)),
                child: Stack(
                  children: [
                    Positioned(
                      left: _dragPosition.dx.clamp(0, 200),
                      top: _dragPosition.dy.clamp(0, 140),
                      child: GestureDetector(
                        onPanUpdate: (details) => setState(() {
                          _dragPosition += details.delta;
                          _lastGesture = 'Pan';
                        }),
                        child: Container(
                          width: 60, height: 60,
                          color: Colors.purple,
                          child: const Center(child: Text('Drag', style: TextStyle(color: Colors.white))),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              const Text('Scale', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              GestureDetector(
                onScaleUpdate: (details) => setState(() {
                  _scale = (_scale * details.scale).clamp(0.5, 2.0);
                  _lastGesture = 'Scale';
                }),
                child: Container(
                  width: 100 * _scale,
                  height: 100 * _scale,
                  color: Colors.teal,
                  child: Center(child: Text('Scale: ${_scale.toStringAsFixed(1)}', style: const TextStyle(color: Colors.white))),
                ),
              ),
              const SizedBox(height: 24),

              const Text('Drag & Drop', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              Row(
                children: [
                  Column(
                    children: _items.map((item) => Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: Draggable<String>(
                        data: item,
                        feedback: Material(child: Chip(label: Text(item))),
                        childWhenDragging: Opacity(opacity: 0.3, child: Chip(label: Text(item))),
                        child: Chip(label: Text(item)),
                      ),
                    )).toList(),
                  ),
                  const SizedBox(width: 24),
                  DragTarget<String>(
                    onAcceptWithDetails: (details) => setState(() => _dropped.add(details.data)),
                    builder: (context, candidate, rejected) => Container(
                      width: 120, height: 150,
                      decoration: BoxDecoration(
                        border: Border.all(color: candidate.isNotEmpty ? Colors.green : Colors.grey, width: 2),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Center(
                        child: _dropped.isEmpty
                            ? const Text('Drop here')
                            : Column(
                                mainAxisSize: MainAxisSize.min,
                                children: _dropped.map((d) => Text(d, style: const TextStyle(fontSize: 12))).toList(),
                              ),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              Card(
                child: Padding(
                  padding: const EdgeInsets.all(12),
                  child: Text('Last gesture: $_lastGesture', style: const TextStyle(fontWeight: FontWeight.bold)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
