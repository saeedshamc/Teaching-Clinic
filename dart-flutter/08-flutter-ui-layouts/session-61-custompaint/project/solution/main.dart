// Chart Widget — پاسخ جلسهٔ ۶۱
import 'dart:math' as math;
import 'package:flutter/material.dart';

void main() => runApp(const ChartApp());

class ChartApp extends StatelessWidget {
  const ChartApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Charts',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      home: const ChartPage(),
    );
  }
}

class ChartData {
  final String label;
  final double value;
  const ChartData(this.label, this.value);
}

class ChartPage extends StatelessWidget {
  const ChartPage({super.key});

  static const barData = [
    ChartData('Jan', 30), ChartData('Feb', 45), ChartData('Mar', 25),
    ChartData('Apr', 60), ChartData('May', 40), ChartData('Jun', 55),
  ];

  static const lineData = [
    ChartData('Mon', 20), ChartData('Tue', 35), ChartData('Wed', 30),
    ChartData('Thu', 50), ChartData('Fri', 45), ChartData('Sat', 60),
    ChartData('Sun', 40),
  ];

  static const pieData = [
    ChartData('Flutter', 40), ChartData('Dart', 30), ChartData('Firebase', 20), ChartData('Other', 10),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Custom Charts')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _ChartCard(title: 'Bar Chart', child: BarChartWidget(data: barData)),
          const SizedBox(height: 16),
          _ChartCard(title: 'Line Chart', child: LineChartWidget(data: lineData)),
          const SizedBox(height: 16),
          _ChartCard(title: 'Pie Chart', child: PieChartWidget(data: pieData)),
        ],
      ),
    );
  }
}

class _ChartCard extends StatelessWidget {
  final String title;
  final Widget child;
  const _ChartCard({required this.title, required this.child});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 16),
            SizedBox(height: 200, child: child),
          ],
        ),
      ),
    );
  }
}

// ---------- Bar Chart ----------
class BarChartWidget extends StatelessWidget {
  final List<ChartData> data;
  const BarChartWidget({super.key, required this.data});

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: BarChartPainter(data),
      size: Size.infinite,
    );
  }
}

class BarChartPainter extends CustomPainter {
  final List<ChartData> data;
  BarChartPainter(this.data);

  @override
  void paint(Canvas canvas, Size size) {
    final maxValue = data.map((d) => d.value).reduce(math.max);
    final barWidth = size.width / data.length * 0.6;
    final spacing = size.width / data.length;

    for (var i = 0; i < data.length; i++) {
      final x = i * spacing + spacing * 0.2;
      final barHeight = (data[i].value / maxValue) * size.height * 0.8;
      final y = size.height - barHeight;

      final paint = Paint()..color = Colors.teal;
      canvas.drawRect(Rect.fromLTWH(x, y, barWidth, barHeight), paint);

      // Label
      final textPainter = TextPainter(
        text: TextSpan(text: data[i].label, style: const TextStyle(fontSize: 10, color: Colors.black54)),
        textDirection: TextDirection.ltr,
      )..layout();
      textPainter.paint(canvas, Offset(x + barWidth / 2 - textPainter.width / 2, size.height - 14));
    }
  }

  @override
  bool shouldRepaint(covariant BarChartPainter oldDelegate) => oldDelegate.data != data;
}

// ---------- Line Chart ----------
class LineChartWidget extends StatelessWidget {
  final List<ChartData> data;
  const LineChartWidget({super.key, required this.data});

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: LineChartPainter(data),
      size: Size.infinite,
    );
  }
}

class LineChartPainter extends CustomPainter {
  final List<ChartData> data;
  LineChartPainter(this.data);

  @override
  void paint(Canvas canvas, Size size) {
    final maxValue = data.map((d) => d.value).reduce(math.max);
    final points = <Offset>[];

    for (var i = 0; i < data.length; i++) {
      final x = (i / (data.length - 1)) * size.width;
      final y = size.height - (data[i].value / maxValue) * size.height * 0.8;
      points.add(Offset(x, y));
    }

    // Draw line
    final path = Path()..moveTo(points[0].dx, points[0].dy);
    for (var i = 1; i < points.length; i++) {
      path.lineTo(points[i].dx, points[i].dy);
    }

    final paint = Paint()
      ..color = Colors.blue
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3;
    canvas.drawPath(path, paint);

    // Draw points
    final pointPaint = Paint()..color = Colors.blue;
    for (var point in points) {
      canvas.drawCircle(point, 4, pointPaint);
    }

    // Labels
    for (var i = 0; i < data.length; i++) {
      final textPainter = TextPainter(
        text: TextSpan(text: data[i].label, style: const TextStyle(fontSize: 10, color: Colors.black54)),
        textDirection: TextDirection.ltr,
      )..layout();
      textPainter.paint(canvas, Offset(points[i].dx - textPainter.width / 2, size.height - 14));
    }
  }

  @override
  bool shouldRepaint(covariant LineChartPainter oldDelegate) => oldDelegate.data != data;
}

// ---------- Pie Chart ----------
class PieChartWidget extends StatelessWidget {
  final List<ChartData> data;
  const PieChartWidget({super.key, required this.data});

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: PieChartPainter(data),
      size: Size.infinite,
    );
  }
}

class PieChartPainter extends CustomPainter {
  final List<ChartData> data;
  PieChartPainter(this.data);

  @override
  void paint(Canvas canvas, Size size) {
    final total = data.fold<double>(0, (sum, d) => sum + d.value);
    final center = Offset(size.width / 2, size.height / 2);
    final radius = size.width / 2 - 10;

    var startAngle = -math.pi / 2;
    final colors = [Colors.teal, Colors.blue, Colors.orange, Colors.purple];

    for (var i = 0; i < data.length; i++) {
      final sweepAngle = (data[i].value / total) * 2 * math.pi;
      final paint = Paint()
        ..color = colors[i % colors.length]
        ..style = PaintingStyle.fill;

      canvas.drawArc(
        Rect.fromCircle(center: center, radius: radius),
        startAngle,
        sweepAngle,
        true,
        paint,
      );

      startAngle += sweepAngle;
    }
  }

  @override
  bool shouldRepaint(covariant PieChartPainter oldDelegate) => oldDelegate.data != data;
}
