import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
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

  String get username => prefs.getString('username') ?? '';
  Future<void> setUsername(String v) => prefs.setString('username', v);

  Map<String, dynamic> exportAll() => {
        'darkMode': darkMode,
        'fontSize': fontSize,
        'language': language,
        'notifications': notifications,
        'username': username,
      };

  Future<void> importAll(Map<String, dynamic> data) async {
    if (data['darkMode'] is bool) await setDarkMode(data['darkMode']);
    if (data['fontSize'] is int) await setFontSize(data['fontSize']);
    if (data['language'] is String) await setLanguage(data['language']);
    if (data['notifications'] is bool) {
      await setNotifications(data['notifications']);
    }
    if (data['username'] is String) await setUsername(data['username']);
  }
}

void main() => runApp(const SettingsApp());

class SettingsApp extends StatelessWidget {
  const SettingsApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
        home: const SettingsPage(),
      );
}

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});
  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  SettingsRepository? _repo;
  bool _dark = false;
  int _fontSize = 14;
  String _lang = 'fa';
  bool _notif = true;
  final _usernameCtrl = TextEditingController();

  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then((prefs) {
      final repo = SettingsRepository(prefs);
      setState(() {
        _repo = repo;
        _dark = repo.darkMode;
        _fontSize = repo.fontSize;
        _lang = repo.language;
        _notif = repo.notifications;
        _usernameCtrl.text = repo.username;
      });
    });
  }

  @override
  void dispose() {
    _usernameCtrl.dispose();
    super.dispose();
  }

  void _reload() => setState(() {
        _dark = _repo!.darkMode;
        _fontSize = _repo!.fontSize;
        _lang = _repo!.language;
        _notif = _repo!.notifications;
      });

  Future<void> _export() async {
    final json = const JsonEncoder.withIndent('  ')
        .convert(_repo!.exportAll());
    await Clipboard.setData(ClipboardData(text: json));
    if (mounted) {
      ScaffoldMessenger.of(context)
          .showSnackBar(const SnackBar(content: Text('در کلیپ‌بورد کپی شد')));
    }
  }

  Future<void> _import() async {
    final ctrl = TextEditingController();
    final json = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Import JSON'),
        content: TextField(
          controller: ctrl,
          maxLines: 8,
          decoration: const InputDecoration(border: OutlineInputBorder()),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, ctrl.text),
              child: const Text('Import')),
        ],
      ),
    );
    if (json == null || json.trim().isEmpty) return;
    try {
      final data = jsonDecode(json) as Map<String, dynamic>;
      await _repo!.importAll(data);
      _reload();
      _usernameCtrl.text = _repo!.username;
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(const SnackBar(content: Text('اعمال شد')));
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('JSON نامعتبر: $e')));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_repo == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    return Scaffold(
      appBar: AppBar(title: const Text('Settings Manager')),
      body: ListView(
        children: [
          SwitchListTile(
            title: const Text('حالت تیره'),
            value: _dark,
            onChanged: (v) async {
              await _repo!.setDarkMode(v);
              _reload();
            },
          ),
          ListTile(
            title: const Text('اندازهٔ فونت'),
            subtitle: Slider(
              value: _fontSize.toDouble(),
              min: 10,
              max: 24,
              divisions: 14,
              label: '$_fontSize',
              onChanged: (v) async {
                await _repo!.setFontSize(v.round());
                _reload();
              },
            ),
          ),
          ListTile(
            title: const Text('زبان'),
            trailing: DropdownButton<String>(
              value: _lang,
              items: const [
                DropdownMenuItem(value: 'fa', child: Text('فارسی')),
                DropdownMenuItem(value: 'en', child: Text('English')),
              ],
              onChanged: (v) async {
                await _repo!.setLanguage(v ?? 'fa');
                _reload();
              },
            ),
          ),
          SwitchListTile(
            title: const Text('اعلان‌ها'),
            value: _notif,
            onChanged: (v) async {
              await _repo!.setNotifications(v);
              _reload();
            },
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: TextField(
              controller: _usernameCtrl,
              decoration: const InputDecoration(
                  labelText: 'نام کاربری', border: OutlineInputBorder()),
              onChanged: (v) => _repo!.setUsername(v),
            ),
          ),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.upload),
            title: const Text('Export تنظیمات'),
            onTap: _export,
          ),
          ListTile(
            leading: const Icon(Icons.download),
            title: const Text('Import تنظیمات'),
            onTap: _import,
          ),
        ],
      ),
    );
  }
}
