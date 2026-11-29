// جلسه ۶۱ — CustomPaint و Drawing
// اجرا: flutter run
import 'dart:math' as math;
import 'package:flutter/material.dart';

void main() => runApp(const PaintApp());

class PaintApp extends StatelessWidget {
  const PaintApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CustomPaint',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)),
      home: const PaintPage(),
    );
  }
}

class PaintPage extends StatelessWidget {
  const PaintPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('CustomPaint')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          _Section('Basic Shapes'),
          _ShapesDemo(),
          SizedBox(height: 24),
          _Section('Gradients'),
          _GradientDemo(),
          SizedBox(height: 24),
          _Section('Custom Path'),
          _PathDemo(),
          SizedBox(height: 24),
          _Section('Animated'),
          _AnimatedDemo(),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  final String title;
  const _Section(this.title);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(title, style: Theme.of(context).textTheme.titleMedium),
    );
  }
}

// ---------- Basic Shapes ----------
class _ShapesDemo extends StatelessWidget {
  const _ShapesDemo();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: const [
            _PaintBox(size: 80, painter: CirclePainter()),
            _PaintBox(size: 80, painter: RectPainter()),
            _PaintBox(size: 80, painter: TrianglePainter()),
          ],
        ),
      ),
    );
  }
}

class _PaintBox extends StatelessWidget {
  final double size;
  final CustomPainter painter;
  const _PaintBox({required this.size, required this.painter});

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: Size(size, size),
      painter: painter,
    );
  }
}

class CirclePainter extends CustomPainter {
  const CirclePainter();
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.blue;
    canvas.drawCircle(Offset(size.width / 2, size.height / 2), size.width / 2, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class RectPainter extends CustomPainter {
  const RectPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.green;
    canvas.drawRect(Offset.zero & size, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class TrianglePainter extends CustomPainter {
  const TrianglePainter();
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.orange;
    final path = Path()
      ..moveTo(size.width / 2, 0)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// ---------- Gradients ----------
class _GradientDemo extends StatelessWidget {
  const _GradientDemo();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            CustomPaint(size: const Size(80, 80), painter: LinearGradientPainter()),
            CustomPaint(size: const Size(80, 80), painter: RadialGradientPainter()),
            CustomPaint(size: const Size(80, 80), painter: SweepGradientPainter()),
          ],
        ),
      ),
    );
  }
}

class LinearGradientPainter extends CustomPainter {
  const LinearGradientPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    final paint = Paint()
      ..shader = const LinearGradient(
        colors: [Colors.red, Colors.blue],
      ).createShader(rect);
    canvas.drawRect(rect, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class RadialGradientPainter extends CustomPainter {
  const RadialGradientPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    final paint = Paint()
      ..shader = const RadialGradient(
        colors: [Colors.yellow, Colors.orange],
      ).createShader(rect);
    canvas.drawRect(rect, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class SweepGradientPainter extends CustomPainter {
  const SweepGradientPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    final paint = Paint()
      ..shader = const SweepGradient(
        colors: [Colors.purple, Colors.pink, Colors.purple],
      ).createShader(rect);
    canvas.drawRect(rect, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// ---------- Custom Path ----------
class _PathDemo extends StatelessWidget {
  const _PathDemo();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: CustomPaint(
          size: const Size(200, 120),
          painter: WavePainter(),
        ),
      ),
    );
  }
}

class WavePainter extends CustomPainter {
  const WavePainter();
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.teal
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3;

    final path = Path();
    path.moveTo(0, size.height / 2);

    for (var i = 0; i < 4; i++) {
      final startX = i * size.width / 4;
      final endX = (i + 1) * size.width / 4;
      path.quadraticBezierTo(
        startX + (endX - startX) / 2,
        size.height / 2 - 40,
        endX,
        size.height / 2,
      );
    }

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// ---------- Animated ----------
class _AnimatedDemo extends StatelessWidget {
  const _AnimatedDemo();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Center(
          child: CustomPaint(
            size: const Size(100, 100),
            painter: SpinningPainter(),
          ),
        ),
      ),
    );
  }
}

class SpinningPainter extends CustomPainter {
  const SpinningPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final paint = Paint()
      ..color = Colors.purple
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4;

    // Draw arc
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: 40),
      -math.pi / 2,
      math.pi * 1.5,
      false,
      paint,
    );

    // Draw circle
    canvas.drawCircle(center, 20, Paint()..color = Colors.purple.withValues(alpha: 0.3));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
