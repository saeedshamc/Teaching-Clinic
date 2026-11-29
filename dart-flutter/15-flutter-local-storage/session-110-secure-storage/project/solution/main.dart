import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class TokenManager {
  static const _storage = FlutterSecureStorage(
    aOptions: AndroidOptions(encryptedSharedPreferences: true),
  );
  static const _tokenKey = 'auth_token';
  static const _userKey = 'user_name';
  static const _expiryKey = 'token_expiry';

  static Future<void> saveSession(
      String token, String username, Duration ttl) async {
    await _storage.write(key: _tokenKey, value: token);
    await _storage.write(key: _userKey, value: username);
    await _storage.write(
        key: _expiryKey, value: DateTime.now().add(ttl).toIso8601String());
  }

  static Future<String?> getToken() async {
    final token = await _storage.read(key: _tokenKey);
    final expiry = await _storage.read(key: _expiryKey);
    if (token == null || expiry == null) return null;
    if (DateTime.now().isAfter(DateTime.parse(expiry))) {
      await logout();
      return null;
    }
    return token;
  }

  static Future<String?> getUsername() => _storage.read(key: _userKey);

  static Future<bool> isLoggedIn() async => await getToken() != null;

  static Future<void> logout() async {
    await _storage.delete(key: _tokenKey);
    await _storage.delete(key: _userKey);
    await _storage.delete(key: _expiryKey);
  }
}

void main() => runApp(const AuthFlowApp());

class AuthFlowApp extends StatelessWidget {
  const AuthFlowApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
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
    TokenManager.isLoggedIn().then((v) {
      if (mounted) setState(() => _loggedIn = v);
    });
  }

  void _onLogin() => setState(() => _loggedIn = true);
  Future<void> _onLogout() async {
    await TokenManager.logout();
    setState(() => _loggedIn = false);
  }

  @override
  Widget build(BuildContext context) {
    if (_loggedIn == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    return _loggedIn! ? HomePage(onLogout: _onLogout) : LoginPage(onLogin: _onLogin);
  }
}

class LoginPage extends StatefulWidget {
  final VoidCallback onLogin;
  const LoginPage({super.key, required this.onLogin});
  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final _userCtrl = TextEditingController();
  final _passCtrl = TextEditingController();

  @override
  void dispose() {
    _userCtrl.dispose();
    _passCtrl.dispose();
    super.dispose();
  }

  Future<void> _login() async {
    if (_userCtrl.text.isEmpty || _passCtrl.text.isEmpty) return;
    // در اپ واقعی: API call → token واقعی
    final token =
        'tok_${_userCtrl.text}_${DateTime.now().millisecondsSinceEpoch}';
    await TokenManager.saveSession(
        token, _userCtrl.text, const Duration(hours: 24));
    widget.onLogin();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Login')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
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
  String? _username;
  String? _token;

  @override
  void initState() {
    super.initState();
    TokenManager.getUsername().then((v) => setState(() => _username = v));
    TokenManager.getToken().then((v) => setState(() => _token = v));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('خوش آمدید، $_username',
                style: const TextStyle(fontSize: 22)),
            const SizedBox(height: 8),
            Text('Token: ${_token?.substring(0, _token!.length.clamp(0, 25))}...',
                style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
            const SizedBox(height: 24),
            FilledButton.tonalIcon(
              onPressed: widget.onLogout,
              icon: const Icon(Icons.logout),
              label: const Text('Logout'),
            ),
          ],
        ),
      ),
    );
  }
}
