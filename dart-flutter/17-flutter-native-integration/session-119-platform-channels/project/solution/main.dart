import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() => runApp(const NativeBridgeApp());

class NativeBridgeApp extends StatelessWidget {
  const NativeBridgeApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.cyan, useMaterial3: true),
        home: const BridgePage(),
      );
}

class BridgePage extends StatefulWidget {
  const BridgePage({super.key});
  @override
  State<BridgePage> createState() => _BridgePageState();
}

class _BridgePageState extends State<BridgePage> {
  static const _method = MethodChannel('com.clinic/device');
  static const _events = EventChannel('com.clinic/sensors');

  Map<String, dynamic>? _deviceInfo;
  int? _battery;
  List<dynamic>? _accel;
  StreamSubscription<dynamic>? _sub;

  @override
  void initState() {
    super.initState();
    _loadDeviceInfo();
    _loadBattery();
    _listenAccel();
  }

  @override
  void dispose() {
    _sub?.cancel();
    super.dispose();
  }

  Future<void> _loadDeviceInfo() async {
    try {
      final info = await _method.invokeMapMethod<String, dynamic>(
        'getDeviceInfo',
      );
      if (mounted) setState(() => _deviceInfo = info);
    } on MissingPluginException {
      if (mounted) {
        setState(() => _deviceInfo = {
          'model': 'Demo Device',
          'os': 'Unknown',
        });
      }
    } catch (e) {
      debugPrint('DeviceInfo error: $e');
    }
  }

  Future<void> _loadBattery() async {
    try {
      final level = await _method.invokeMethod<int>('getBatteryLevel');
      if (mounted) setState(() => _battery = level);
    } on MissingPluginException {
      if (mounted) setState(() => _battery = 75);
    } catch (_) {}
  }

  void _listenAccel() {
    _sub = _events.receiveBroadcastStream().listen(
      (event) {
        if (mounted) setState(() => _accel = event as List<dynamic>?);
      },
      onError: (e) => debugPrint('Accel error: $e'),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Native Bridge')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.phone_android),
              title: const Text('Device Info'),
              subtitle: _deviceInfo != null
                  ? Text('${_deviceInfo!['brand']} ${_deviceInfo!['model']} — ${_deviceInfo!['os']}')
                  : const Text('Loading...'),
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
        ],
      ),
    );
  }
}
