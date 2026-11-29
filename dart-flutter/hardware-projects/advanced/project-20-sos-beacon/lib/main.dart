import 'dart:io';
import 'package:flutter/material.dart';
import 'package:camera/camera.dart';
import 'package:record/record.dart';
import 'package:geolocator/geolocator.dart';
import 'package:torch_light/torch_light.dart';
import 'package:vibration/vibration.dart';
import 'package:permission_handler/permission_handler.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final cameras = await availableCameras();
  runApp(SosBeaconApp(cameras: cameras));
}

class SosBeaconApp extends StatelessWidget {
  final List<CameraDescription> cameras;
  const SosBeaconApp({super.key, required this.cameras});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SOS Beacon',
      theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
      home: SosPage(cameras: cameras),
    );
  }
}

class SosPage extends StatefulWidget {
  final List<CameraDescription> cameras;
  const SosPage({super.key, required this.cameras});

  @override
  State<SosPage> createState() => _SosPageState();
}

class _SosPageState extends State<SosPage> {
  CameraController? _camera;
  final AudioRecorder _recorder = AudioRecorder();
  bool _isSos = false;
  String _status = 'Ready';

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await Permission.camera.request();
    await Permission.microphone.request();
    await Permission.locationWhenInUse.request();
    if (widget.cameras.isNotEmpty) {
      _camera = CameraController(
        widget.cameras.first,
        ResolutionPreset.low,
        enableAudio: true,
      );
      await _camera!.initialize();
      if (mounted) setState(() {});
    }
  }

  Future<void> _activateSos() async {
    setState(() {
      _isSos = true;
      _status = 'SOS ACTIVE';
    });
    for (int i = 0; i < 3; i++) {
      await TorchLight.enableTorch();
      await Future.delayed(const Duration(milliseconds: 200));
      await TorchLight.disableTorch();
      await Future.delayed(const Duration(milliseconds: 200));
    }
    if (await Vibration.hasVibrator()) {
      Vibration.vibrate(duration: 1000);
    }
    final pos = await Geolocator.getCurrentPosition();
    setState(() => _status = 'SOS at ${pos.latitude}, ${pos.longitude}');
    final path =
        '${Directory.systemTemp.path}/sos_${DateTime.now().millisecondsSinceEpoch}.m4a';
    await _recorder.start(const RecordConfig(), path: path);
  }

  Future<void> _deactivateSos() async {
    await _recorder.stop();
    await TorchLight.disableTorch();
    setState(() {
      _isSos = false;
      _status = 'SOS Deactivated';
    });
  }

  @override
  void dispose() {
    _camera?.dispose();
    _recorder.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _isSos ? Colors.red.shade900 : null,
      appBar: AppBar(
        title: const Text('SOS Beacon'),
        backgroundColor: _isSos ? Colors.red : null,
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            if (_camera?.value.isInitialized == true)
              ClipRRect(
                borderRadius: BorderRadius.circular(16),
                child: SizedBox(
                  width: 200,
                  height: 200,
                  child: CameraPreview(_camera!),
                ),
              )
            else
              const Icon(Icons.videocam_off, size: 100),
            const SizedBox(height: 24),
            Text(
              _status,
              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 32),
            GestureDetector(
              onLongPress: _isSos ? _deactivateSos : _activateSos,
              child: Container(
                width: 120,
                height: 120,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: _isSos ? Colors.red : Colors.grey,
                ),
                child: const Icon(Icons.sos, size: 60, color: Colors.white),
              ),
            ),
            const SizedBox(height: 16),
            Text(_isSos ? 'Hold to deactivate' : 'Hold to activate SOS'),
          ],
        ),
      ),
    );
  }
}
