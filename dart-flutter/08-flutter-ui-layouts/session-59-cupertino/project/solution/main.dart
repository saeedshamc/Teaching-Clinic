// Adaptive Settings App — پاسخ جلسهٔ ۵۹
import 'dart:io' show Platform;
import 'package:flutter/cupertino.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';

void main() => runApp(const AdaptiveApp());

class AdaptiveApp extends StatefulWidget {
  const AdaptiveApp({super.key});

  @override
  State<AdaptiveApp> createState() => _AdaptiveAppState();
}

class _AdaptiveAppState extends State<AdaptiveApp> {
  ThemeMode _themeMode = ThemeMode.system;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Settings',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      themeMode: _themeMode,
      home: SettingsPage(
        themeMode: _themeMode,
        onThemeModeChanged: (mode) => setState(() => _themeMode = mode),
      ),
    );
  }
}

class SettingsPage extends StatelessWidget {
  final ThemeMode themeMode;
  final ValueChanged<ThemeMode> onThemeModeChanged;
  const SettingsPage({super.key, required this.themeMode, required this.onThemeModeChanged});

  bool get _isIOS => !kIsWeb && Platform.isIOS;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: ListView(
        children: [
          // Theme settings
          _SettingsSection(
            title: 'Appearance',
            children: [
              ListTile(
                leading: const Icon(Icons.brightness_6),
                title: const Text('Theme Mode'),
                trailing: SegmentedButton<ThemeMode>(
                  segments: const [
                    ButtonSegment(value: ThemeMode.light, icon: Icon(Icons.light_mode, size: 18)),
                    ButtonSegment(value: ThemeMode.dark, icon: Icon(Icons.dark_mode, size: 18)),
                    ButtonSegment(value: ThemeMode.system, icon: Icon(Icons.settings, size: 18)),
                  ],
                  selected: {themeMode},
                  onSelectionChanged: (s) => onThemeModeChanged(s.first),
                ),
              ),
            ],
          ),
          // Notifications
          _SettingsSection(
            title: 'Notifications',
            children: [
              _AdaptiveSwitchTile(
                title: 'Push Notifications',
                value: true,
                onChanged: (_) {},
                isIOS: _isIOS,
              ),
              _AdaptiveSwitchTile(
                title: 'Email Notifications',
                value: false,
                onChanged: (_) {},
                isIOS: _isIOS,
              ),
              _AdaptiveSwitchTile(
                title: 'SMS Notifications',
                value: true,
                onChanged: (_) {},
                isIOS: _isIOS,
              ),
            ],
          ),
          // Privacy
          _SettingsSection(
            title: 'Privacy',
            children: [
              ListTile(
                leading: const Icon(Icons.lock),
                title: const Text('Privacy Policy'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {},
              ),
              ListTile(
                leading: const Icon(Icons.security),
                title: const Text('Security'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {},
              ),
            ],
          ),
          // About
          _SettingsSection(
            title: 'About',
            children: [
              ListTile(
                leading: const Icon(Icons.info),
                title: const Text('Version'),
                trailing: Text('1.0.0', style: TextStyle(color: Colors.grey[600])),
              ),
              ListTile(
                leading: const Icon(Icons.phone_android),
                title: const Text('Platform'),
                trailing: Text(_isIOS ? 'iOS' : 'Android', style: TextStyle(color: Colors.grey[600])),
              ),
              ListTile(
                leading: const Icon(Icons.code),
                title: const Text('Built with'),
                trailing: Text('Flutter ${_isIOS ? 'iOS' : 'Android'}', style: TextStyle(color: Colors.grey[600])),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SettingsSection extends StatelessWidget {
  final String title;
  final List<Widget> children;
  const _SettingsSection({required this.title, required this.children});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
          child: Text(title, style: Theme.of(context).textTheme.titleSmall),
        ),
        Card(
          margin: const EdgeInsets.symmetric(horizontal: 16),
          child: Column(children: children),
        ),
      ],
    );
  }
}

class _AdaptiveSwitchTile extends StatelessWidget {
  final String title;
  final bool value;
  final ValueChanged<bool> onChanged;
  final bool isIOS;
  const _AdaptiveSwitchTile({required this.title, required this.value, required this.onChanged, required this.isIOS});

  @override
  Widget build(BuildContext context) {
    if (isIOS) {
      return CupertinoListTile(
        title: Text(title),
        trailing: CupertinoSwitch(value: value, onChanged: onChanged),
      );
    }
    return SwitchListTile(
      title: Text(title),
      value: value,
      onChanged: onChanged,
    );
  }
}
