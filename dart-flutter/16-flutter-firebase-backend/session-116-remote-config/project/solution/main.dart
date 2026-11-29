import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_crashlytics/firebase_crashlytics.dart';
import 'package:firebase_remote_config/firebase_remote_config.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  FlutterError.onError =
      FirebaseCrashlytics.instance.recordFlutterFatalError;
  PlatformDispatcher.instance.onError = (e, s) {
    FirebaseCrashlytics.instance.recordError(e, s, fatal: true);
    return true;
  };
  runApp(const ConfigDashboardApp());
}

class ConfigDashboardApp extends StatelessWidget {
  const ConfigDashboardApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
        home: const ConfigDashboardPage(),
      );
}

class ConfigDashboardPage extends StatefulWidget {
  const ConfigDashboardPage({super.key});
  @override
  State<ConfigDashboardPage> createState() =>
      _ConfigDashboardPageState();
}

class _ConfigDashboardPageState extends State<ConfigDashboardPage> {
  final _rc = FirebaseRemoteConfig.instance;
  final _analytics = FirebaseAnalytics.instance;

  String _title = '';
  bool _darkMode = false;
  int _itemsPerPage = 0;
  double _price = 0;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await _rc.setConfigSettings(RemoteConfigSettings(
      fetchTimeout: const Duration(seconds: 30),
      minimumFetchInterval: Duration.zero,
    ));
    await _rc.setDefaults({
      'app_title': 'Config Dashboard',
      'dark_mode': false,
      'items_per_page': 10,
      'price_usd': 9.99,
    });
    await _refresh();
  }

  Future<void> _refresh() async {
    setState(() => _loading = true);
    await _rc.fetchAndActivate();
    await _analytics.logEvent(name: 'config_refreshed');
    if (!mounted) return;
    setState(() {
      _title = _rc.getString('app_title');
      _darkMode = _rc.getBool('dark_mode');
      _itemsPerPage = _rc.getInt('items_per_page');
      _price = _rc.getDouble('price_usd');
      _loading = false;
    });
  }

  void _crash() {
    FirebaseCrashlytics.instance.log('Manual crash test');
    FirebaseCrashlytics.instance.setCustomKey('test', 'crash');
    throw StateError('Intentional crash');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(_title.isEmpty ? 'Config Dashboard' : _title),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: _refresh,
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.title),
                    title: const Text('app_title'),
                    subtitle: Text(_title),
                  ),
                ),
                Card(
                  child: SwitchListTile(
                    title: const Text('dark_mode'),
                    value: _darkMode,
                    onChanged: (v) async {
                      await _analytics.logEvent(
                          name: 'toggle_dark', parameters: {'value': v});
                    },
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.list_alt),
                    title: const Text('items_per_page'),
                    trailing: Text('$_itemsPerPage'),
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.attach_money),
                    title: const Text('price_usd'),
                    trailing: Text('\$${_price.toStringAsFixed(2)}'),
                  ),
                ),
                const SizedBox(height: 16),
                FilledButton.icon(
                  onPressed: _crash,
                  icon: const Icon(Icons.bug_report),
                  label: const Text('Crash Test'),
                ),
              ],
            ),
    );
  }
}
