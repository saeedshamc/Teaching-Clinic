# راه‌حل تمرین‌های جلسه ۱۲۷

## آسان

```kotlin
implementation(libs.maps)
implementation(libs.location)
```

```kotlin
if (ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION)
    != PackageManager.PERMISSION_GRANTED
) {
    permissionLauncher.launch(Manifest.permission.ACCESS_FINE_LOCATION)
}
```

## متوسط

```kotlin
fusedLocationClient.getCurrentLocation(Priority.PRIORITY_HIGH_ACCURACY, token)
    .addOnSuccessListener { location -> /* use location */ }
```

```kotlin
AndroidView(factory = { ctx ->
    MapView(ctx).apply {
        onCreate(null)
        getMapAsync { map -> map.moveCamera(CameraUpdateFactory.newLatLngZoom(latLng, 15f)) }
    }
})
```

## سخت

```kotlin
fusedLocationClient.requestLocationUpdates(
    LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 5000).build(),
    callback,
    Looper.getMainLooper()
)
```
