# راه‌حل تمرین‌های جلسه ۱۴۰

## آسان

```xml
<intent-filter>
    <action android:name="android.intent.action.MAIN" />
    <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
</intent-filter>
```

```kotlin
Modifier.onKeyEvent { event ->
    if (event.nativeKeyEvent.keyCode == KeyEvent.KEYCODE_DPAD_DOWN) { /* ... */ }
    false
}
```

## متوسط

Wear Compose:

```kotlin
implementation("androidx.wear.compose:compose-foundation:1.4.0")
implementation("androidx.wear.compose:compose-material3:1.4.0")
```

Android Auto از `androidx.car.app:app` و `CarAppService` استفاده می‌کند.

## سخت

برای Wear OS Tile از `androidx.wear.tiles:tiles` و `TileService` استفاده کنید.
