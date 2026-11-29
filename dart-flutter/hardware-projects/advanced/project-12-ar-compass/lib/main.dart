import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:sensors_plus/sensors_plus.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const ArCompassApp());

class ArCompassApp extends StatelessWidget {
  const ArCompassApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AR Compass',
      theme: ThemeData(colorSchemeSeed: Colors.cyan, useMaterial3: true),
      home: const CompassPage(),
    );
  }
}

class CompassPage extends StatefulWidget {
  const CompassPage({super.key});

  @override
  State<CompassPage> createState() => _CompassPageState();
}

class _CompassPageState extends State<CompassPage> {
  double _heading = 0;
  Position? _position;
  StreamSubscription<MagnetometerEvent>? _magSub;
  MagnetometerEvent? _lastMag;

  @override
  void initState() {
    super.initState();
    _initSensors();
    _initLocation();
  }

  void _initSensors() {
    _magSub = magnetometerEventStream().listen((e) {
      _lastMag = e;
      _updateHeading();
    });
  }

  void _updateHeading() {
    final mag = _lastMag;
    if (mag == null) return;
    // Compute heading from magnetometer X/Y
    final rad = math.atan2(mag.y, mag.x);
    var deg = rad * 180 / math.pi;
    if (deg < 0) deg += 360;
    setState(() => _heading = deg);
  }

  Future<void> _initLocation() async {
    await Permission.locationWhenInUse.request();
    final pos = await Geolocator.getCurrentPosition();
    setState(() => _position = pos);
  }

  @override
  void dispose() {
    _magSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final center = _position != null
        ? LatLng(_position!.latitude, _position!.longitude)
        : const LatLng(35.6892, 51.3890);

    return Scaffold(
      appBar: AppBar(title: const Text('AR Compass Navigator')),
      body: Column(
        children: [
          // Compass dial
          SizedBox(
            height: 200,
            child: Center(
              child: Transform.rotate(
                angle: -_heading * math.pi / 180,
                child: Column(
                  children: [
                    const Text('N', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold)),
                    const Icon(Icons.navigation, size: 48, color: Colors.red),
                  ],
                ),
              ),
            ),
          ),
          Text('Heading: ${_heading.toStringAsFixed(1)}°'),
          const Divider(),
          // Mini map
          Expanded(
            child: FlutterMap(
              options: MapOptions(initialCenter: center, initialZoom: 15),
              children: [
                TileLayer(
                  urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                  userAgentPackageName: 'com.example.ar_compass',
                ),
                MarkerLayer(
                  markers: [
                    Marker(
                      point: center,
                      width: 40,
                      height: 40,
                      child: Transform.rotate(
                        angle: _heading * math.pi / 180,
                        child: const Icon(Icons.navigation, color: Colors.blue, size: 40),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
