# جلسه ۱۲۷ — Location و Maps

## اهداف یادگیری

- `FusedLocationProviderClient` برای location.
- `ACCESS_FINE_LOCATION` و `ACCESS_COARSE_LOCATION` permissions.
- `getCurrentLocation` و `requestLocationUpdates`.
- `MapView` با `AndroidView` در Compose.
- `GoogleMap`، `MarkerOptions`، `CameraUpdateFactory`.
- Location priority و accuracy.

## پیش‌نیازها

- جلسهٔ ۱۲۶ کامل شده باشد.
- Permissions را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
maps = "19.0.0"
location = "21.3.0"
maps = { group = "com.google.android.gms", name = "play-services-maps", version.ref = "maps" }
location = { group = "com.google.android.gms", name = "play-services-location", version.ref = "location" }
```

---

## بخش ۲ — Permissions

```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

```kotlin
val permissionLauncher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestPermission()
) { granted -> hasLocationPermission = granted }
```

---

## بخش ۳ — Get Current Location

```kotlin
class LocationHelper(private val context: Context) {
    private val fusedLocationClient = LocationServices.getFusedLocationProviderClient(context)

    fun getLastLocation(onLocationReceived: (Location?) -> Unit) {
        fusedLocationClient.getCurrentLocation(
            Priority.PRIORITY_HIGH_ACCURACY,
            CancellationTokenSource().token
        ).addOnSuccessListener { location ->
            onLocationReceived(location)
        }.addOnFailureListener {
            onLocationReceived(null)
        }
    }
}
```

---

## بخش ۴ — Location Updates

```kotlin
val locationRequest = LocationRequest.Builder(
    Priority.PRIORITY_HIGH_ACCURACY,
    5000 // 5 seconds
).build()

fusedLocationClient.requestLocationUpdates(
    locationRequest,
    locationCallback,
    Looper.getMainLooper()
)
```

---

## بخش ۵ — MapView in Compose

```kotlin
@Composable
fun MapViewComposable(latLng: LatLng, modifier: Modifier = Modifier) {
    val context = LocalContext.current

    AndroidView(
        factory = { ctx ->
            MapView(ctx).apply {
                onCreate(null)
                getMapAsync { map ->
                    map.addMarker(MarkerOptions().position(latLng).title("You are here"))
                    map.moveCamera(CameraUpdateFactory.newLatLngZoom(latLng, 15f))
                }
            }
        },
        modifier = modifier
    )
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget location permission | runtime permission لازم است |
| `MapView` بدون `onCreate` | lifecycle methods را call کنید |
| forget `getMapAsync` | async callback لازم است |
| `ACCESS_FINE_LOCATION` بدون fallback | `ACCESS_COARSE_LOCATION` هم اضافه کنید |
| forget API key | `google_maps_api_key` در manifest |

---

## جمع‌بندی

در این جلسه `FusedLocationProviderClient`، location permissions، `MapView` و `GoogleMap` را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-128-sensors/` — Sensors
