# پاسخ تمرین‌های پروژه ۲

## آسان

### ۱. Speed/accuracy
```dart
Text('${pos.speed.toStringAsFixed(1)} m/s  ±${pos.accuracy.toStringAsFixed(0)}m')
```

### ۲. Center button
```dart
MapController _mapController = MapController();
_mapController.move(center, 15);
```

## متوسط

### ۳. Total distance
```dart
double total = 0;
for (int i = 1; i < _track.length; i++) {
  total += Geolocator.distanceBetween(
    _track[i-1].latitude, _track[i-1].longitude,
    _track[i].latitude, _track[i].longitude,
  );
}
```

### ۴. Waypoints
```dart
MarkerLayer(markers: _track.map((p) => Marker(
  point: p, width: 20, height: 20,
  child: const Icon(Icons.circle, size: 8),
)).toList())
```

## سخت

### ۵. Save tracks — از sqflite استفاده کنید (مشابه پروژه ۱۷).

### ۶. GeoJSON
```dart
final geojson = {
  'type': 'Feature',
  'geometry': {'type': 'LineString', 'coordinates': _track.map((p) => [p.longitude, p.latitude]).toList()},
};
```
