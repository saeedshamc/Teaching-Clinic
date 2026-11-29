import 'dart:async';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'package:sensors_plus/sensors_plus.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const GamepadApp());

class GamepadApp extends StatelessWidget {
  const GamepadApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Bluetooth Gamepad',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      home: const GamepadPage(),
    );
  }
}

class GamepadPage extends StatefulWidget {
  const GamepadPage({super.key});

  @override
  State<GamepadPage> createState() => _GamepadPageState();
}

class _GamepadPageState extends State<GamepadPage> {
  final List<ScanResult> _devices = [];
  BluetoothDevice? _connected;
  StreamSubscription<List<ScanResult>>? _scanSub;
  StreamSubscription<AccelerometerEvent>? _accelSub;
  String _status = 'Not connected';
  double _tiltX = 0;
  double _tiltY = 0;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await Permission.bluetoothScan.request();
    await Permission.bluetoothConnect.request();
    _scanSub = FlutterBluePlus.scanResults.listen((results) {
      setState(() => _devices
        ..clear()
        ..addAll(results.where((r) => r.device.platformName.isNotEmpty)));
    });
    await FlutterBluePlus.startScan(timeout: const Duration(seconds: 10));
    _accelSub = accelerometerEventStream().listen((e) {
      setState(() {
        _tiltX = e.x;
        _tiltY = e.y;
      });
    });
  }

  Future<void> _connect(BluetoothDevice device) async {
    await device.connect();
    setState(() {
      _connected = device;
      _status = 'Connected to ${device.platformName}';
    });
    _sendData('CONNECT');
  }

  void _sendData(String data) {
    // In real app, write to BLE characteristic
    // For demo, just log
    debugPrint('Sending: $data');
  }

  void _sendTilt() {
    final command = jsonEncode({'x': _tiltX, 'y': _tiltY});
    _sendData(command);
  }

  @override
  void dispose() {
    _scanSub?.cancel();
    _accelSub?.cancel();
    FlutterBluePlus.stopScan();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Gamepad Bridge')),
      body: Column(
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            color: Colors.grey.shade200,
            child: Text(_status, textAlign: TextAlign.center),
          ),
          if (_connected != null)
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Text('Tilt X: ${_tiltX.toStringAsFixed(2)}'),
                  Text('Tilt Y: ${_tiltY.toStringAsFixed(2)}'),
                  const SizedBox(height: 8),
                  FilledButton(
                    onPressed: _sendTilt,
                    child: const Text('Send Tilt Data'),
                  ),
                ],
              ),
            ),
          const Divider(),
          const Text('Available Devices', style: TextStyle(fontWeight: FontWeight.bold)),
          Expanded(
            child: ListView.builder(
              itemCount: _devices.length,
              itemBuilder: (context, i) {
                final r = _devices[i];
                return ListTile(
                  leading: const Icon(Icons.sports_esports),
                  title: Text(r.device.platformName),
                  subtitle: Text(r.device.remoteId.toString()),
                  trailing: Text('${r.rssi} dBm'),
                  onTap: () => _connect(r.device),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
