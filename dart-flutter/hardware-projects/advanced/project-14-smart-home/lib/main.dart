import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'package:mqtt_client/mqtt_client.dart';
import 'package:mqtt_client/mqtt_server_client.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const SmartHomeApp());

class SmartHomeApp extends StatelessWidget {
  const SmartHomeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Smart Home',
      theme: ThemeData(colorSchemeSeed: Colors.amber, useMaterial3: true),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  final List<ScanResult> _bleDevices = [];
  StreamSubscription<List<ScanResult>>? _bleSub;
  MqttServerClient? _mqttClient;
  bool _mqttConnected = false;
  final Map<String, bool> _deviceStates = {};

  @override
  void initState() {
    super.initState();
    _startBleScan();
    _connectMqtt();
  }

  Future<void> _startBleScan() async {
    await Permission.bluetoothScan.request();
    await Permission.bluetoothConnect.request();
    _bleSub = FlutterBluePlus.scanResults.listen((results) {
      setState(() => _bleDevices
        ..clear()
        ..addAll(results.where((r) => r.device.platformName.isNotEmpty)));
    });
    await FlutterBluePlus.startScan(timeout: const Duration(seconds: 10));
  }

  Future<void> _connectMqtt() async {
    _mqttClient = MqttServerClient('broker.hivemq.com', 'smart_home_app');
    _mqttClient!.logging(on: false);
    _mqttClient!.keepAlivePeriod = 30;
    _mqttClient!.connect('smart_home', 'smart_home');
    _mqttClient!.updates?.listen((List<MqttReceivedMessage<MqttMessage>> messages) {
      for (final msg in messages) {
        final topic = msg.topic;
        final payload = msg.payload as MqttPublishMessage;
        final data = String.fromCharCodes(payload.payload.message as List<int>);
        setState(() => _deviceStates[topic] = data == 'ON');
      }
    });
    setState(() => _mqttConnected = _mqttClient!.connectionStatus?.state == MqttConnectionState.connected);
  }

  void _toggleDevice(String topic, bool currentState) {
    final newState = !currentState;
    final builder = MqttClientPayloadBuilder()..addString(newState ? 'ON' : 'OFF');
    _mqttClient?.publishMessage(topic, MqttQos.atLeastOnce, builder.payload!);
    setState(() => _deviceStates[topic] = newState);
  }

  @override
  void dispose() {
    _bleSub?.cancel();
    FlutterBluePlus.stopScan();
    _mqttClient?.disconnect();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Smart Home'),
        actions: [
          Icon(
            _mqttConnected ? Icons.cloud_done : Icons.cloud_off,
            color: _mqttConnected ? Colors.green : Colors.red,
          ),
          const SizedBox(width: 16),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text('MQTT Devices', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          _buildDeviceTile('home/livingroom/light', 'Living Room Light', Icons.lightbulb),
          _buildDeviceTile('home/bedroom/light', 'Bedroom Light', Icons.lightbulb_outline),
          _buildDeviceTile('home/kitchen/light', 'Kitchen Light', Icons.lightbulb_circle),
          const Divider(height: 32),
          const Text('BLE Devices', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          if (_bleDevices.isEmpty)
            const Center(child: CircularProgressIndicator())
          else
            ..._bleDevices.map((r) => ListTile(
                  leading: const Icon(Icons.bluetooth),
                  title: Text(r.device.platformName),
                  subtitle: Text(r.device.remoteId.toString()),
                  trailing: Text('${r.rssi} dBm'),
                )),
        ],
      ),
    );
  }

  Widget _buildDeviceTile(String topic, String name, IconData icon) {
    final isOn = _deviceStates[topic] ?? false;
    return Card(
      child: ListTile(
        leading: Icon(icon, color: isOn ? Colors.amber : Colors.grey),
        title: Text(name),
        trailing: Switch(
          value: isOn,
          onChanged: (_) => _toggleDevice(topic, isOn),
        ),
      ),
    );
  }
}
