# پاسخ تمرین‌های پروژه ۱۳

## آسان

### ۱. Pinch-to-zoom
```dart
GestureDetector(
  onScaleUpdate: (d) => _controller.setZoomLevel(_zoom * d.scale),
  child: CameraPreview(_controller),
)
```

### ۲. Tap-to-focus
```dart
onTapUp: (d) {
  final point = Offset(d.localPosition.dx / size.width, d.localPosition.dy / size.height);
  _controller.setFocusPoint(point);
  _controller.setExposurePoint(point);
}
```

## متوسط

### ۳. EV slider
```dart
Slider(
  value: _exposure,
  min: _controller.value.minExposureOffset,
  max: _controller.value.maxExposureOffset,
  onChanged: (v) => _controller.setExposureOffset(v),
)
```

### ۴. Filters
```dart
final filters = [
  const ColorFilter.matrix([...identity...]),
  const ColorFilter.matrix([...grayscale...]),
  const ColorFilter.matrix([...sepia...]),
];
ColorFiltered(colorFilter: filters[_filterIndex], child: preview)
```

## سخت

### ۵. Burst
```dart
for (int i = 0; i < 10; i++) {
  await _controller.takePicture();
  await Future.delayed(const Duration(milliseconds: 200));
}
```

### ۶. EXIF
```dart
final exif = await Exif.fromPath(path);
print(exif['EXIF ISO']?);
```
