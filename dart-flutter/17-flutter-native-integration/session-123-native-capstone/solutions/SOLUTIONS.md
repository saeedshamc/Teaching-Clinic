# پاسخ تمرین‌های جلسه ۱۲۳

## آسان

### ۱. uuid
```dart
import 'package:uuid/uuid.dart';
final report = FieldReport(
  id: const Uuid().v4(),
  // ...
);
```

### ۲. Full datetime
```dart
Text(
  '${report.createdAt.year}-${report.createdAt.month.toString().padLeft(2,'0')}-'
  '${report.createdAt.day.toString().padLeft(2,'0')} '
  '${report.createdAt.hour}:${report.createdAt.minute}',
)
```

## متوسط

### ۳. shared_preferences persistence
```dart
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

// Save
final prefs = await SharedPreferences.getInstance();
final list = _reports.map((r) => {
  'id': r.id, 'note': r.note, 'photoPath': r.photoPath,
  'lat': r.latitude, 'lng': r.longitude,
  'createdAt': r.createdAt.toIso8601String(),
}).toList();
await prefs.setString('reports', jsonEncode(list));

// Load
final data = prefs.getString('reports');
if (data != null) {
  final list = jsonDecode(data) as List;
  _reports = list.map((m) => FieldReport(
    id: m['id'], note: m['note'], photoPath: m['photoPath'],
    latitude: m['lat'], longitude: m['lng'],
    createdAt: DateTime.parse(m['createdAt']),
  )).toList();
}
```

### ۴. Live location
```dart
Geolocator.getPositionStream(
  locationSettings: const LocationSettings(
    accuracy: LocationAccuracy.high,
    distanceFilter: 5,
  ),
).listen((pos) {
  if (mounted) setState(() => _position = pos);
});
```

## سخت

### ۵. Camera preview
```dart
final cameras = await availableCameras();
_controller = CameraController(cameras.first, ResolutionPreset.medium);
await _controller!.initialize();
// در build:
CameraPreview(_controller!)
// Capture:
final image = await _controller!.takePicture();
setState(() => _photoPath = image.path);
```

### ۶. Custom MethodChannel
```dart
// Flutter side
static const _channel = MethodChannel('com.example/battery');
final level = await _channel.invokeMethod<int>('getBatteryLevel');

// Kotlin side
"getBatteryLevel" -> {
  val iFilter = IntentFilter(Intent.ACTION_BATTERY_CHANGED)
  val batteryStatus = context.registerReceiver(null, iFilter)
  val level = batteryStatus?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
  val scale = batteryStatus?.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
  result.success(if (level >= 0 && scale > 0) level * 100 / scale else -1)
}
```

### ۷. All markers on one map
```dart
GoogleMap(
  initialCameraPosition: CameraPosition(
    target: LatLng(centerLat, centerLng),
    zoom: 10,
  ),
  markers: _reports.map((r) => Marker(
    markerId: MarkerId(r.id),
    position: LatLng(r.latitude, r.longitude),
    infoWindow: InfoWindow(title: r.note),
    onTap: () => Navigator.push(context, MaterialPageRoute(
      builder: (_) => ReportDetailPage(report: r))),
  )).toSet(),
)
```
