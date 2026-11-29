import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() => runApp(const PlatformChannelApp());

class PlatformChannelApp extends StatelessWidget {
  const PlatformChannelApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Platform Channels',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const ChannelPage(),
    );
  }
}

class ChannelPage extends StatefulWidget {
  const ChannelPage({super.key});

  @override
  State<ChannelPage> createState() => _ChannelPageState();
}

class _ChannelPageState extends State<ChannelPage> {
  static const _methodChannel = MethodChannel('com.example/device');
  static const _eventChannel = EventChannel('com.example/sensor');

  int? _batteryLevel;
  String _greeting = '';
  List<dynamic>? _sensorData;
  String _error = '';

  StreamSubscription<dynamic>? _sensorSub;

  @override
  void initState() {
    super.initState();
    _getBatteryLevel();
    _greet();
    _listenSensor();
  }

  @override
  void dispose() {
    _sensorSub?.cancel();
    super.dispose();
  }

  Future<void> _getBatteryLevel() async {
    try {
      final level = await _methodChannel.invokeMethod<int>(
        'getBatteryLevel',
      );
      if (mounted) setState(() => _batteryLevel = level);
    } on MissingPluginException {
      if (mounted) {
        setState(() => _batteryLevel = 87); // Demo fallback
      }
    } catch (e) {
      if (mounted) setState(() => _error = 'Battery: $e');
    }
  }

  Future<void> _greet() async {
    try {
      final result = await _methodChannel.invokeMethod<String>(
        'greet',
        {'name': 'Saeed', 'age': 30},
      );
      if (mounted) setState(() => _greeting = result ?? '');
    } on MissingPluginException {
      if (mounted) {
        setState(() => _greeting = 'Hello Saeed, age 30 (demo)');
      }
    } catch (e) {
      if (mounted) setState(() => _error = 'Greet: $e');
    }
  }

  void _listenSensor() {
    _sensorSub = _eventChannel.receiveBroadcastStream().listen(
      (event) {
        if (mounted) setState(() => _sensorData = event as List<dynamic>?);
      },
      onError: (e) {
        debugPrint('Sensor error: $e');
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Platform Channels')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.battery_full),
              title: const Text('Battery Level'),
              trailing: Text(
                _batteryLevel != null ? '$_batteryLevel%' : 'N/A',
                style: const TextStyle(fontSize: 20),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.waving_hand),
              title: const Text('Greeting'),
              subtitle: Text(_greeting),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.sensors),
              title: const Text('Sensor Data'),
              subtitle: _sensorData != null
                  ? Text('x: ${_sensorData![0]}, y: ${_sensorData![1]}')
                  : const Text('Waiting for sensor data...'),
            ),
          ),
          if (_error.isNotEmpty)
            Padding(
              padding: const EdgeInsets.all(8),
              child: Text(_error,
                  style: const TextStyle(color: Colors.red)),
            ),
        ],
      ),
    );
  }
}
