import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum Mood { happy, neutral, sad }

class JournalEntry {
  final String id;
  final String title;
  final String body;
  final Mood mood;
  final List<String> tags;
  final DateTime createdAt;

  JournalEntry({
    required this.id,
    required this.title,
    required this.body,
    required this.mood,
    this.tags = const [],
    required this.createdAt,
  });
}

class JournalEntryAdapter extends TypeAdapter<JournalEntry> {
  @override
  final int typeId = 0;

  @override
  JournalEntry read(BinaryReader reader) => JournalEntry(
      id: reader.readString(),
      title: reader.readString(),
      body: reader.readString(),
      mood: Mood.values[reader.readInt()],
      tags: reader.readStringList(),
      createdAt: DateTime.parse(reader.readString()));

  @override
  void write(BinaryWriter writer, JournalEntry obj) {
    writer.writeString(obj.id);
    writer.writeString(obj.title);
    writer.writeString(obj.body);
    writer.writeInt(obj.mood.index);
    writer.writeStringList(obj.tags);
    writer.writeString(obj.createdAt.toIso8601String());
  }
}

class AuthStorage {
  static const _storage = FlutterSecureStorage(
      aOptions: AndroidOptions(encryptedSharedPreferences: true));
  static const _tokenKey = 'auth_token';
  static const _userKey = 'user_name';
  static const _expiryKey = 'expiry';

  static Future<void> login(String username) async {
    await _storage.write(
        key: _tokenKey,
        value: 'tok_${username}_${DateTime.now().millisecondsSinceEpoch}');
    await _storage.write(key: _userKey, value: username);
    await _storage.write(
        key: _expiryKey,
        value:
            DateTime.now().add(const Duration(hours: 24)).toIso8601String());
  }

  static Future<bool> isLoggedIn() async {
    final token = await _storage.read(key: _tokenKey);
    final expiry = await _storage.read(key: _expiryKey);
    if (token == null || expiry == null) return false;
    if (DateTime.now().isAfter(DateTime.parse(expiry))) {
      await logout();
      return false;
    }
    return true;
  }

  static Future<String?> getUsername() => _storage.read(key: _userKey);

  static Future<void> logout() async {
    await _storage.delete(key: _tokenKey);
    await _storage.delete(key: _userKey);
    await _storage.delete(key: _expiryKey);
  }
}

class SettingsStorage {
  final SharedPreferences prefs;
  SettingsStorage(this.prefs);
  bool get darkMode => prefs.getBool('darkMode') ?? false;
  Future<void> setDarkMode(bool v) => prefs.setBool('darkMode', v);
  int get fontSize => prefs.getInt('fontSize') ?? 14;
  Future<void> setFontSize(int v) => prefs.setInt('fontSize', v);
}

class JournalStorage {
  late final Box<JournalEntry> box;
  Future<void> init() async {
    box = await Hive.openBox<JournalEntry>('journal');
  }

  List<JournalEntry> get all => box.values.toList()
    ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

  Future<void> add(JournalEntry e) => box.put(e.id, e);
  Future<void> delete(String id) => box.delete(id);

  List<JournalEntry> search(String q) {
    final lq = q.toLowerCase();
    return all
        .where((e) =>
            e.title.toLowerCase().contains(lq) ||
            e.body.toLowerCase().contains(lq))
        .toList();
  }

  Future<String> exportAll() async {
    final list = box.values.map((e) => {
          'id': e.id,
          'title': e.title,
          'body': e.body,
          'mood': e.mood.name,
          'tags': e.tags,
          'createdAt': e.createdAt.toIso8601String(),
        }).toList();
    return const JsonEncoder.withIndent('  ').convert(list);
  }
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  Hive.registerAdapter(JournalEntryAdapter());
  runApp(const JournalApp());
}

class JournalApp extends StatelessWidget {
  const JournalApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const AuthGate(),
      );
}

class AuthGate extends StatefulWidget {
  const AuthGate({super.key});
  @override
  State<AuthGate> createState() => _AuthGateState();
}

class _AuthGateState extends State<AuthGate> {
  bool? _loggedIn;

  @override
  void initState() {
    super.initState();
    AuthStorage.isLoggedIn()
        .then((v) => mounted ? setState(() => _loggedIn = v) : null);
  }

  void _onLogin() => setState(() => _loggedIn = true);

  Future<void> _onLogout() async {
    await AuthStorage.logout();
    setState(() => _loggedIn = false);
  }

  @override
  Widget build(BuildContext context) {
    if (_loggedIn == null) {
      return const Scaffold(
          body: Center(child: CircularProgressIndicator()));
    }
    return _loggedIn!
        ? HomePage(onLogout: _onLogout)
        : LoginPage(onLogin: _onLogin);
  }
}

class LoginPage extends StatefulWidget {
  final VoidCallback onLogin;
  const LoginPage({super.key, required this.onLogin});
  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final _ctrl = TextEditingController();
  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  Future<void> _login() async {
    if (_ctrl.text.trim().isEmpty) return;
    await AuthStorage.login(_ctrl.text.trim());
    widget.onLogin();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Journal — Login')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            TextField(
              controller: _ctrl,
              decoration: const InputDecoration(
                  labelText: 'نام کاربری', border: OutlineInputBorder()),
              onSubmitted: (_) => _login(),
            ),
            const SizedBox(height: 24),
            FilledButton(onPressed: _login, child: const Text('Login')),
          ],
        ),
      ),
    );
  }
}

