import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class TokenManager {
  static const _storage = FlutterSecureStorage(
    aOptions: AndroidOptions(encryptedSharedPreferences: true),
  );
  static const _key = 'auth_token';
  static const _userKey = 'user_name';

  static Future<void> saveSession(String token, String username) async {
    await _storage.write(key: _key, value: token);
    await _storage.write(key: _userKey, value: username);
  }

  static Future<String?> getToken() => _storage.read(key: _key);
  static Future<String?> getUsername() => _storage.read(key: _userKey);

  static Future<bool> isLoggedIn() async => await getToken() != null;

  static Future<void> logout() async {
    await _storage.delete(key: _key);
    await _storage.delete(key: _userKey);
  }
}

void main() => runApp(const SecureApp());

class SecureApp extends StatelessWidget {
  const SecureApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
        home: const AuthPage(),
      );
}

class AuthPage extends StatefulWidget {
  const AuthPage({super.key});
  @override
  State<AuthPage> createState() => _AuthPageState();
}

class _AuthPageState extends State<AuthPage> {
  final _userCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  bool _loggedIn = false;
  String? _username;
  String? _tokenPreview;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _checkSession();
  }

  @override
  void dispose() {
    _userCtrl.dispose();
    _passCtrl.dispose();
    super.dispose();
  }

  Future<void> _checkSession() async {
    final loggedIn = await TokenManager.isLoggedIn();
    final name = await TokenManager.getUsername();
    final token = await TokenManager.getToken();
    if (mounted) {
      setState(() {
        _loggedIn = loggedIn;
        _username = name;
        _tokenPreview = token != null && token.length > 20
            ? '${token.substring(0, 20)}...'
            : token;
        _loading = false;
      });
    }
  }

  Future<void> _login() async {
    if (_userCtrl.text.isEmpty || _passCtrl.text.isEmpty) return;
    // در اپ واقعی اینجا API call می‌زنید و token واقعی می‌گیرید
    final fakeToken =
        'token_${_userCtrl.text}_${DateTime.now().millisecondsSinceEpoch}';
    await TokenManager.saveSession(fakeToken, _userCtrl.text);
    await _checkSession();
  }

  Future<void> _logout() async {
    await TokenManager.logout();
    await _checkSession();
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    return Scaffold(
      appBar: AppBar(title: const Text('Secure Storage')),
      body: _loggedIn ? _buildLoggedIn() : _buildLogin(),
    );
  }

  Widget _buildLogin() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.lock, size: 80, color: Colors.grey),
          const SizedBox(height: 24),
          TextField(
            controller: _userCtrl,
            decoration: const InputDecoration(
                labelText: 'نام کاربری', border: OutlineInputBorder()),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _passCtrl,
            obscureText: true,
            decoration: const InputDecoration(
                labelText: 'رمز عبور', border: OutlineInputBorder()),
            onSubmitted: (_) => _login(),
          ),
          const SizedBox(height: 24),
          FilledButton(
            onPressed: _login,
            child: const Text('Login'),
          ),
        ],
      ),
    );
  }

  Widget _buildLoggedIn() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.check_circle, size: 80, color: Colors.green),
          const SizedBox(height: 16),
          Text('خوش آمدید، $_username',
              style: const TextStyle(fontSize: 20)),
          const SizedBox(height: 8),
          Text('Token: $_tokenPreview',
              style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
          const SizedBox(height: 24),
          FilledButton.tonalIcon(
            onPressed: _logout,
            icon: const Icon(Icons.logout),
            label: const Text('Logout'),
          ),
        ],
      ),
    );
  }
}
