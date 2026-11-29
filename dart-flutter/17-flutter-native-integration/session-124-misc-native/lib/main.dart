import 'dart:async';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:geolocator/geolocator.dart';

void main() => runApp(const MiscNativeApp());

class MiscNativeApp extends StatelessWidget {
  const MiscNativeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Native Misc',
      theme: ThemeData(colorSchemeSeed: Colors.orange, useMaterial3: true),
      home: const MiscPage(),
    );
  }
}

class MiscPage extends StatefulWidget {
  const MiscPage({super.key});

  @override
  State<MiscPage> createState() => _MiscPageState();
}

class _MiscPageState extends State<MiscPage> {
  static const _batteryChannel = MethodChannel('com.example/battery');
  static const _sensorChannel = EventChannel('com.example/sensors');

  int? _batteryLevel;
  List<dynamic>? _sensorData;
  String _platform = 'Unknown';
  StreamSubscription<dynamic>? _sensorSub;

  @override
  void initState() {
    super.initState();
    _init();
  }

  @override
  void dispose() {
    _sensorSub?.cancel();
    super.dispose();
  }

  Future<void> _init() async {
    setState(() {
      _platform = Platform.operatingSystem;
    });
    await _getBattery();
    _listenSensor();
  }

  Future<void> _getBattery() async {
    try {
      final level =
          await _batteryChannel.invokeMethod<int>('getBatteryLevel');
      if (mounted) setState(() => _batteryLevel = level);
    } on MissingPluginException {
      // Fallback: use geolocator or dummy value
      if (mounted) setState(() => _batteryLevel = 80);
    } catch (e) {
      debugPrint('Battery error: $e');
    }
  }

  void _listenSensor() {
    _sensorSub = _sensorChannel.receiveBroadcastStream().listen(
      (event) {
        if (mounted) {
          setState(() => _sensorData = event as List<dynamic>?);
        }
      },
      onError: (e) => debugPrint('Sensor error: $e'),
    );
  }

  Future<void> _requestLocation() async {
    try {
      var permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }
      if (permission == LocationPermission.whileInUse ||
          permission == LocationPermission.always) {
        final pos = await Geolocator.getCurrentPosition();
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(
                'Location: ${pos.latitude.toStringAsFixed(4)}, '
                '${pos.longitude.toStringAsFixed(4)}'),
          ));
        }
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Error: $e')));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Native Integration Misc')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.phone_android),
              title: const Text('Platform'),
              trailing: Text(_platform),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.battery_full),
              title: const Text('Battery Level'),
              trailing: Text(
                _batteryLevel != null ? '$_batteryLevel%' : 'N/A',
                style: const TextStyle(fontSize: 20),
              ),
              onTap: _getBattery,
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: ListTile(
              leading: const Icon(Icons.sensors),
              title: const Text('Sensor Data'),
              subtitle: _sensorData != null
                  ? Text(
                      'x: ${_sensorData![0]}, y: ${_sensorData![1]}, z: ${_sensorData![2]}')
                  : const Text('Waiting for data...'),
            ),
          ),
          const SizedBox(height: 8),
          FilledButton.icon(
            onPressed: _requestLocation,
            icon: const Icon(Icons.location_on),
            label: const Text('Get Location'),
          ),
          const SizedBox(height: 16),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Topics covered:',
                      style: TextStyle(fontWeight: FontWeight.bold)),
                  SizedBox(height: 8),
                  Text('• MethodChannel & EventChannel'),
                  Text('• FFI (dart:ffi)'),
                  Text('• Camera, Maps, Permissions'),
                  Text('• Plugin development'),
                  Text('• Platform-specific code'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
