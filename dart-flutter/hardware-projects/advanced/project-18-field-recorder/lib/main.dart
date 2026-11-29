import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:record/record.dart';
import 'package:geolocator/geolocator.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const FieldRecorderApp());

class FieldRecorderApp extends StatelessWidget {
  const FieldRecorderApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Field Recorder',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const RecorderPage(),
    );
  }
}

class RecorderPage extends StatefulWidget {
  const RecorderPage({super.key});

  @override
  State<RecorderPage> createState() => _RecorderPageState();
}

class _RecorderPageState extends State<RecorderPage> {
  final AudioRecorder _recorder = AudioRecorder();
  bool _isRecording = false;
  double _dbLevel = 0;
  Position? _position;
  StreamSubscription<Amplitude>? _amplitudeSub;

  @override
  void initState() {
    super.initState();
    _initLocation();
  }

  Future<void> _initLocation() async {
    await Permission.locationWhenInUse.request();
    _position = await Geolocator.getCurrentPosition();
  }

  Future<void> _startRecording() async {
    await Permission.microphone.request();
    final path = '${Directory.systemTemp.path}/field_${DateTime.now().millisecondsSinceEpoch}.m4a';
    await _recorder.start(const RecordConfig(), path: path);
    _amplitudeSub = _recorder
        .onAmplitudeChanged(const Duration(milliseconds: 200))
        .listen((amp) {
      final db = amp.current.clamp(-60, 0).toDouble();
      setState(() => _dbLevel = db);
    });
    setState(() => _isRecording = true);
  }

  Future<void> _stopRecording() async {
    await _recorder.stop();
    await _amplitudeSub?.cancel();
    setState(() => _isRecording = false);
  }

  @override
  void dispose() {
    _recorder.dispose();
    _amplitudeSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Field Recorder')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            SizedBox(
              width: 200,
              height: 20,
              child: LinearProgressIndicator(
                value: ((_dbLevel + 60) / 60).clamp(0, 1),
                backgroundColor: Colors.grey.shade300,
                valueColor: AlwaysStoppedAnimation(
                  _dbLevel > -20
                      ? Colors.red
                      : _dbLevel > -40
                          ? Colors.orange
                          : Colors.green,
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text('${_dbLevel.toStringAsFixed(1)} dB'),
            const SizedBox(height: 24),
            if (_position != null)
              Text(
                  'Location: ${_position!.latitude.toStringAsFixed(4)}, ${_position!.longitude.toStringAsFixed(4)}'),
            const SizedBox(height: 32),
            FloatingActionButton.large(
              onPressed: _isRecording ? _stopRecording : _startRecording,
              backgroundColor: _isRecording ? Colors.red : Colors.teal,
              child: Icon(_isRecording ? Icons.stop : Icons.mic),
            ),
          ],
        ),
      ),
    );
  }
}
