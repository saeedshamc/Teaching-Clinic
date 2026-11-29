import 'dart:math' as math;
import 'package:camera/camera.dart';
import 'package:flutter/material.dart';
import 'package:google_mlkit_pose_detection/google_mlkit_pose_detection.dart';
import 'package:permission_handler/permission_handler.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final cameras = await availableCameras();
  runApp(GymCoachApp(cameras: cameras));
}

class GymCoachApp extends StatelessWidget {
  final List<CameraDescription> cameras;
  const GymCoachApp({super.key, required this.cameras});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Gym Coach',
      theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
      home: CoachPage(cameras: cameras),
    );
  }
}

class CoachPage extends StatefulWidget {
  final List<CameraDescription> cameras;
  const CoachPage({super.key, required this.cameras});

  @override
  State<CoachPage> createState() => _CoachPageState();
}

class _CoachPageState extends State<CoachPage> {
  CameraController? _camera;
  final PoseDetector _detector = PoseDetector(
    options: PoseDetectorOptions(model: PoseDetectionModel.base),
  );
  bool _processing = false;
  int _reps = 0;
  String _feedback = 'Stand in front of camera';
  bool _wasDown = false;

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await Permission.camera.request();
    if (widget.cameras.isEmpty) return;
    _camera = CameraController(
      widget.cameras.first,
      ResolutionPreset.medium,
      enableAudio: false,
    );
    await _camera!.initialize();
    await _camera!.startImageStream(_onFrame);
    if (mounted) setState(() {});
  }

  Future<void> _onFrame(CameraImage image) async {
    if (_processing || image.planes.isEmpty) return;
    _processing = true;
    try {
      final input = _toInputImage(image);
      final poses = await _detector.processImage(input);
      if (poses.isNotEmpty) _countReps(poses.first);
    } finally {
      _processing = false;
    }
  }

  InputImage _toInputImage(CameraImage image) {
    final plane = image.planes.first;
    return InputImage.fromBytes(
      bytes: plane.bytes,
      metadata: InputImageMetadata(
        size: Size(image.width.toDouble(), image.height.toDouble()),
        rotation: InputImageRotation.rotation0deg,
        format: InputImageFormat.nv21,
        bytesPerRow: plane.bytesPerRow,
      ),
    );
  }

  void _countReps(Pose pose) {
    final lShoulder = pose.landmarks[PoseLandmarkType.leftShoulder];
    final rShoulder = pose.landmarks[PoseLandmarkType.rightShoulder];
    final lHip = pose.landmarks[PoseLandmarkType.leftHip];
    final rHip = pose.landmarks[PoseLandmarkType.rightHip];
    if (lShoulder == null || rShoulder == null || lHip == null || rHip == null) return;

    final shoulderY = (lShoulder.y + rShoulder.y) / 2;
    final hipY = (lHip.y + rHip.y) / 2;
    final bodyLen = math.sqrt(math.pow(shoulderY - hipY, 2) + math.pow(lShoulder.x - lHip.x, 2));
    if (bodyLen < 10) return;

    final ratio = (hipY - shoulderY).abs() / bodyLen;
    final isSquat = ratio < 0.6;
    if (isSquat && !_wasDown) {
      _reps++;
      setState(() => _feedback = 'Good rep! $_reps total');
    } else if (!isSquat && _wasDown) {
      setState(() => _feedback = 'Stand up straight!');
    }
    _wasDown = isSquat;
  }

  @override
  void dispose() {
    _camera?.dispose();
    _detector.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Gym Coach — Squat Counter')),
      body: Column(
        children: [
          Expanded(
            child: _camera?.value.isInitialized == true
                ? CameraPreview(_camera!)
                : const Center(child: CircularProgressIndicator()),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            color: Colors.black87,
            child: Column(
              children: [
                Text('Reps: $_reps', style: const TextStyle(color: Colors.white, fontSize: 24)),
                Text(_feedback, style: const TextStyle(color: Colors.white70)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
