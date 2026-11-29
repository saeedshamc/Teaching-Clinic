import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:firebase_storage/firebase_storage.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

void main() => runApp(const StorageFcmApp());

class StorageFcmApp extends StatelessWidget {
  const StorageFcmApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
        home: const StoragePage(),
      );
}

class StoragePage extends StatefulWidget {
  const StoragePage({super.key});
  @override
  State<StoragePage> createState() => _StoragePageState();
}

class _StoragePageState extends State<StoragePage> {
  final _storage = FirebaseStorage.instance;
  final _messaging = FirebaseMessaging.instance;
  final _picker = ImagePicker();

  String? _fcmToken;
  String? _uploadedUrl;
  double _uploadProgress = 0;
  bool _uploading = false;
  List<String> _files = [];

  @override
  void initState() {
    super.initState();
    _initFcm();
    _loadFiles();
  }

  Future<void> _initFcm() async {
    await _messaging.requestPermission();
    final token = await _messaging.getToken();
    if (mounted) setState(() => _fcmToken = token);

    FirebaseMessaging.onMessage.listen((message) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text('Notification: ${message.notification?.title}')));
      }
    });
  }

  Future<void> _loadFiles() async {
    try {
      final result = await _storage.ref('uploads/').listAll();
      if (mounted) {
        setState(() => _files = result.items.map((i) => i.name).toList());
      }
    } catch (e) {
      debugPrint('List failed: $e');
    }
  }

  Future<void> _pickAndUpload() async {
    final picked = await _picker.pickImage(source: ImageSource.gallery);
    if (picked == null) return;

    setState(() {
      _uploading = true;
      _uploadProgress = 0;
    });

    try {
      final fileName =
          'uploads/${DateTime.now().millisecondsSinceEpoch}.jpg';
      final ref = _storage.ref(fileName);
      final bytes = await picked.readAsBytes();
      final task = ref.putData(bytes,
          SettableMetadata(contentType: 'image/jpeg'));

      task.snapshotEvents.listen((event) {
        if (event.totalBytes > 0 && mounted) {
          setState(() =>
              _uploadProgress = event.bytesTransferred / event.totalBytes);
        }
      });

      await task;
      final url = await ref.getDownloadURL();
      if (mounted) {
        setState(() {
          _uploadedUrl = url;
          _uploading = false;
        });
        _loadFiles();
      }
    } catch (e) {
      if (mounted) {
        setState(() {
          _uploading = false;
          ScaffoldMessenger.of(context)
              .showSnackBar(SnackBar(content: Text('Upload failed: $e')));
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Storage + FCM')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('FCM Token',
                      style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  SelectableText(
                    _fcmToken ?? 'در حال دریافت...',
                    style: const TextStyle(
                        fontFamily: 'monospace', fontSize: 11),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          FilledButton.icon(
            onPressed: _uploading ? null : _pickAndUpload,
            icon: const Icon(Icons.upload),
            label: Text(_uploading
                ? 'Uploading ${(_uploadProgress * 100).toStringAsFixed(0)}%'
                : 'Upload Image'),
          ),
          if (_uploading) ...[
            const SizedBox(height: 8),
            LinearProgressIndicator(value: _uploadProgress),
          ],
          if (_uploadedUrl != null) ...[
            const SizedBox(height: 12),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Download URL:',
                        style: TextStyle(fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    SelectableText(_uploadedUrl!,
                        style: const TextStyle(
                            fontFamily: 'monospace', fontSize: 11)),
                  ],
                ),
              ),
            ),
          ],
          const SizedBox(height: 16),
          const Text('Uploaded Files',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          ..._files.map((f) => ListTile(
                dense: true,
                leading: const Icon(Icons.image),
                title: Text(f),
                trailing: IconButton(
                  icon: const Icon(Icons.delete, color: Colors.red),
                  onPressed: () async {
                    await _storage.ref('uploads/$f').delete();
                    _loadFiles();
                  },
                ),
              )),
        ],
      ),
    );
  }
}
