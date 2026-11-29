# پاسخ تمرین‌های جلسه ۱۲۱

## آسان

### ۱. Image picker
```dart
final picked = await ImagePicker().pickImage(source: ImageSource.gallery);
if (picked != null) {
  final bytes = await picked.readAsBytes();
  setState(() => _imageBytes = bytes);
}
// در UI:
Image.memory(_imageBytes!, height: 200)
```

### ۲. Photos permission
```dart
final status = await Permission.photos.request();
if (status.isGranted) {
  // Access photo library
}
```

## متوسط

### ۳. Google Maps
```dart
GoogleMap(
  initialCameraPosition: CameraPosition(
    target: LatLng(_position!.latitude, _position!.longitude),
    zoom: 15,
  ),
  myLocationEnabled: true,
)
```

### ۴. Position stream
```dart
Geolocator.getPositionStream(
  locationSettings: const LocationSettings(
    accuracy: LocationAccuracy.best,
    distanceFilter: 5,
  ),
).listen((pos) {
  setState(() => _position = pos);
});
```

## سخت

### ۵. Multiple markers
```dart
final clinics = [
  {'name': 'Clinic A', 'lat': 35.6892, 'lng': 51.3890},
  {'name': 'Clinic B', 'lat': 35.7000, 'lng': 51.4000},
  {'name': 'Clinic C', 'lat': 35.7100, 'lng': 51.4100},
];

markers: clinics.map((c) => Marker(
  markerId: MarkerId(c['name']),
  position: LatLng(c['lat'], c['lng']),
  infoWindow: InfoWindow(title: c['name']),
)).toSet(),
```

### ۶. Camera + Storage
```dart
final image = await _controller.takePicture();
final bytes = await File(image.path).readAsBytes();
final ref = FirebaseStorage.instance.ref('photos/${DateTime.now().millisecondsSinceEpoch}.jpg');
await ref.putData(bytes);
final url = await ref.getDownloadURL();
```

### ۷. Background location
```xml
<!-- AndroidManifest.xml -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION"/>
```
```dart
final status = await Permission.locationAlways.request();
if (status.isGranted) {
  // Background location service
}
```
