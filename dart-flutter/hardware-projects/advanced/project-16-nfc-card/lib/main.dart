import 'package:flutter/material.dart';
import 'package:nfc_manager/nfc_manager.dart';
import 'package:qr_flutter/qr_flutter.dart';

void main() => runApp(const NfcCardApp());

class NfcCardApp extends StatelessWidget {
  const NfcCardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'NFC Business Card',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const CardPage(),
    );
  }
}

class CardPage extends StatefulWidget {
  const CardPage({super.key});

  @override
  State<CardPage> createState() => _CardPageState();
}

class _CardPageState extends State<CardPage> {
  bool _isAvailable = false;
  bool _isWriting = false;
  final String _cardData = 'https://example.com/profile';

  @override
  void initState() {
    super.initState();
    _checkNfc();
  }

  Future<void> _checkNfc() async {
    final available = await NfcManager.instance.isAvailable();
    setState(() => _isAvailable = available);
  }

  Future<void> _writeToNfc() async {
    if (!_isAvailable) return;
    setState(() => _isWriting = true);
    try {
      await NfcManager.instance.startSession(
        onDiscovered: (NfcTag tag) async {
          final ndef = Ndef.from(tag);
          if (ndef == null || !ndef.isWritable) {
            setState(() => _isWriting = false);
            await NfcManager.instance.stopSession(errorMessage: 'Tag not writable');
            return;
          }
          final message = NdefMessage([NdefRecord.createUri(Uri.parse(_cardData))]);
          await ndef.write(message);
          setState(() => _isWriting = false);
          await NfcManager.instance.stopSession();
          if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Card written to NFC tag!')),
            );
          }
        },
      );
    } catch (e) {
      setState(() => _isWriting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('NFC Business Card')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Card(
              elevation: 8,
              child: Container(
                width: 320,
                height: 200,
                padding: const EdgeInsets.all(20),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('John Doe',
                        style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                    const Text('Software Engineer', style: TextStyle(color: Colors.grey)),
                    const Spacer(),
                    const Text('john@example.com', style: TextStyle(fontSize: 12)),
                    const Text('+1 234 567 8900', style: TextStyle(fontSize: 12)),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            QrImageView(data: _cardData, size: 150),
            const SizedBox(height: 16),
            Text('NFC: ${_isAvailable ? 'Available' : 'Not Available'}'),
            const SizedBox(height: 16),
            FilledButton.icon(
              onPressed: _isWriting ? null : _writeToNfc,
              icon: const Icon(Icons.nfc),
              label: Text(_isWriting ? 'Writing...' : 'Write to NFC Tag'),
            ),
          ],
        ),
      ),
    );
  }
}
