import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:firebase_storage/firebase_storage.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

void main() => runApp(const MediaApp());

class MediaApp extends StatelessWidget {
  const MediaApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.pink, useMaterial3: true),
        home: const MediaPage(),
      );
}

class MediaPage extends StatefulWidget {
  const MediaPage({super.key});
  @override
  State<MediaPage> createState() => _MediaPageState();
}

class _MediaPageState extends State<MediaPage> {
  final _storage = FirebaseStorage.instance;
  final _messaging = FirebaseMessaging.instance;
  final _picker = ImagePicker();

  String? _token;
  List<Reference> _files = [];
  bool _uploading = false;
  double _progress = 0;
  String? _lastUrl;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await _messaging.requestPermission();
    final token = await _messaging.getToken();
    await _loadFiles();
    if (mounted) setState(() => _token = token);

    FirebaseMessaging.onMessage.listen((msg) {
      if (mounted && msg.notification != null) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text('${msg.notification!.title}: ${msg.notification!.body}')));
      }
    });
  }

  Future<void> _loadFiles() async {
    try {
      final result = await _storage.ref('media/').listAll();
      if (mounted) setState(() => _files = result.items);
    } catch (_) {}
  }

  Future<void> _upload(ImageSource source) async {
    final picked = await _picker.pickImage(source: source, imageQuality: 80);
    if (picked == null) return;

    setState(() {
      _uploading = true;
      _progress = 0;
    });

    try {
      final bytes = await picked.readAsBytes();
      final name =
          'media/${DateTime.now().millisecondsSinceEpoch}.jpg';
      final ref = _storage.ref(name);
      final task = ref.putData(bytes,
          SettableMetadata(contentType: 'image/jpeg'));

      task.snapshotEvents.listen((e) {
        if (e.totalBytes > 0 && mounted) {
          setState(() => _progress = e.bytesTransferred / e.totalBytes);
        }
      });

      await task;
      final url = await ref.getDownloadURL();
      if (mounted) {
        setState(() {
          _lastUrl = url;
          _uploading = false;
        });
        _loadFiles();
      }
    } catch (e) {
      if (mounted) {
        setState(() => _uploading = false);
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Error: $e')));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Media + Push')),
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
                  SelectableText(_token ?? '...',
                      style: const TextStyle(
                          fontFamily: 'monospace', fontSize: 10)),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: FilledButton.icon(
                  onPressed:
                      _uploading ? null : () => _upload(ImageSource.camera),
                  icon: const Icon(Icons.camera_alt),
                  label: const Text('Camera'),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: FilledButton.icon(
                  onPressed:
                      _uploading ? null : () => _upload(ImageSource.gallery),
                  icon: const Icon(Icons.photo_library),
                  label: const Text('Gallery'),
                ),
              ),
            ],
          ),
          if (_uploading) ...[
            const SizedBox(height: 8),
            LinearProgressIndicator(value: _progress),
            Text('${(_progress * 100).toStringAsFixed(0)}%'),
          ],
          if (_lastUrl != null)
            Card(
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Last upload URL:',
                        style: TextStyle(fontWeight: FontWeight.bold)),
                    SelectableText(_lastUrl!,
                        style: const TextStyle(
                            fontFamily: 'monospace', fontSize: 10)),
                  ],
                ),
              ),
            ),
          const SizedBox(height: 16),
          const Text('Files',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ..._files.map((f) => ListTile(
                dense: true,
                leading: const Icon(Icons.insert_drive_file),
                title: Text(f.name),
                trailing: IconButton(
                  icon: const Icon(Icons.delete, color: Colors.red),
                  onPressed: () async {
                    await f.delete();
                    _loadFiles();
                  },
                ),
              )),
        ],
      ),
    );
  }
}
