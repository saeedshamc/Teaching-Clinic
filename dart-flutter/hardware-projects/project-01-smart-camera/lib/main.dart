import 'dart:io';
import 'package:camera/camera.dart';
import 'package:flutter/material.dart';
import 'package:permission_handler/permission_handler.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final cameras = await availableCameras();
  runApp(SmartCameraApp(cameras: cameras));
}

class SmartCameraApp extends StatelessWidget {
  final List<CameraDescription> cameras;
  const SmartCameraApp({super.key, required this.cameras});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Smart Camera',
      theme: ThemeData(colorSchemeSeed: Colors.blueGrey, useMaterial3: true),
      home: CameraHomePage(cameras: cameras),
    );
  }
}

class CameraHomePage extends StatefulWidget {
  final List<CameraDescription> cameras;
  const CameraHomePage({super.key, required this.cameras});

  @override
  State<CameraHomePage> createState() => _CameraHomePageState();
}

class _CameraHomePageState extends State<CameraHomePage> {
  CameraController? _controller;
  bool _isInitialized = false;
  bool _isRecording = false;
  String? _lastPhoto;
  int _cameraIndex = 0;

  @override
  void initState() {
    super.initState();
    _initCamera();
  }

  Future<void> _initCamera() async {
    final status = await Permission.camera.request();
    if (!status.isGranted || widget.cameras.isEmpty) {
      setState(() {});
      return;
    }
    final camera = widget.cameras[_cameraIndex % widget.cameras.length];
    _controller = CameraController(
      camera,
      ResolutionPreset.high,
      enableAudio: true,
    );
    await _controller!.initialize();
    if (mounted) setState(() => _isInitialized = true);
  }

  Future<void> _switchCamera() async {
    if (widget.cameras.length < 2) return;
    await _controller?.dispose();
    _cameraIndex = (_cameraIndex + 1) % widget.cameras.length;
    await _initCamera();
  }

  Future<void> _takePhoto() async {
    if (_controller == null || !_controller!.value.isInitialized) return;
    final file = await _controller!.takePicture();
    setState(() => _lastPhoto = file.path);
  }

  Future<void> _toggleRecording() async {
    if (_controller == null) return;
    if (_isRecording) {
      final file = await _controller!.stopVideoRecording();
      setState(() {
        _isRecording = false;
        _lastPhoto = file.path;
      });
    } else {
      await _controller!.startVideoRecording();
      setState(() => _isRecording = true);
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Smart Camera')),
      body: Column(
        children: [
          Expanded(
            child: _isInitialized && _controller != null
                ? CameraPreview(_controller!)
                : const Center(child: CircularProgressIndicator()),
          ),
          if (_lastPhoto != null)
            Padding(
              padding: const EdgeInsets.all(8),
              child: Text('Last capture: ${File(_lastPhoto!).path.split('/').last}'),
            ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  IconButton(
                    icon: const Icon(Icons.cameraswitch, size: 32),
                    onPressed: _switchCamera,
                  ),
                  FloatingActionButton(
                    onPressed: _isRecording ? _toggleRecording : _takePhoto,
                    backgroundColor: _isRecording ? Colors.red : Colors.blue,
                    child: Icon(_isRecording ? Icons.stop : Icons.camera),
                  ),
                  IconButton(
                    icon: Icon(
                      _isRecording ? Icons.videocam : Icons.fiber_manual_record,
                      size: 32,
                    ),
                    onPressed: _toggleRecording,
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
