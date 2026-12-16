# جلسه ۱۲۵ — CameraX

## اهداف یادگیری

- CameraX را راه‌اندازی کنید — `camera-core`، `camera-camera2`، `camera-lifecycle`، `camera-view`.
- `CAMERA` permission را request کنید.
- `PreviewView` با `AndroidView` در Compose.
- `ProcessCameraProvider` و `bindToLifecycle`.
- `Preview`، `ImageCapture`، `ImageAnalysis` use cases.
- `CameraSelector` برای front/back camera.

## پیش‌نیازها

- جلسهٔ ۱۲۴ کامل شده باشد.
- Permissions را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
camerax = "1.4.0"
camera-core = { group = "androidx.camera", name = "camera-core", version.ref = "camerax" }
camera-camera2 = { group = "androidx.camera", name = "camera-camera2", version.ref = "camerax" }
camera-lifecycle = { group = "androidx.camera", name = "camera-lifecycle", version.ref = "camerax" }
camera-view = { group = "androidx.camera", name = "camera-view", version.ref = "camerax" }
```

---

## بخش ۲ — Permission

```xml
<uses-permission android:name="android.permission.CAMERA" />
```

```kotlin
val permissionLauncher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestPermission()
) { granted -> hasCameraPermission = granted }

LaunchedEffect(Unit) {
    if (!hasCameraPermission) {
        permissionLauncher.launch(Manifest.permission.CAMERA)
    }
}
```

---

## بخش ۳ — Camera Preview

```kotlin
@Composable
fun CameraPreview(context: Context, lifecycleOwner: LifecycleOwner) {
    val previewView = remember { PreviewView(context) }

    LaunchedEffect(Unit) {
        val cameraProvider = ProcessCameraProvider.getInstance(context).get()
        val preview = Preview.Builder().build().also {
            it.setSurfaceProvider(previewView.surfaceProvider)
        }
        cameraProvider.bindToLifecycle(
            lifecycleOwner,
            CameraSelector.DEFAULT_BACK_CAMERA,
            preview
        )
    }

    AndroidView(factory = { previewView })
}
```

---

## بخش ۴ — ImageCapture

```kotlin
val imageCapture = remember { ImageCapture.Builder().build() }

// Bind with preview
cameraProvider.bindToLifecycle(
    lifecycleOwner,
    CameraSelector.DEFAULT_BACK_CAMERA,
    preview,
    imageCapture
)

// Capture
fun captureImage(context: Context, imageCapture: ImageCapture) {
    val photoFile = File(context.getExternalFilesDir(null), "photo.jpg")
    val outputOptions = ImageCapture.OutputFileOptions.Builder(photoFile).build()

    imageCapture.takePicture(outputOptions, executor, object : ImageCapture.OnImageSavedCallback {
        override fun onImageSaved(output: ImageCapture.OutputFileResults) {
            // Photo saved
        }
        override fun onError(exception: ImageCaptureException) {
            // Error
        }
    })
}
```

---

## بخش ۵ — Use Cases

| Use Case | کاربرد |
|---|---|
| `Preview` | Camera preview |
| `ImageCapture` | Take photo |
| `ImageAnalysis` | Analyze frames |
| `VideoCapture` | Record video |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `CAMERA` permission | در Manifest + runtime |
| `bindToLifecycle` در wrong lifecycle | `LocalLifecycleOwner` استفاده کنید |
| forget `cameraProvider.unbindAll()` | قبل از bind جدید |
| `ExecutorService` leak | `shutdown()` در `onDispose` |
| `ImageCapture` بدون `OutputFileOptions` | file path لازم است |

---

## جمع‌بندی

در این جلسه CameraX، `PreviewView`، `ImageCapture` و `bindToLifecycle` را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-126-media3-exoplayer/` — Media3 و ExoPlayer
