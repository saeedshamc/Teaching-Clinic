import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

void main() => runApp(const MyPluginApp());

class MyPluginApp extends StatelessWidget {
  const MyPluginApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.deepPurple, useMaterial3: true),
        home: const PluginHomePage(),
      );
}

/// Simulated plugin API
class MyDeviceInfo {
  static const _channel = MethodChannel('com.example/my_device_info');

  static Future<String> platformVersion() async {
    try {
      return await _channel.invokeMethod('getPlatformVersion') ?? 'unknown';
    } on MissingPluginException {
      return 'Demo';
    }
  }

  static Future<Map<String, dynamic>> deviceInfo() async {
    try {
      return await _channel.invokeMapMethod<String, dynamic>(
            'getDeviceInfo',
          ) ??
          {};
    } on MissingPluginException {
      return {'model': 'Demo', 'os': 'Flutter'};
    }
  }
}

class PluginHomePage extends StatefulWidget {
  const PluginHomePage({super.key});
  @override
  State<PluginHomePage> createState() => _PluginHomePageState();
}

class _PluginHomePageState extends State<PluginHomePage> {
  String _version = '';
  Map<String, dynamic> _info = {};

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final v = await MyDeviceInfo.platformVersion();
    final i = await MyDeviceInfo.deviceInfo();
    if (mounted) {
      setState(() {
        _version = v;
        _info = i;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('My Plugin')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.info_outline),
              title: const Text('Platform'),
              trailing: Text(_version),
            ),
          ),
          ..._info.entries.map((e) => Card(
                child: ListTile(
                  title: Text(e.key),
                  trailing: Text(e.value.toString()),
                ),
              )),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: _load,
            icon: const Icon(Icons.refresh),
            label: const Text('Refresh'),
          ),
        ],
      ),
    );
  }
}
