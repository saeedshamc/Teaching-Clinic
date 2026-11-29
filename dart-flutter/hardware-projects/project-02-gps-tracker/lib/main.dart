import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const GpsTrackerApp());

class GpsTrackerApp extends StatelessWidget {
  const GpsTrackerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'GPS Tracker',
      theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
      home: const TrackerPage(),
    );
  }
}

class TrackerPage extends StatefulWidget {
  const TrackerPage({super.key});

  @override
  State<TrackerPage> createState() => _TrackerPageState();
}

class _TrackerPageState extends State<TrackerPage> {
  Position? _position;
  bool _tracking = false;
  String _status = 'Ready';
  final List<LatLng> _track = [];

  Future<void> _startTracking() async {
    final status = await Permission.locationWhenInUse.request();
    if (!status.isGranted) {
      setState(() => _status = 'Location permission denied');
      return;
    }
    final serviceEnabled = await Geolocator.isLocationServiceEnabled();
    if (!serviceEnabled) {
      setState(() => _status = 'Location service disabled');
      return;
    }
    setState(() {
      _tracking = true;
      _status = 'Tracking...';
    });
    Geolocator.getPositionStream(
      locationSettings: const LocationSettings(
        accuracy: LocationAccuracy.high,
        distanceFilter: 5,
      ),
    ).listen((pos) {
      setState(() {
        _position = pos;
        _track.add(LatLng(pos.latitude, pos.longitude));
        _status =
            'Lat: ${pos.latitude.toStringAsFixed(5)}  Lng: ${pos.longitude.toStringAsFixed(5)}';
      });
    });
  }

  void _stopTracking() => setState(() {
        _tracking = false;
        _status = 'Stopped';
      });

  @override
  Widget build(BuildContext context) {
    final center = _position != null
        ? LatLng(_position!.latitude, _position!.longitude)
        : const LatLng(35.6892, 51.3890); // Tehran default

    return Scaffold(
      appBar: AppBar(title: const Text('GPS Tracker')),
      body: Column(
        children: [
          Expanded(
            child: FlutterMap(
              options: MapOptions(initialCenter: center, initialZoom: 15),
              children: [
                TileLayer(
                  urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                  userAgentPackageName: 'com.example.gps_tracker',
                ),
                MarkerLayer(
                  markers: [
                    Marker(
                      point: center,
                      width: 40,
                      height: 40,
                      child: const Icon(Icons.my_location, color: Colors.red, size: 40),
                    ),
                  ],
                ),
                if (_track.length > 1)
                  PolylineLayer(
                    polylines: [
                      Polyline(points: _track, strokeWidth: 4, color: Colors.blue),
                    ],
                  ),
              ],
            ),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(12),
            color: Colors.grey.shade200,
            child: Text(_status, textAlign: TextAlign.center),
          ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: _tracking
                  ? FilledButton.icon(
                      onPressed: _stopTracking,
                      icon: const Icon(Icons.stop),
                      label: const Text('Stop Tracking'),
                    )
                  : FilledButton.icon(
                      onPressed: _startTracking,
                      icon: const Icon(Icons.play_arrow),
                      label: const Text('Start Tracking'),
                    ),
            ),
          ),
        ],
      ),
    );
  }
}
