import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:nfc_manager/nfc_manager.dart';

void main() => runApp(const NfcToolApp());

class NfcToolApp extends StatelessWidget {
  const NfcToolApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'NFC Tool',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      home: const NfcPage(),
    );
  }
}

class NfcPage extends StatefulWidget {
  const NfcPage({super.key});

  @override
  State<NfcPage> createState() => _NfcPageState();
}

class _NfcPageState extends State<NfcPage> {
  bool _isAvailable = false;
  bool _isReading = false;
  String _tagInfo = 'Tap an NFC tag to read';

  @override
  void initState() {
    super.initState();
    _checkNfc();
  }

  Future<void> _checkNfc() async {
    final available = await NfcManager.instance.isAvailable();
    setState(() => _isAvailable = available);
  }

  Future<void> _readTag() async {
    if (!_isAvailable) return;
    setState(() {
      _isReading = true;
      _tagInfo = 'Hold device near tag...';
    });
    try {
      await NfcManager.instance.startSession(
        onDiscovered: (NfcTag tag) async {
          final id = tag.data['identifier'];
          setState(() {
            _tagInfo = id != null
                ? 'Tag ID: ${_bytesToHex(id)}'
                : 'Tag found (no ID)';
            _isReading = false;
          });
          await NfcManager.instance.stopSession();
        },
      );
    } on PlatformException catch (e) {
      setState(() {
        _tagInfo = 'Error: ${e.message}';
        _isReading = false;
      });
    }
  }

  String _bytesToHex(dynamic bytes) {
    if (bytes is Uint8List) {
      return bytes.map((b) => b.toRadixString(16).padLeft(2, '0')).join(':').toUpperCase();
    }
    return bytes.toString();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('NFC Tool')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              _isAvailable ? Icons.nfc : Icons.nfc_outlined,
              size: 80,
              color: _isAvailable ? Colors.green : Colors.grey,
            ),
            const SizedBox(height: 16),
            Text(
              _isAvailable ? 'NFC Available' : 'NFC Not Available',
              style: Theme.of(context).textTheme.titleLarge,
            ),
            const SizedBox(height: 24),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 32),
              child: Text(_tagInfo, textAlign: TextAlign.center),
            ),
            const SizedBox(height: 32),
            FilledButton.icon(
              onPressed: _isReading ? null : _readTag,
              icon: const Icon(Icons.nfc),
              label: Text(_isReading ? 'Reading...' : 'Read NFC Tag'),
            ),
          ],
        ),
      ),
    );
  }
}
