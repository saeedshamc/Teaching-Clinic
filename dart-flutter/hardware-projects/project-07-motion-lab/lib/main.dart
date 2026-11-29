import 'dart:async';
import 'package:flutter/material.dart';
import 'package:sensors_plus/sensors_plus.dart';

void main() => runApp(const MotionLabApp());

class MotionLabApp extends StatelessWidget {
  const MotionLabApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Motion Lab',
      theme: ThemeData(colorSchemeSeed: Colors.orange, useMaterial3: true),
      home: const MotionPage(),
    );
  }
}

class MotionPage extends StatefulWidget {
  const MotionPage({super.key});

  @override
  State<MotionPage> createState() => _MotionPageState();
}

class _MotionPageState extends State<MotionPage> {
  AccelerometerEvent? _accelerometer;
  GyroscopeEvent? _gyroscope;
  MagnetometerEvent? _magnetometer;
  StreamSubscription<AccelerometerEvent>? _accelSub;
  StreamSubscription<GyroscopeEvent>? _gyroSub;
  StreamSubscription<MagnetometerEvent>? _magSub;

  @override
  void initState() {
    super.initState();
    _accelSub = accelerometerEventStream().listen((e) {
      setState(() => _accelerometer = e);
    });
    _gyroSub = gyroscopeEventStream().listen((e) {
      setState(() => _gyroscope = e);
    });
    _magSub = magnetometerEventStream().listen((e) {
      setState(() => _magnetometer = e);
    });
  }

  @override
  void dispose() {
    _accelSub?.cancel();
    _gyroSub?.cancel();
    _magSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Motion Lab')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _sensorCard(
            'Accelerometer',
            Icons.speed,
            _accelerometer != null
                ? 'X: ${_accelerometer!.x.toStringAsFixed(2)}\n'
                    'Y: ${_accelerometer!.y.toStringAsFixed(2)}\n'
                    'Z: ${_accelerometer!.z.toStringAsFixed(2)}'
                : 'Waiting...',
          ),
          _sensorCard(
            'Gyroscope',
            Icons.rotate_right,
            _gyroscope != null
                ? 'X: ${_gyroscope!.x.toStringAsFixed(2)}\n'
                    'Y: ${_gyroscope!.y.toStringAsFixed(2)}\n'
                    'Z: ${_gyroscope!.z.toStringAsFixed(2)}'
                : 'Waiting...',
          ),
          _sensorCard(
            'Magnetometer',
            Icons.explore,
            _magnetometer != null
                ? 'X: ${_magnetometer!.x.toStringAsFixed(2)}\n'
                    'Y: ${_magnetometer!.y.toStringAsFixed(2)}\n'
                    'Z: ${_magnetometer!.z.toStringAsFixed(2)}'
                : 'Waiting...',
          ),
        ],
      ),
    );
  }

  Widget _sensorCard(String title, IconData icon, String data) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, color: Colors.orange),
                const SizedBox(width: 8),
                Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
              ],
            ),
            const SizedBox(height: 12),
            Text(data, style: const TextStyle(fontFamily: 'monospace')),
          ],
        ),
      ),
    );
  }
}
