# پروژه ۱۱ — Gym Coach (پیشرفته)

## اهداف یادگیری
- `camera` برای live preview
- `google_mlkit_pose_detection` برای تشخیص اسکلت بدن
- شمارش خودکار repetitions با landmark analysis
- بازخورد روی form (زاویه مفاصل)

## پیش‌نیازها
- projects ۱ و ۷ (camera + sensors)
- درک coordinates و angle math

## سخت‌افزار
- Camera + CPU/GPU برای ML inference

## تئوری
- `PoseDetector` از ML Kit اسکلتی با ۳۳ landmark برمی‌گرداند
- `PoseLandmarkType` : leftShoulder, leftElbow, leftWrist, leftHip, leftKnee, leftAnkle, ...
- `landmark.x/y/z` normalized coordinates (0-1)
- `PoseLandmarkType` در `pose.landmarks[PoseLandmarkType.leftElbow]`
- محاسبهٔ angle با `atan2` روی vectors

## نکات
- مدل pose detection روی دستگاه اجرا می‌شود (on-device)
- FPS پایین روی دستگاه‌های ضعیف → `InputImageMetadata` rotation مهم است
- `google_mlkit_pose_detection` نیازی به Google Play Services ندارد (bundled)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
