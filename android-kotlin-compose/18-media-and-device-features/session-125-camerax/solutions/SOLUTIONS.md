# راه‌حل تمرین‌های جلسه ۱۲۵

## آسان

```kotlin
implementation(libs.camera.core)
implementation(libs.camera.camera2)
implementation(libs.camera.lifecycle)
implementation(libs.camera.view)
```

```kotlin
if (ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA)
    != PackageManager.PERMISSION_GRANTED
) {
    permissionLauncher.launch(Manifest.permission.CAMERA)
}
```

## متوسط

```kotlin
val cameraProvider = ProcessCameraProvider.getInstance(context).get()
val preview = Preview.Builder().build().also {
    it.setSurfaceProvider(previewView.surfaceProvider)
}
cameraProvider.bindToLifecycle(lifecycleOwner, CameraSelector.DEFAULT_BACK_CAMERA, preview)
```

## سخت

```kotlin
val imageCapture = ImageCapture.Builder().build()
val outputOptions = ImageCapture.OutputFileOptions.Builder(photoFile).build()
imageCapture.takePicture(outputOptions, executor, callback)
```
