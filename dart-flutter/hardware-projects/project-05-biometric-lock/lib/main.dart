import 'package:flutter/material.dart';
import 'package:local_auth/local_auth.dart';

void main() => runApp(const BiometricLockApp());

class BiometricLockApp extends StatelessWidget {
  const BiometricLockApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Biometric Lock',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const LockPage(),
    );
  }
}

class LockPage extends StatefulWidget {
  const LockPage({super.key});

  @override
  State<LockPage> createState() => _LockPageState();
}

class _LockPageState extends State<LockPage> {
  final LocalAuthentication _auth = LocalAuthentication();
  bool _isAuthenticated = false;
  bool _canCheckBiometrics = false;
  String _status = 'Tap to authenticate';

  @override
  void initState() {
    super.initState();
    _checkBiometrics();
  }

  Future<void> _checkBiometrics() async {
    final canCheck = await _auth.canCheckBiometrics;
    final isDeviceSupported = await _auth.isDeviceSupported();
    setState(() => _canCheckBiometrics = canCheck || isDeviceSupported);
  }

  Future<void> _authenticate() async {
    try {
      final didAuthenticate = await _auth.authenticate(
        localizedReason: 'Authenticate to access app',
        options: const AuthenticationOptions(
          biometricOnly: false,
          stickyAuth: true,
        ),
      );
      setState(() {
        _isAuthenticated = didAuthenticate;
        _status = didAuthenticate ? 'Access granted' : 'Authentication failed';
      });
    } catch (e) {
      setState(() => _status = 'Error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Biometric Lock')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              _isAuthenticated ? Icons.lock_open : Icons.lock,
              size: 80,
              color: _isAuthenticated ? Colors.green : Colors.red,
            ),
            const SizedBox(height: 24),
            Text(
              _isAuthenticated ? 'Unlocked' : 'Locked',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
            const SizedBox(height: 8),
            Text(_status),
            const SizedBox(height: 32),
            if (!_isAuthenticated)
              FilledButton.icon(
                onPressed: _canCheckBiometrics ? _authenticate : null,
                icon: const Icon(Icons.fingerprint),
                label: const Text('Authenticate'),
              )
            else
              FilledButton.icon(
                onPressed: () => setState(() {
                  _isAuthenticated = false;
                  _status = 'Tap to authenticate';
                }),
                icon: const Icon(Icons.lock),
                label: const Text('Lock Again'),
              ),
          ],
        ),
      ),
    );
  }
}
