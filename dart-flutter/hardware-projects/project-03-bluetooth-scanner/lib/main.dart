import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const BluetoothScannerApp());

class BluetoothScannerApp extends StatelessWidget {
  const BluetoothScannerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Bluetooth Scanner',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const ScannerPage(),
    );
  }
}

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  final List<ScanResult> _results = [];
  bool _isScanning = false;
  StreamSubscription<List<ScanResult>>? _subscription;

  Future<void> _startScan() async {
    await Permission.bluetoothScan.request();
    await Permission.bluetoothConnect.request();
    setState(() {
      _results.clear();
      _isScanning = true;
    });
    _subscription = FlutterBluePlus.scanResults.listen((results) {
      setState(() => _results
        ..clear()
        ..addAll(results.where((r) => r.device.platformName.isNotEmpty || r.advertisementData.advName.isNotEmpty)));
    });
    await FlutterBluePlus.startScan(timeout: const Duration(seconds: 10));
    Future.delayed(const Duration(seconds: 10), () => _stopScan());
  }

  Future<void> _stopScan() async {
    await FlutterBluePlus.stopScan();
    await _subscription?.cancel();
    if (mounted) setState(() => _isScanning = false);
  }

  @override
  void dispose() {
    _subscription?.cancel();
    FlutterBluePlus.stopScan();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Bluetooth Scanner')),
      body: _results.isEmpty
          ? const Center(child: Text('No devices found. Tap scan.'))
          : ListView.builder(
              itemCount: _results.length,
              itemBuilder: (context, i) {
                final r = _results[i];
                final name = r.device.platformName.isNotEmpty
                    ? r.device.platformName
                    : r.advertisementData.advName;
                return ListTile(
                  leading: const Icon(Icons.bluetooth),
                  title: Text(name.isEmpty ? 'Unknown' : name),
                  subtitle: Text(r.device.remoteId.toString()),
                  trailing: Text('${r.rssi} dBm'),
                  onTap: () => _connect(r.device),
                );
              },
            ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _isScanning ? _stopScan : _startScan,
        icon: Icon(_isScanning ? Icons.stop : Icons.bluetooth_searching),
        label: Text(_isScanning ? 'Stop' : 'Scan'),
      ),
    );
  }

  Future<void> _connect(BluetoothDevice device) async {
    try {
      await device.connect();
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Connected to ${device.platformName}')),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Connect failed: $e')),
        );
      }
    }
  }
}
