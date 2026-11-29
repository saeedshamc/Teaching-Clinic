import 'dart:async';
import 'package:flutter/material.dart';
import 'package:vibration/vibration.dart';

void main() => runApp(const RetroConsoleApp());

class RetroConsoleApp extends StatelessWidget {
  const RetroConsoleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Retro Console',
      theme: ThemeData(
        colorSchemeSeed: Colors.purple,
        useMaterial3: true,
        brightness: Brightness.dark,
      ),
      home: const GamePage(),
    );
  }
}

class GamePage extends StatefulWidget {
  const GamePage({super.key});

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> {
  List<Offset> _snake = [const Offset(10, 10)];
  Offset _food = const Offset(15, 15);
  String _direction = 'right';
  int _score = 0;
  Timer? _gameTimer;
  bool _gameOver = false;

  @override
  void initState() {
    super.initState();
    _startGame();
  }

  void _startGame() {
    _gameTimer = Timer.periodic(const Duration(milliseconds: 200), (_) => _tick());
  }

  void _tick() {
    if (_gameOver) return;
    setState(() {
      final head = _snake.first;
      Offset newHead;
      switch (_direction) {
        case 'up':
          newHead = Offset(head.dx, head.dy - 1);
        case 'down':
          newHead = Offset(head.dx, head.dy + 1);
        case 'left':
          newHead = Offset(head.dx - 1, head.dy);
        default:
          newHead = Offset(head.dx + 1, head.dy);
      }
      if (newHead.dx < 0 || newHead.dx > 20 || newHead.dy < 0 || newHead.dy > 20) {
        _gameOver = true;
        _gameTimer?.cancel();
        Vibration.vibrate(duration: 500);
        return;
      }
      if (_snake.contains(newHead)) {
        _gameOver = true;
        _gameTimer?.cancel();
        Vibration.vibrate(duration: 500);
        return;
      }
      _snake.insert(0, newHead);
      if (newHead == _food) {
        _score++;
        Vibration.vibrate(duration: 100);
        _food = Offset((newHead.dx + 5) % 21, (newHead.dy + 7) % 21);
      } else {
        _snake.removeLast();
      }
    });
  }

  void _setDirection(String dir) {
    setState(() => _direction = dir);
  }

  @override
  void dispose() {
    _gameTimer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        title: const Text('Snake'),
        backgroundColor: Colors.black,
        actions: [Text('Score: $_score', style: const TextStyle(fontSize: 18))],
      ),
      body: Column(
        children: [
          Expanded(
            child: CustomPaint(painter: _SnakePainter(snake: _snake, food: _food)),
          ),
          if (_gameOver)
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  const Text('Game Over!',
                      style: TextStyle(color: Colors.red, fontSize: 24)),
                  const SizedBox(height: 8),
                  ElevatedButton(
                    onPressed: () {
                      setState(() {
                        _snake = [const Offset(10, 10)];
                        _food = const Offset(15, 15);
                        _direction = 'right';
                        _score = 0;
                        _gameOver = false;
                      });
                      _startGame();
                    },
                    child: const Text('Restart'),
                  ),
                ],
              ),
            ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              children: [
                _dpadButton(Icons.keyboard_arrow_up, () => _setDirection('up')),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _dpadButton(Icons.keyboard_arrow_left, () => _setDirection('left')),
                    const SizedBox(width: 60),
                    _dpadButton(Icons.keyboard_arrow_right, () => _setDirection('right')),
                  ],
                ),
                _dpadButton(Icons.keyboard_arrow_down, () => _setDirection('down')),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _dpadButton(IconData icon, VoidCallback onTap) {
    return GestureDetector(
      onTap: () {
        onTap();
        Vibration.vibrate(duration: 50);
      },
      child: Container(
        width: 60,
        height: 60,
        margin: const EdgeInsets.all(4),
        decoration: BoxDecoration(
          color: Colors.grey.shade800,
          borderRadius: BorderRadius.circular(8),
        ),
        child: Icon(icon, color: Colors.white, size: 30),
      ),
    );
  }
}

class _SnakePainter extends CustomPainter {
  final List<Offset> snake;
  final Offset food;

  _SnakePainter({required this.snake, required this.food});

  @override
  void paint(Canvas canvas, Size size) {
    final cellSize = size.width / 21;
    canvas.drawCircle(
      Offset(food.dx * cellSize + cellSize / 2, food.dy * cellSize + cellSize / 2),
      cellSize / 2,
      Paint()..color = Colors.red,
    );
    final paint = Paint()..color = Colors.green;
    for (final segment in snake) {
      canvas.drawRect(
        Rect.fromLTWH(segment.dx * cellSize, segment.dy * cellSize, cellSize,
            cellSize),
        paint,
      );
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}
