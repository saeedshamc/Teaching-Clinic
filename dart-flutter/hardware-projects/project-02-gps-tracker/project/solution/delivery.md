# پاسخ پروژهٔ Delivery Tracker

از `lib/main.dart` به‌عنوان پایه استفاده کنید:

```dart
// ذخیره track
await db.insert('tracks', {'points': jsonEncode(_track.map((p) => [p.latitude, p.longitude]).toList())});

// GeoJSON export
final geojson = jsonEncode({
  'type': 'FeatureCollection',
  'features': tracks.map((t) => ({
    'type': 'Feature',
    'geometry': {'type': 'LineString', 'coordinates': t.points},
  })).toList(),
});
```
