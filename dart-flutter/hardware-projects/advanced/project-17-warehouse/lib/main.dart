import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:geolocator/geolocator.dart';
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart' as p;
import 'package:permission_handler/permission_handler.dart';

void main() => runApp(const WarehouseApp());

class WarehouseApp extends StatelessWidget {
  const WarehouseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Warehouse Scanner',
      theme: ThemeData(colorSchemeSeed: Colors.brown, useMaterial3: true),
      home: const ScannerPage(),
    );
  }
}

class ScanRecord {
  final int? id;
  final String barcode;
  final double lat;
  final double lng;
  final DateTime scannedAt;

  const ScanRecord({this.id, required this.barcode, required this.lat, required this.lng, required this.scannedAt});

  Map<String, dynamic> toMap() => {
        'id': id,
        'barcode': barcode,
        'lat': lat,
        'lng': lng,
        'scanned_at': scannedAt.toIso8601String(),
      };
}

class ScannerPage extends StatefulWidget {
  const ScannerPage({super.key});

  @override
  State<ScannerPage> createState() => _ScannerPageState();
}

class _ScannerPageState extends State<ScannerPage> {
  final MobileScannerController _scanner = MobileScannerController();
  Database? _db;
  final List<ScanRecord> _records = [];
  Position? _position;

  @override
  void initState() {
    super.initState();
    _initDb();
    _initLocation();
  }

  Future<void> _initDb() async {
    final dbPath = await getDatabasesPath();
    _db = await openDatabase(
      p.join(dbPath, 'warehouse.db'),
      version: 1,
      onCreate: (db, version) => db.execute('''
        CREATE TABLE scans(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          barcode TEXT,
          lat REAL,
          lng REAL,
          scanned_at TEXT
        )
      '''),
    );
    final rows = await _db!.query('scans', orderBy: 'scanned_at DESC', limit: 50);
    setState(() => _records.addAll(rows.map((r) => ScanRecord(
          id: r['id'] as int,
          barcode: r['barcode'] as String,
          lat: r['lat'] as double,
          lng: r['lng'] as double,
          scannedAt: DateTime.parse(r['scanned_at'] as String),
        ))));
  }

  Future<void> _initLocation() async {
    await Permission.locationWhenInUse.request();
    _position = await Geolocator.getCurrentPosition();
  }

  Future<void> _onDetect(BarcodeCapture capture) async {
    final barcode = capture.barcodes.firstOrNull?.rawValue;
    if (barcode == null || barcode.isEmpty) return;
    final record = ScanRecord(
      barcode: barcode,
      lat: _position?.latitude ?? 0,
      lng: _position?.longitude ?? 0,
      scannedAt: DateTime.now(),
    );
    await _db?.insert('scans', record.toMap());
    setState(() => _records.insert(0, record));
  }

  @override
  void dispose() {
    _scanner.dispose();
    _db?.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Warehouse Scanner')),
      body: Column(
        children: [
          SizedBox(height: 250, child: MobileScanner(controller: _scanner, onDetect: _onDetect)),
          Expanded(
            child: ListView.builder(
              itemCount: _records.length,
              itemBuilder: (context, i) {
                final r = _records[i];
                return ListTile(
                  leading: const Icon(Icons.qr_code),
                  title: Text(r.barcode),
                  subtitle: Text('${r.lat.toStringAsFixed(4)}, ${r.lng.toStringAsFixed(4)}'),
                  trailing: Text(r.scannedAt.toString().substring(11, 19)),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
