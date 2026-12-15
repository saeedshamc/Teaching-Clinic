# راه‌حل تمرین‌های جلسه ۴۲

## آسان

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

```kotlin
val granted = ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED
```

```kotlin
val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted -> }
launcher.launch(Manifest.permission.CAMERA)
```

## متوسط

```kotlin
val launcher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
) { results -> }
launcher.launch(arrayOf(Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO))
```

```kotlin
ActivityCompat.shouldShowRequestPermissionRationale(activity, Manifest.permission.CAMERA)
```

## سخت

```kotlin
AlertDialog(
    onDismissRequest = {},
    title = { Text("Permission needed") },
    text = { Text("We need camera access.") },
    confirmButton = { TextButton(onClick = { launcher.launch(...) }) { Text("Grant") } }
)
```

```kotlin
val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
intent.data = Uri.fromParts("package", context.packageName, null)
context.startActivity(intent)
```
