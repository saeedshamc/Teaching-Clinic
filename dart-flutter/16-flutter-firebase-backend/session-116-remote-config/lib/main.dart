import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_crashlytics/firebase_crashlytics.dart';
import 'package:firebase_remote_config/firebase_remote_config.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();

  // Capture Flutter errors
  FlutterError.onError =
      FirebaseCrashlytics.instance.recordFlutterFatalError;

  // Capture async errors
  PlatformDispatcher.instance.onError = (error, stack) {
    FirebaseCrashlytics.instance
        .recordError(error, stack, fatal: true);
    return true;
  };

  runApp(const RemoteConfigApp());
}

class RemoteConfigApp extends StatelessWidget {
  const RemoteConfigApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Remote Config',
      theme: ThemeData(
        colorSchemeSeed: Colors.teal,
        useMaterial3: true,
      ),
      home: const ConfigPage(),
    );
  }
}

class ConfigPage extends StatefulWidget {
  const ConfigPage({super.key});

  @override
  State<ConfigPage> createState() => _ConfigPageState();
}

class _ConfigPageState extends State<ConfigPage> {
  final _rc = FirebaseRemoteConfig.instance;
  final _analytics = FirebaseAnalytics.instance;

  String _welcomeMessage = 'Loading...';
  bool _newFeatureEnabled = false;
  int _maxItems = 0;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _initConfig();
    _initRealtime();
  }

  Future<void> _initConfig() async {
    await _rc.setConfigSettings(RemoteConfigSettings(
      fetchTimeout: const Duration(minutes: 1),
      minimumFetchInterval: const Duration(hours: 1),
    ));

    await _rc.setDefaults({
      'welcome_message': 'Welcome to our app!',
      'feature_new_ui': false,
      'max_items': 10,
    });

    await _rc.fetchAndActivate();
    _readValues();

    await _analytics.logEvent(name: 'config_loaded');
  }

  void _initRealtime() {
    _rc.onConfigUpdated.listen((event) async {
      await _rc.activate();
      _readValues();
    });
  }

  void _readValues() {
    if (!mounted) return;
    setState(() {
      _welcomeMessage = _rc.getString('welcome_message');
      _newFeatureEnabled = _rc.getBool('feature_new_ui');
      _maxItems = _rc.getInt('max_items');
      _loading = false;
    });
  }

  void _crashTest() {
    FirebaseCrashlytics.instance.log('User triggered crash test');
    FirebaseCrashlytics.instance.setCustomKey('crash_test', true);
    throw Exception('Intentional crash for testing');
  }

  void _logEvent() {
    _analytics.logEvent(name: 'button_tap', parameters: {
      'feature_enabled': _newFeatureEnabled,
      'max_items': _maxItems,
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Remote Config')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.waving_hand),
                    title: Text(_welcomeMessage),
                    subtitle: const Text('welcome_message'),
                  ),
                ),
                const SizedBox(height: 8),
                Card(
                  child: SwitchListTile(
                    title: const Text('New UI Feature'),
                    subtitle: Text(
                        'feature_new_ui = $_newFeatureEnabled'),
                    value: _newFeatureEnabled,
                    onChanged: (_) {},
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.list),
                    title: Text('Max Items: $_maxItems'),
                    subtitle: const Text('max_items'),
                  ),
                ),
                const SizedBox(height: 16),
                FilledButton.icon(
                  onPressed: _logEvent,
                  icon: const Icon(Icons.analytics),
                  label: const Text('Log Analytics Event'),
                ),
                const SizedBox(height: 8),
                FilledButton.icon(
                  onPressed: _crashTest,
                  icon: const Icon(Icons.bug_report),
                  label: const Text('Test Crash (Crashlytics)'),
                  style: FilledButton.styleFrom(
                    backgroundColor: Colors.red,
                  ),
                ),
              ],
            ),
    );
  }
}