class HomePage extends StatefulWidget {
  final VoidCallback onLogout;
  const HomePage({super.key, required this.onLogout});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  final _journal = JournalStorage();
  final _searchCtrl = TextEditingController();
  SettingsStorage? _settings;
  String _query = '';
  String? _username;

  @override
  void initState() {
    super.initState();
    _journal.init().then((_) async {
      final prefs = await SharedPreferences.getInstance();
      final name = await AuthStorage.getUsername();
      if (mounted) {
        setState(() {
          _settings = SettingsStorage(prefs);
          _username = name;
        });
      }
    });
  }

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  List<JournalEntry> get _entries =>
      _query.isEmpty ? _journal.all : _journal.search(_query);

  Future<void> _addEntry() async {
    final titleCtrl = TextEditingController();
    final bodyCtrl = TextEditingController();
    Mood selectedMood = Mood.neutral;
    final result = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setDialogState) => AlertDialog(
          title: const Text('یادداشت جدید'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                  controller: titleCtrl,
                  decoration:
                      const InputDecoration(labelText: 'عنوان')),
              TextField(
                  controller: bodyCtrl,
                  decoration: const InputDecoration(labelText: 'متن'),
                  maxLines: 3),
              const SizedBox(height: 8),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: Mood.values.map((m) {
                  final icon = switch (m) {
                    Mood.happy => '😊',
                    Mood.neutral => '😐',
                    Mood.sad => '😢',
                  };
                  return IconButton(
                    icon: Text(icon,
                        style: TextStyle(
                            fontSize: 28,
                            color: selectedMood == m
                                ? Colors.blue
                                : Colors.grey)),
                    onPressed: () =>
                        setDialogState(() => selectedMood = m),
                  );
                }).toList(),
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: const Text('Cancel')),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: const Text('Save')),
          ],
        ),
      ),
    );
    if (result == true && titleCtrl.text.isNotEmpty) {
      await _journal.add(JournalEntry(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        title: titleCtrl.text,
        body: bodyCtrl.text,
        mood: selectedMood,
        createdAt: DateTime.now(),
      ));
      setState(() {});
    }
  }

  Future<void> _export() async {
    final json = await _journal.exportAll();
    await Clipboard.setData(ClipboardData(text: json));
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('خروجی در کلیپ‌بورد کپی شد')));
    }
  }

  @override
  Widget build(BuildContext context) {
    final fontSize = _settings?.fontSize ?? 14;
    return Scaffold(
      appBar: AppBar(
        title: Text('Journal — $_username'),
        actions: [
          IconButton(
              icon: const Icon(Icons.download),
              onPressed: _export,
              tooltip: 'Export'),
          IconButton(
              icon: const Icon(Icons.settings),
              onPressed: () async {
                if (_settings != null) {
                  await Navigator.push(
                      context,
                      MaterialPageRoute(
                          builder: (_) =>
                              SettingsPage(settings: _settings!)));
                  setState(() {});
                }
              }),
          IconButton(
              icon: const Icon(Icons.logout), onPressed: widget.onLogout),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: TextField(
              controller: _searchCtrl,
              decoration: const InputDecoration(
                hintText: 'جستجو...',
                prefixIcon: Icon(Icons.search),
                border: OutlineInputBorder(),
              ),
              onChanged: (v) => setState(() => _query = v),
            ),
          ),
          Expanded(
            child: ValueListenableBuilder(
              valueListenable: _journal.box.listenable(),
              builder: (context, _, _) {
                final entries = _entries;
                if (entries.isEmpty) {
                  return const Center(child: Text('یادداشتی نیست'));
                }
                return ListView.builder(
                  itemCount: entries.length,
                  itemBuilder: (_, i) {
                    final e = entries[i];
                    final moodIcon = switch (e.mood) {
                      Mood.happy => '😊',
                      Mood.neutral => '😐',
                      Mood.sad => '😢',
                    };
                    return ListTile(
                      leading: Text(moodIcon,
                          style: const TextStyle(fontSize: 24)),
                      title: Text(e.title,
                          style: TextStyle(fontSize: fontSize.toDouble())),
                      subtitle: Text(e.body,
                          maxLines: 1, overflow: TextOverflow.ellipsis),
                      trailing: IconButton(
                        icon: const Icon(Icons.delete,
                            color: Colors.red),
                        onPressed: () async {
                          await _journal.delete(e.id);
                          setState(() {});
                        },
                      ),
                    );
                  },
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addEntry,
        child: const Icon(Icons.add),
      ),
    );
  }
}

class SettingsPage extends StatefulWidget {
  final SettingsStorage settings;
  const SettingsPage({super.key, required this.settings});
  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  late bool _dark = widget.settings.darkMode;
  late int _fontSize = widget.settings.fontSize;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: ListView(
        children: [
          SwitchListTile(
            title: const Text('حالت تیره'),
            value: _dark,
            onChanged: (v) async {
              await widget.settings.setDarkMode(v);
              setState(() => _dark = v);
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
                await widget.settings.setFontSize(v.round());
                setState(() => _fontSize = v.round());
              },
            ),
          ),
        ],
      ),
    );
  }
}
