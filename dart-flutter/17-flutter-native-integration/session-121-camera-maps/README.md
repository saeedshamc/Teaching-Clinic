# جلسه ۱۲۱ — دوربین، نقشه و Permissions

## اهداف یادگیری
- `camera` package برای دسترسی به دوربین
- `image_picker` برای انتخاب از gallery
- `permission_handler` برای runtime permissions
- `geolocator` برای location
- `google_maps_flutter` برای نقشه (مقدماتی)

## پیش‌نیازها
- جلسه ۱۱۹ (Platform Channels)
- آشنایی با Android Manifest و iOS Info.plist

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Permissions در Flutter
از Android 6.0 و iOS، دسترسی به دوربین/location نیاز به **runtime permission** دارد — نه فقط manifest.

### permission_handler
```dart
import 'package:permission_handler/permission_handler.dart';

// Check status
var status = await Permission.camera.status;
print('Camera: $status'); // granted, denied, permanentlyDenied, restricted

// Request
if (status.isDenied) {
  status = await Permission.camera.request();
}

// Request multiple
final statuses = await [
  Permission.camera,
  Permission.location,
  Permission.photos,
].request();

// Open settings if permanently denied
if (status.isPermanentlyDenied) {
  await openAppSettings();
}
```

### Android Manifest
```xml
<manifest>
  <uses-permission android:name="android.permission.CAMERA"/>
  <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
  <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
  <uses-feature android:name="android.hardware.camera" android:required="false"/>
</manifest>
```

### iOS Info.plist
```xml
<key>NSCameraUsageDescription</key>
<string>برای گرفتن عکس نیاز به دسترسی دوربین داریم</string>
<key>NSLocationWhenInUseUsageDescription</key>
<string>برای نمایش موقعیت شما روی نقشه</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>برای انتخاب عکس از گالری</string>
```

### camera package
```dart
import 'package:camera/camera.dart';

// Get cameras
final cameras = await availableCameras();
final frontCamera = cameras.firstWhere(
  (c) => c.lensDirection == CameraLensDirection.front,
);

// Initialize controller
final controller = CameraController(
  frontCamera,
  ResolutionPreset.high,
  enableAudio: false,
);
await controller.initialize();

// Preview
CameraPreview(controller)

// Take picture
final image = await controller.takePicture();
print('Saved to: ${image.path}');

// Dispose
await controller.dispose();
```

### image_picker
```dart
final picker = ImagePicker();

// Gallery
final picked = await picker.pickImage(source: ImageSource.gallery);

// Camera
final picked = await picker.pickImage(source: ImageSource.camera);

// Multiple
final picked = await picker.pickMultiImage();

// Video
final video = await picker.pickVideo(source: ImageSource.gallery);
```

### geolocator
```dart
import 'package:geolocator/geolocator.dart';

// Check permission
var permission = await Geolocator.checkPermission();
if (permission == LocationPermission.denied) {
  permission = await Geolocator.requestPermission();
}

// Get position
final position = await Geolocator.getCurrentPosition();
print('Lat: ${position.latitude}, Lng: ${position.longitude}');

// Stream position
Geolocator.getPositionStream(
  locationSettings: const LocationSettings(
    accuracy: LocationAccuracy.high,
    distanceFilter: 10, // meters
  ),
).listen((pos) {
  print('Position: ${pos.latitude}, ${pos.longitude}');
});
```

### google_maps_flutter (مقدماتی)
```dart
GoogleMap(
  initialCameraPosition: CameraPosition(
    target: LatLng(35.6892, 51.3890), // Tehran
    zoom: 12,
  ),
  markers: {
    Marker(
      markerId: MarkerId('clinic'),
      position: LatLng(35.6892, 51.3890),
      infoWindow: InfoWindow(title: 'Clinic'),
    ),
  },
  myLocationEnabled: true,
  myLocationButtonEnabled: true,
)
```

## خطاهای رایج
- فراموش کردن runtime permission → `Permission denied` crash
- `availableCameras()` را قبل از permission صدا زدن → empty list
- `controller.dispose()` را فراموش کردن → camera resource leak
- `geolocator` روی emulator بدون GPS → `Location services disabled`

## کد این جلسه
`lib/main.dart` یک اپ با camera preview + location + permission requests می‌سازد.

## جمع‌بندی
- `permission_handler` برای runtime permissions
- `camera` برای live preview و capture
- `image_picker` برای simple image selection
- `geolocator` برای location
- `google_maps_flutter` برای نقشه

**جلسه بعد:** جلسه ۱۲۲ — ساخت پکیج و پلاگین.
