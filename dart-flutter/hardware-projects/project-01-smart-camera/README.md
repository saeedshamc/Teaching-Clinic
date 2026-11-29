# پروژه ۱ — Smart Camera

## اهداف یادگیری
- دسترسی به دوربین دستگاه با `camera` plugin
- درخواست runtime permission با `permission_handler`
- گرفتن `CameraController` و `CameraPreview`
- عکاسی (`takePicture`) و فیلم‌برداری (`startVideoRecording`)
- تعویض دوربین جلو/عقب

## پیش‌نیازها
- آشنایی با Flutter widgetها و `StatefulWidget`
- آشنایی با `Future` و `async/await`

## سخت‌افزار مورد استفاده
- Camera (عکاسی/ویدیو)
- Permission system

## تئوری

### CameraController
`CameraController` قلب اپ است — آن را با `CameraDescription`، resolution و `enableAudio` می‌سازید، `initialize()` می‌کنید و در `CameraPreview` نمایش می‌دهید.

### Permission
دوربین یک permission حساس است؛ قبل از هر استفاده باید `Permission.camera.request()` صدا بزنید. بدون آن `initialize()` خطا می‌دهد.

### Lifecycle
`CameraController` باید در `dispose()` آزاد شود تا دوربین برای اپ‌های دیگر آزاد بگردد.

## خطاهای رایج
- فراموش کردن `WidgetsFlutterBinding.ensureInitialized()` قبل از `availableCameras()`
- استفاده از دوربین قبل از `initialize()`
- عدم dispose کردن controller → قفل شدن دوربین

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
