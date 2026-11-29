import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const ClinicFinderApp());

class ClinicFinderApp extends StatelessWidget {
  const ClinicFinderApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const FinderPage(),
      );
}

class FinderPage extends StatefulWidget {
  const FinderPage({super.key});
  @override
  State<FinderPage> createState() => _FinderPageState();
}

class _FinderPageState extends State<FinderPage> {
  GoogleMapController? _mapController;
  Position? _position;
  String _status = 'Requesting permissions...';

  static const _clinics = [
    {'name': 'Clinic A', 'lat': 35.6892, 'lng': 51.3890},
    {'name': 'Clinic B', 'lat': 35.7000, 'lng': 51.4000},
    {'name': 'Clinic C', 'lat': 35.7100, 'lng': 51.4100},
    {'name': 'Clinic D', 'lat': 35.7200, 'lng': 51.4200},
  ];

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    // Request permissions
    await Permission.location.request();
    await Permission.camera.request();

    try {
      final pos = await Geolocator.getCurrentPosition();
      if (mounted) {
        setState(() {
          _position = pos;
          _status = 'Ready';
        });
      }
    } catch (e) {
      if (mounted) setState(() => _status = 'Location error: $e');
    }
  }

  void _goToMyLocation() {
    if (_position != null && _mapController != null) {
      _mapController!.animateCamera(
        CameraUpdate.newLatLng(
          LatLng(_position!.latitude, _position!.longitude),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final center = _position != null
        ? LatLng(_position!.latitude, _position!.longitude)
        : const LatLng(35.6892, 51.3890); // Tehran default

    return Scaffold(
      appBar: AppBar(title: const Text('Clinic Finder')),
      body: Stack(
        children: [
          GoogleMap(
            initialCameraPosition: CameraPosition(target: center, zoom: 12),
            onMapCreated: (controller) => _mapController = controller,
            myLocationEnabled: true,
            myLocationButtonEnabled: false,
            markers: {
              ..._clinics.map((c) => Marker(
                    markerId: MarkerId(c['name'] as String),
                    position: LatLng(c['lat'] as double, c['lng'] as double),
                    infoWindow: InfoWindow(title: c['name'] as String),
                  )),
              if (_position != null)
                Marker(
                  markerId: const MarkerId('me'),
                  position: LatLng(
                      _position!.latitude, _position!.longitude),
                  infoWindow: const InfoWindow(title: 'You are here'),
                ),
            },
          ),
          Positioned(
            bottom: 16,
            right: 16,
            child: FloatingActionButton(
              onPressed: _goToMyLocation,
              child: const Icon(Icons.my_location),
            ),
          ),
          if (_status != 'Ready')
            Positioned(
              top: 16,
              left: 16,
              right: 16,
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(12),
                  child: Text(_status),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
