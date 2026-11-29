import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:sensors_plus/sensors_plus.dart';
import 'package:pedometer/pedometer.dart';
import 'package:battery_plus/battery_plus.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() => runApp(const HealthMonitorApp());

class HealthMonitorApp extends StatelessWidget {
  const HealthMonitorApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Health Monitor',
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const HealthPage(),
    );
  }
}

class HealthPage extends StatefulWidget {
  const HealthPage({super.key});

  @override
  State<HealthPage> createState() => _HealthPageState();
}

class _HealthPageState extends State<HealthPage> {
  final Battery _battery = Battery();
  int _steps = 0;
  int _batteryLevel = -1;
  double _activityScore = 0;
  StreamSubscription<AccelerometerEvent>? _accelSub;
  StreamSubscription<StepCount>? _stepSub;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    final prefs = await SharedPreferences.getInstance();
    _steps = prefs.getInt('steps') ?? 0;

    _stepSub = Pedometer.stepCountStream.listen((event) {
      setState(() => _steps = event.steps);
      SharedPreferences.getInstance().then((p) => p.setInt('steps', event.steps));
    });

    _accelSub = accelerometerEventStream().listen((e) {
      final magnitude = math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z);
      if (magnitude > 12) {
        setState(() => _activityScore = (_activityScore + 1).clamp(0, 100));
      }
    });

    _batteryLevel = await _battery.batteryLevel;
    setState(() {});
  }

  @override
  void dispose() {
    _accelSub?.cancel();
    _stepSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Health Monitor')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _statCard(Icons.directions_walk, 'Steps', '$_steps', Colors.green),
          _statCard(Icons.battery_full, 'Battery', '$_batteryLevel%', Colors.blue),
          _statCard(Icons.fitness_center, 'Activity', '${_activityScore.toStringAsFixed(0)}%', Colors.orange),
          const SizedBox(height: 16),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Daily Goal', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  LinearProgressIndicator(value: (_steps / 10000).clamp(0, 1)),
                  const SizedBox(height: 8),
                  Text('${(_steps / 10000 * 100).toStringAsFixed(0)}% of 10,000 steps'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _statCard(IconData icon, String title, String value, Color color) {
    return Card(
      child: ListTile(
        leading: Icon(icon, size: 40, color: color),
        title: Text(title),
        trailing: Text(value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
      ),
    );
  }
}
