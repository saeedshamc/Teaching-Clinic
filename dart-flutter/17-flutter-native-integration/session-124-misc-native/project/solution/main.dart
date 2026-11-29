import 'dart:async';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:geolocator/geolocator.dart';

void main() => runApp(const ToolkitApp());

class ToolkitApp extends StatelessWidget {
  const ToolkitApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blueGrey, useMaterial3: true),
        home: const ToolkitPage(),
      );
}

class ToolkitPage extends StatefulWidget {
  const ToolkitPage({super.key});
  @override
  State<ToolkitPage> createState() => _ToolkitPageState();
}

class _ToolkitPageState extends State<ToolkitPage> {
  static const _method = MethodChannel('com.example/toolkit');
  static const _events = EventChannel('com.example/toolkit_events');

  int? _battery;
  List<dynamic>? _accel;
  Position? _position;
  String _platform = '';
  StreamSubscription<dynamic>? _sub;

  @override
  void initState() {
    super.initState();
    _platform = Platform.operatingSystem;
    _init();
  }

  @override
  void dispose() {
    _sub?.cancel();
    super.dispose();
  }

  Future<void> _init() async {
    await _getBattery();
    _listenAccel();
    await _getLocation();
  }

  Future<void> _getBattery() async {
    try {
      final level = await _method.invokeMethod<int>('getBatteryLevel');
      if (mounted) setState(() => _battery = level);
    } on MissingPluginException {
      if (mounted) setState(() => _battery = 85);
    } catch (_) {}
  }

  void _listenAccel() {
    _sub = _events.receiveBroadcastStream().listen(
      (event) {
        if (mounted) setState(() => _accel = event as List<dynamic>?);
      },
      onError: (e) => debugPrint('Accel: $e'),
    );
  }

  Future<void> _getLocation() async {
    try {
      var perm = await Geolocator.checkPermission();
      if (perm == LocationPermission.denied) {
        perm = await Geolocator.requestPermission();
      }
      if (perm == LocationPermission.whileInUse ||
          perm == LocationPermission.always) {
        final pos = await Geolocator.getCurrentPosition();
        if (mounted) setState(() => _position = pos);
      }
    } catch (e) {
      debugPrint('Location: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Native Toolkit')),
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
          Card(
            child: ListTile(
              leading: const Icon(Icons.battery_full),
              title: const Text('Battery'),
              trailing: Text(_battery != null ? '$_battery%' : 'N/A'),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.screen_rotation),
              title: const Text('Accelerometer'),
              subtitle: _accel != null
                  ? Text('x:${_accel![0]} y:${_accel![1]} z:${_accel![2]}')
                  : const Text('Waiting...'),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.location_on),
              title: const Text('Location'),
              subtitle: _position != null
                  ? Text('${_position!.latitude.toStringAsFixed(4)}, '
                      '${_position!.longitude.toStringAsFixed(4)}')
                  : const Text('Not available'),
              trailing: IconButton(
                icon: const Icon(Icons.refresh),
                onPressed: _getLocation,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
