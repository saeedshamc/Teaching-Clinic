import 'dart:io';

import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:image_picker/image_picker.dart';
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const FieldReportApp());

class FieldReportApp extends StatelessWidget {
  const FieldReportApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Field Report',
      theme: ThemeData(colorSchemeSeed: Colors.brown, useMaterial3: true),
      home: const ReportListPage(),
    );
  }
}

class FieldReport {
  final String id;
  final String note;
  final String? photoPath;
  final double latitude;
  final double longitude;
  final DateTime createdAt;

  FieldReport({
    required this.id,
    required this.note,
    this.photoPath,
    required this.latitude,
    required this.longitude,
    required this.createdAt,
  });
}

class ReportListPage extends StatefulWidget {
  const ReportListPage({super.key});

  @override
  State<ReportListPage> createState() => _ReportListPageState();
}

class _ReportListPageState extends State<ReportListPage> {
  final List<FieldReport> _reports = [];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Field Reports')),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () async {
          final report = await Navigator.push<FieldReport>(
            context,
            MaterialPageRoute(builder: (_) => const NewReportPage()),
          );
          if (report != null) {
            setState(() => _reports.insert(0, report));
          }
        },
        icon: const Icon(Icons.add),
        label: const Text('New Report'),
      ),
      body: _reports.isEmpty
          ? const Center(child: Text('No reports yet'))
          : ListView.builder(
              itemCount: _reports.length,
              itemBuilder: (context, i) {
                final r = _reports[i];
                return Card(
                  margin: const EdgeInsets.symmetric(
                      horizontal: 12, vertical: 6),
                  child: ListTile(
                    leading: r.photoPath != null
                        ? ClipRRect(
                            borderRadius: BorderRadius.circular(8),
                            child: Image.file(
                              File(r.photoPath!),
                              width: 50,
                              height: 50,
                              fit: BoxFit.cover,
                            ),
                          )
                        : const Icon(Icons.image_not_supported),
                    title: Text(r.note,
                        maxLines: 1, overflow: TextOverflow.ellipsis),
                    subtitle: Text(
                      '${r.latitude.toStringAsFixed(4)}, '
                      '${r.longitude.toStringAsFixed(4)}',
                    ),
                    trailing: Text(
                      '${r.createdAt.hour}:${r.createdAt.minute.toString().padLeft(2, '0')}',
                      style: const TextStyle(fontSize: 12),
                    ),
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => ReportDetailPage(report: r),
                        ),
                      );
                    },
                  ),
                );
              },
            ),
    );
  }
}

class NewReportPage extends StatefulWidget {
  const NewReportPage({super.key});

  @override
  State<NewReportPage> createState() => _NewReportPageState();
}

class _NewReportPageState extends State<NewReportPage> {
  final _noteCtrl = TextEditingController();
  String? _photoPath;
  Position? _position;
  String _status = 'Requesting permissions...';

  @override
  void initState() {
    super.initState();
    _init();
  }

  Future<void> _init() async {
    await Permission.camera.request();
    await Permission.location.request();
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

  Future<void> _takePhoto() async {
    final picked = await ImagePicker().pickImage(
      source: ImageSource.camera,
      imageQuality: 80,
    );
    if (picked != null && mounted) {
      setState(() => _photoPath = picked.path);
    }
  }

  Future<void> _pickFromGallery() async {
    final picked = await ImagePicker().pickImage(
      source: ImageSource.gallery,
      imageQuality: 80,
    );
    if (picked != null && mounted) {
      setState(() => _photoPath = picked.path);
    }
  }

  void _save() {
    if (_noteCtrl.text.trim().isEmpty || _position == null) return;
    final report = FieldReport(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      note: _noteCtrl.text.trim(),
      photoPath: _photoPath,
      latitude: _position!.latitude,
      longitude: _position!.longitude,
      createdAt: DateTime.now(),
    );
    Navigator.pop(context, report);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('New Report')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          TextField(
            controller: _noteCtrl,
            decoration: const InputDecoration(
              labelText: 'Note',
              border: OutlineInputBorder(),
            ),
            maxLines: 3,
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: _takePhoto,
                  icon: const Icon(Icons.camera_alt),
                  label: const Text('Camera'),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: _pickFromGallery,
                  icon: const Icon(Icons.photo_library),
                  label: const Text('Gallery'),
                ),
              ),
            ],
          ),
          if (_photoPath != null) ...[
            const SizedBox(height: 12),
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.file(
                File(_photoPath!),
                height: 200,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          ],
          const SizedBox(height: 12),
          Card(
            child: ListTile(
              leading: const Icon(Icons.location_on),
              title: const Text('Location'),
              subtitle: _position != null
                  ? Text(
                      '${_position!.latitude.toStringAsFixed(5)}, '
                      '${_position!.longitude.toStringAsFixed(5)}')
                  : Text(_status),
            ),
          ),
          const SizedBox(height: 16),
          FilledButton(
            onPressed: _position != null ? _save : null,
            child: const Text('Save Report'),
          ),
        ],
      ),
    );
  }
}

class ReportDetailPage extends StatelessWidget {
  final FieldReport report;
  const ReportDetailPage({super.key, required this.report});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Report Detail')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (report.photoPath != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.file(
                File(report.photoPath!),
                height: 250,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          const SizedBox(height: 12),
          Text(report.note,
              style: const TextStyle(fontSize: 16)),
          const SizedBox(height: 12),
          Card(
            child: ListTile(
              leading: const Icon(Icons.location_on),
              title: const Text('Location'),
              subtitle: Text(
                '${report.latitude.toStringAsFixed(6)}, '
                '${report.longitude.toStringAsFixed(6)}',
              ),
            ),
          ),
          const SizedBox(height: 12),
          SizedBox(
            height: 200,
            child: GoogleMap(
              initialCameraPosition: CameraPosition(
                target:
                    LatLng(report.latitude, report.longitude),
                zoom: 15,
              ),
              markers: {
                Marker(
                  markerId: const MarkerId('report'),
                  position:
                      LatLng(report.latitude, report.longitude),
                  infoWindow: InfoWindow(title: report.note),
                ),
              },
            ),
          ),
        ],
      ),
    );
  }
}
