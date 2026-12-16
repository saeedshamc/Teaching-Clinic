# راه‌حل تمرین‌های جلسه ۱۳۸

## آسان

```kotlin
implementation(libs.material3.window.size.class)
```

```kotlin
@OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
val windowSizeClass = calculateWindowSizeClass()
```

## متوسط

```kotlin
if (windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact) {
    // bottom navigation
} else {
    // navigation rail
}
```

## سخت

برای list-detail در `Medium`+ از `Row` با دو `weight` استفاده کنید؛ در `Compact` با navigation بین دو صفحه جابه‌جا شوید.
