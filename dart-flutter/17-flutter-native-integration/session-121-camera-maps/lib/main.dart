import 'package:camera/camera.dart';
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const CameraMapsApp());

class CameraMapsApp extends StatelessWidget {
  const CameraMapsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Camera & Maps',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const CameraPage(),
    );
  }
}

class CameraPage extends StatefulWidget {
  const CameraPage({super.key});

  @override
  State<CameraPage> createState() => _CameraPageState();
}

class _CameraPageState extends State<CameraPage> {
  CameraController? _controller;
  bool _cameraReady = false;
  Position? _position;
  String _status = 'Initializing...';

  @override
  void initState() {
    super.initState();
    _initCamera();
    _getLocation();
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  Future<void> _initCamera() async {
    try {
      // Request camera permission
      var status = await Permission.camera.status;
      if (status.isDenied) {
        status = await Permission.camera.request();
      }
      if (!status.isGranted) {
        setState(() => _status = 'Camera permission denied');
        return;
      }

      final cameras = await availableCameras();
      if (cameras.isEmpty) {
        setState(() => _status = 'No cameras found');
        return;
      }

      final back = cameras.firstWhere(
        (c) => c.lensDirection == CameraLensDirection.back,
        orElse: () => cameras.first,
      );

      _controller = CameraController(
        back,
        ResolutionPreset.medium,
        enableAudio: false,
      );
      await _controller!.initialize();

      if (mounted) {
        setState(() {
          _cameraReady = true;
          _status = 'Camera ready';
        });
      }
    } catch (e) {
      if (mounted) setState(() => _status = 'Camera error: $e');
    }
  }

  Future<void> _getLocation() async {
    try {
      var permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }
      if (permission == LocationPermission.denied) {
        setState(() => _status = 'Location permission denied');
        return;
      }

      final pos = await Geolocator.getCurrentPosition();
      if (mounted) setState(() => _position = pos);
    } catch (e) {
      debugPrint('Location error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Camera & Location')),
      body: Column(
        children: [
          // Camera preview
          Expanded(
            flex: 3,
            child: _cameraReady && _controller != null
                ? CameraPreview(_controller!)
                : Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.videocam_off, size: 48),
                        const SizedBox(height: 8),
                        Text(_status),
                      ],
                    ),
                  ),
          ),
          // Location info
          Expanded(
            flex: 1,
            child: Card(
              margin: const EdgeInsets.all(8),
              child: ListTile(
                leading: const Icon(Icons.location_on),
                title: const Text('Current Location'),
                subtitle: _position != null
                    ? Text(
                        '${_position!.latitude.toStringAsFixed(4)}, '
                        '${_position!.longitude.toStringAsFixed(4)}')
                    : const Text('Getting location...'),
                trailing: IconButton(
                  icon: const Icon(Icons.refresh),
                  onPressed: _getLocation,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
