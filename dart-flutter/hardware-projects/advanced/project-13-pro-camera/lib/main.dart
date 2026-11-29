import 'package:camera/camera.dart';
import 'package:flutter/material.dart';
import 'package:permission_handler/permission_handler.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final cameras = await availableCameras();
  runApp(ProCameraApp(cameras: cameras));
}

class ProCameraApp extends StatelessWidget {
  final List<CameraDescription> cameras;
  const ProCameraApp({super.key, required this.cameras});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Pro Camera',
      theme: ThemeData(colorSchemeSeed: Colors.black, useMaterial3: true),
      home: ProCameraPage(cameras: cameras),
    );
  }
}

class ProCameraPage extends StatefulWidget {
  final List<CameraDescription> cameras;
  const ProCameraPage({super.key, required this.cameras});

  @override
  State<ProCameraPage> createState() => _ProCameraPageState();
}

class _ProCameraPageState extends State<ProCameraPage> {
  CameraController? _controller;
  double _zoom = 1.0;
  double _minZoom = 1.0;
  double _maxZoom = 1.0;
  ExposureMode _exposureMode = ExposureMode.auto;
  FocusMode _focusMode = FocusMode.auto;
  int _filterIndex = 0;

  final List<({String name, Color color, double opacity})> _filters = [
    (name: 'Normal', color: Colors.white, opacity: 0.0),
    (name: 'Sepia', color: Colors.amber, opacity: 0.3),
    (name: 'B&W', color: Colors.grey, opacity: 0.8),
    (name: 'Cool', color: Colors.blue, opacity: 0.2),
    (name: 'Warm', color: Colors.orange, opacity: 0.2),
  ];

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await Permission.camera.request();
    if (widget.cameras.isEmpty) return;
    _controller = CameraController(
      widget.cameras.first,
      ResolutionPreset.high,
      enableAudio: true,
    );
    await _controller!.initialize();
    _minZoom = await _controller!.getMinZoomLevel();
    _maxZoom = await _controller!.getMaxZoomLevel();
    if (mounted) setState(() {});
  }

  Future<void> _setZoom(double value) async {
    await _controller?.setZoomLevel(value);
    setState(() => _zoom = value);
  }

  Future<void> _setExposure(ExposureMode mode) async {
    await _controller?.setExposureMode(mode);
    setState(() => _exposureMode = mode);
  }

  Future<void> _setFocus(FocusMode mode) async {
    await _controller?.setFocusMode(mode);
    setState(() => _focusMode = mode);
  }

  Future<void> _capture() async {
    if (_controller == null) return;
    await _controller!.takePicture();
    setState(() {});
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final filter = _filters[_filterIndex];
    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        title: const Text('Pro Camera'),
        backgroundColor: Colors.black,
        actions: [
          IconButton(
            icon: const Icon(Icons.tune),
            onPressed: () => _showControls(context),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: Stack(
              children: [
                if (_controller?.value.isInitialized == true)
                  ColorFiltered(
                    colorFilter: ColorFilter.mode(
                      filter.color.withValues(alpha: filter.opacity),
                      BlendMode.overlay,
                    ),
                    child: CameraPreview(_controller!),
                  )
                else
                  const Center(child: CircularProgressIndicator()),
                // Filter name overlay
                Positioned(
                  top: 16,
                  right: 16,
                  child: Chip(label: Text(filter.name)),
                ),
              ],
            ),
          ),
          // Zoom slider
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(
              children: [
                const Icon(Icons.zoom_out),
                Expanded(
                  child: Slider(
                    value: _zoom,
                    min: _minZoom,
                    max: _maxZoom,
                    onChanged: _setZoom,
                  ),
                ),
                const Icon(Icons.zoom_in),
                Text('${_zoom.toStringAsFixed(1)}x'),
              ],
            ),
          ),
          // Capture button
          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                IconButton(
                  icon: const Icon(Icons.filter, color: Colors.white),
                  onPressed: () => setState(() => _filterIndex = (_filterIndex + 1) % _filters.length),
                ),
                FloatingActionButton.large(
                  onPressed: _capture,
                  backgroundColor: Colors.white,
                  child: const Icon(Icons.camera, color: Colors.black),
                ),
                IconButton(
                  icon: const Icon(Icons.cameraswitch, color: Colors.white),
                  onPressed: () async {
                    await _controller?.dispose();
                    _controller = CameraController(
                      widget.cameras[1 % widget.cameras.length],
                      ResolutionPreset.high,
                    );
                    await _controller!.initialize();
                    setState(() {});
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  void _showControls(BuildContext context) {
    showModalBottomSheet(
      context: context,
      builder: (context) => Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('Exposure', style: TextStyle(fontWeight: FontWeight.bold)),
            Wrap(
              spacing: 8,
              children: ExposureMode.values.map((mode) => ChoiceChip(
                label: Text(mode.name),
                selected: _exposureMode == mode,
                onSelected: (_) => _setExposure(mode),
              )).toList(),
            ),
            const SizedBox(height: 16),
            const Text('Focus', style: TextStyle(fontWeight: FontWeight.bold)),
            Wrap(
              spacing: 8,
              children: FocusMode.values.map((mode) => ChoiceChip(
                label: Text(mode.name),
                selected: _focusMode == mode,
                onSelected: (_) => _setFocus(mode),
              )).toList(),
            ),
          ],
        ),
      ),
    );
  }
}
