import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class SettingsRepository {
  final SharedPreferences prefs;
  SettingsRepository(this.prefs);

  bool get darkMode => prefs.getBool('darkMode') ?? false;
  Future<void> setDarkMode(bool v) => prefs.setBool('darkMode', v);

  int get fontSize => prefs.getInt('fontSize') ?? 14;
  Future<void> setFontSize(int v) => prefs.setInt('fontSize', v);

  String get language => prefs.getString('language') ?? 'fa';
  Future<void> setLanguage(String v) => prefs.setString('language', v);

  bool get notifications => prefs.getBool('notifications') ?? true;
  Future<void> setNotifications(bool v) =>
      prefs.setBool('notifications', v);

  Future<void> clearAll() async {
    await prefs.remove('darkMode');
    await prefs.remove('fontSize');
    await prefs.remove('language');
    await prefs.remove('notifications');
  }
}

void main() => runApp(const PrefsApp());

class PrefsApp extends StatelessWidget {
  const PrefsApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
        home: const SettingsPage(),
      );
}

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});
  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  SettingsRepository? _settings;
  bool _darkMode = false;
  int _fontSize = 14;
  String _language = 'fa';
  bool _notifications = true;

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then((prefs) {
      final repo = SettingsRepository(prefs);
      setState(() {
        _settings = repo;
        _darkMode = repo.darkMode;
        _fontSize = repo.fontSize;
        _language = repo.language;
        _notifications = repo.notifications;
      });
    });
  }

  Future<void> _update(Future<void> Function(SettingsRepository) action) async {
    if (_settings == null) return;
    await action(_settings!);
    // reload values
    setState(() {
      _darkMode = _settings!.darkMode;
      _fontSize = _settings!.fontSize;
      _language = _settings!.language;
      _notifications = _settings!.notifications;
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_settings == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    return Scaffold(
      appBar: AppBar(title: const Text('تنظیمات')),
      body: ListView(
        children: [
          SwitchListTile(
            title: const Text('حالت تیره'),
            value: _darkMode,
            onChanged: (v) => _update((r) => r.setDarkMode(v)),
          ),
          ListTile(
            title: const Text('اندازهٔ فونت'),
            subtitle: Slider(
              value: _fontSize.toDouble(),
              min: 10,
              max: 24,
              divisions: 14,
              label: '$_fontSize',
              onChanged: (v) =>
                  _update((r) => r.setFontSize(v.round())),
            ),
            trailing: Text('$_fontSize'),
          ),
          ListTile(
            title: const Text('زبان'),
            trailing: DropdownButton<String>(
              value: _language,
              items: const [
                DropdownMenuItem(value: 'fa', child: Text('فارسی')),
                DropdownMenuItem(value: 'en', child: Text('English')),
              ],
              onChanged: (v) =>
                  _update((r) => r.setLanguage(v ?? 'fa')),
            ),
          ),
          SwitchListTile(
            title: const Text('اعلان‌ها'),
            value: _notifications,
            onChanged: (v) => _update((r) => r.setNotifications(v)),
          ),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.delete_forever),
            title: const Text('پاک کردن تنظیمات'),
            onTap: () => _update((r) => r.clearAll()),
          ),
        ],
      ),
    );
  }
}
