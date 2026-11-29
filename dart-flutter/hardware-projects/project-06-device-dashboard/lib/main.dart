import 'dart:async';
import 'package:flutter/material.dart';
import 'package:battery_plus/battery_plus.dart';
import 'package:device_info_plus/device_info_plus.dart';
import 'package:connectivity_plus/connectivity_plus.dart';

void main() => runApp(const DeviceDashboardApp());

class DeviceDashboardApp extends StatelessWidget {
  const DeviceDashboardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Device Dashboard',
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  final Battery _battery = Battery();
  final DeviceInfoPlugin _deviceInfo = DeviceInfoPlugin();
  final Connectivity _connectivity = Connectivity();

  BatteryState _batteryState = BatteryState.unknown;
  int _batteryLevel = -1;
  String _deviceModel = '';
  String _osVersion = '';
  List<ConnectivityResult> _connectivityResult = [];
  StreamSubscription<BatteryState>? _batterySub;
  StreamSubscription<List<ConnectivityResult>>? _connectivitySub;
  Timer? _levelTimer;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    _batterySub = _battery.onBatteryStateChanged.listen((state) {
      setState(() => _batteryState = state);
    });
    _levelTimer = Timer.periodic(const Duration(seconds: 30), (_) async {
      final level = await _battery.batteryLevel;
      if (mounted) setState(() => _batteryLevel = level);
    });
    _connectivitySub = _connectivity.onConnectivityChanged.listen((result) {
      setState(() => _connectivityResult = result);
    });

    _batteryState = await _battery.batteryState;
    _batteryLevel = await _battery.batteryLevel;
    _connectivityResult = await _connectivity.checkConnectivity();

    final androidInfo = await _deviceInfo.androidInfo;
    setState(() {
      _deviceModel = '${androidInfo.manufacturer} ${androidInfo.model}';
      _osVersion = 'Android ${androidInfo.version.release} (SDK ${androidInfo.version.sdkInt})';
    });
  }

  @override
  void dispose() {
    _batterySub?.cancel();
    _levelTimer?.cancel();
    _connectivitySub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Device Dashboard')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _buildCard(
            icon: Icons.battery_full,
            title: 'Battery',
            subtitle: _batteryLevel >= 0 ? '$_batteryLevel%' : 'Unknown',
            trailing: Text(_batteryState.name),
          ),
          _buildCard(
            icon: Icons.smartphone,
            title: 'Device',
            subtitle: _deviceModel.isEmpty ? 'Loading...' : _deviceModel,
            trailing: Text(_osVersion),
          ),
          _buildCard(
            icon: Icons.wifi,
            title: 'Connectivity',
            subtitle: _connectivityResult.isEmpty
                ? 'None'
                : _connectivityResult.map((e) => e.name).join(', '),
            trailing: const Icon(Icons.network_check),
          ),
        ],
      ),
    );
  }

  Widget _buildCard({
    required IconData icon,
    required String title,
    required String subtitle,
    Widget? trailing,
  }) {
    return Card(
      child: ListTile(
        leading: Icon(icon, size: 40),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(subtitle),
        trailing: trailing,
      ),
    );
  }
}
