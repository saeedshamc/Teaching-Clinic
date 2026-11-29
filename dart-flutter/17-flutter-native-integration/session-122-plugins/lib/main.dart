import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() => runApp(const PluginDemoApp());

class PluginDemoApp extends StatelessWidget {
  const PluginDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Plugin Demo',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      home: const PluginPage(),
    );
  }
}

// Simulated plugin API — in real project this would be a separate package
class DeviceInfo {
  static const _channel = MethodChannel('com.example/device_info');

  static Future<String> getPlatformVersion() async {
    try {
      return await _channel.invokeMethod('getPlatformVersion') ??
          'unknown';
    } on MissingPluginException {
      return 'Demo Mode (no native plugin)';
    }
  }

  static Future<Map<String, dynamic>> getDeviceInfo() async {
    try {
      final result = await _channel.invokeMapMethod<String, dynamic>(
        'getDeviceInfo',
      );
      return result ?? {};
    } on MissingPluginException {
      return {
        'model': 'Demo Device',
        'os': 'Flutter Web',
        'api': 'N/A',
      };
    }
  }
}

class PluginPage extends StatefulWidget {
  const PluginPage({super.key});

  @override
  State<PluginPage> createState() => _PluginPageState();
}

class _PluginPageState extends State<PluginPage> {
  String _platformVersion = 'Loading...';
  Map<String, dynamic> _deviceInfo = {};

  @override
  void initState() {
    super.initState();
    _loadInfo();
  }

  Future<void> _loadInfo() async {
    final version = await DeviceInfo.getPlatformVersion();
    final info = await DeviceInfo.getDeviceInfo();
    if (mounted) {
      setState(() {
        _platformVersion = version;
        _deviceInfo = info;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Plugin Demo')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.info),
              title: const Text('Platform Version'),
              subtitle: Text(_platformVersion),
            ),
          ),
          const SizedBox(height: 8),
          Card(
            child: Column(
              children: _deviceInfo.entries.map((e) {
                return ListTile(
                  leading: const Icon(Icons.phone_android),
                  title: Text(e.key),
                  trailing: Text(e.value.toString()),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: _loadInfo,
            icon: const Icon(Icons.refresh),
            label: const Text('Refresh'),
          ),
        ],
      ),
    );
  }
}
