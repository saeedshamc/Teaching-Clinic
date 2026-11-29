import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:sensors_plus/sensors_plus.dart';
import 'package:pedometer/pedometer.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() => runApp(const IndoorNavApp());

class IndoorNavApp extends StatelessWidget {
  const IndoorNavApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Indoor Navigator',
      theme: ThemeData(colorSchemeSeed: Colors.brown, useMaterial3: true),
      home: const NavPage(),
    );
  }
}

class NavPage extends StatefulWidget {
  const NavPage({super.key});

  @override
  State<NavPage> createState() => _NavPageState();
}

class _NavPageState extends State<NavPage> {
  double _x = 0;
  double _y = 0;
  double _heading = 0;
  int _steps = 0;
  int _lastSteps = 0;
  StreamSubscription<AccelerometerEvent>? _accelSub;
  StreamSubscription<MagnetometerEvent>? _magSub;
  StreamSubscription<StepCount>? _stepSub;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    final prefs = await SharedPreferences.getInstance();
    _x = prefs.getDouble('x') ?? 0;
    _y = prefs.getDouble('y') ?? 0;

    _accelSub = accelerometerEventStream().listen((e) {
      // Estimate heading from accelerometer (simplified)
      final rad = math.atan2(e.x, e.y);
      setState(() => _heading = rad * 180 / math.pi);
    });

    _magSub = magnetometerEventStream().listen((e) {
      // Refine heading with magnetometer
      final rad = math.atan2(e.y, e.x);
      var deg = rad * 180 / math.pi;
      if (deg < 0) deg += 360;
      setState(() => _heading = deg);
    });

    _stepSub = Pedometer.stepCountStream.listen((event) {
      final delta = event.steps - _lastSteps;
      _lastSteps = event.steps;
      setState(() => _steps = event.steps);
      // Move forward based on heading and steps (1 step ≈ 0.7m)
      final rad = _heading * math.pi / 180;
      setState(() {
        _x += math.sin(rad) * delta * 0.7;
        _y += math.cos(rad) * delta * 0.7;
      });
      SharedPreferences.getInstance().then((p) {
        p.setDouble('x', _x);
        p.setDouble('y', _y);
      });
    });
  }

  @override
  void dispose() {
    _accelSub?.cancel();
    _magSub?.cancel();
    _stepSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Indoor Navigator')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // Mini map (top-down view)
            Container(
              width: 250,
              height: 250,
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Stack(
                children: [
                  // Grid
                  CustomPaint(painter: _GridPainter()),
                  // Position marker
                  Positioned(
                    left: 125 + _x * 10 - 15,
                    top: 125 - _y * 10 - 15,
                    child: Transform.rotate(
                      angle: _heading * math.pi / 180,
                      child: const Icon(Icons.navigation, color: Colors.red, size: 30),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            Text('Position: (${_x.toStringAsFixed(1)}, ${_y.toStringAsFixed(1)})'),
            Text('Heading: ${_heading.toStringAsFixed(0)}°'),
            Text('Steps: $_steps'),
          ],
        ),
      ),
    );
  }
}

class _GridPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.grey.shade300
      ..strokeWidth = 1;
    for (double i = 0; i < size.width; i += 25) {
      canvas.drawLine(Offset(i, 0), Offset(i, size.height), paint);
    }
    for (double i = 0; i < size.height; i += 25) {
      canvas.drawLine(Offset(0, i), Offset(size.width, i), paint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
