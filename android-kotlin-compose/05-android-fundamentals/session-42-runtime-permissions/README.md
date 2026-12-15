# جلسه ۴۲ — Runtime Permission

## اهداف یادگیری

- Dangerous permissionها را بشناسید.
- `rememberLauncherForActivityResult` با `RequestPermission` را استفاده کنید.
- Permission rationale را نمایش دهید.
- `shouldShowRequestPermissionRationale` را بفهمید.
- Permission در manifest و runtime را ترکیب کنید.

## پیش‌نیازها

- جلسهٔ ۴۱ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Normal vs Dangerous Permission

### Normal Permission — فقط در manifest

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.VIBRATE" />
```

این‌ها به‌طور خودکار grant می‌شوند — user involvement لازم نیست.

### Dangerous Permission — manifest + runtime

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.READ_CONTACTS" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

این‌ها باید در runtime request شوند.

---

## بخش ۲ — Request Permission در Compose

```kotlin
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue

@Composable
fun PermissionDemo() {
    var hasPermission by remember {
        mutableStateOf(
            ContextCompat.checkSelfPermission(
                LocalContext.current,
                Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED
        )
    }

    val permissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        hasPermission = granted
    }

    Button(onClick = {
        permissionLauncher.launch(Manifest.permission.CAMERA)
    }) {
        Text(if (hasPermission) "Camera Granted" else "Request Camera")
    }
}
```

---

## بخش ۳ — Multiple Permissions

```kotlin
val permissions = arrayOf(
    Manifest.permission.CAMERA,
    Manifest.permission.RECORD_AUDIO
)

val launcher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
) { results ->
    results.forEach { (permission, granted) ->
        println("$permission: $granted")
    }
}

launcher.launch(permissions)
```

---

## بخش ۴ — Permission Rationale

وقتی user یک بار permission را deny کرده ولی هنوز "Don't ask again" نزده:

```kotlin
val shouldShowRationale = remember {
    mutableStateOf(
        ActivityCompat.shouldShowRequestPermissionRationale(
            activity, Manifest.permission.CAMERA
        )
    )
}
```

اگر `true` است، بهتر است قبل از request دوباره یک توضیح نمایش دهید:

```kotlin
if (shouldShowRationale) {
    AlertDialog(
        onDismissRequest = { },
        title = { Text("Camera Permission") },
        text = { Text("We need camera access to take photos.") },
        confirmButton = {
            TextButton(onClick = { permissionLauncher.launch(...) }) {
                Text("Grant")
            }
        }
    )
}
```

---

## بخش ۵ — Check Permission

```kotlin
// چک کردن permission فعلی
val granted = ContextCompat.checkSelfPermission(
    context, Manifest.permission.CAMERA
) == PackageManager.PERMISSION_GRANTED
```

همیشه قبل از request چک کنید — اگر قبلاً granted شده، دوباره request نکنید.

---

## بخش ۶ — Manifest Declaration

فراموش نکنید permission را در manifest هم تعریف کنید:

```xml
<manifest>
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <application>...</application>
</manifest>
```

`uses-feature` — اگر دوربین hardware لازم است، `required="true"` بگذارید؛ اگر optional است `false`.

---

## بخش ۷ — Permission Groups

برخی permissionها در group هستند — grant یک group همهٔ memberها را grant می‌کند:

| Group | Permissions |
|---|---|
| CAMERA | CAMERA |
| LOCATION | ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION |
| CONTACTS | READ_CONTACTS, WRITE_CONTACTS |
| STORAGE | READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE |
| MICROPHONE | RECORD_AUDIO |

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن manifest | dangerous permission باید در manifest هم باشد |
| request بدون چک | اول `checkSelfPermission` را چک کنید |
| request در `onCreate` بدون دلیل | فقط وقتی user action لازم است request کنید |
| ignore کردن rationale | اگر `shouldShowRationale` true است، توضیح دهید |
| request در background thread | همیشه در main thread |

---

## جمع‌بندی

در این جلسه Normal vs Dangerous permission، request در runtime، rationale و multiple permissions را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-43-gradle-and-build/` — Gradle و Build
