# جلسهٔ ۱۷۱ — Compose Multiplatform

## اهداف یادگیری
- Compose Multiplatform (CMP) چیست و چه فرقی با Compose Android دارد
- ساختار UI مشترک در `commonMain`
- sourcesetهای میانی (`androidMain`, `jvmMain`, `iosMain`, `wasmJsMain`)
- محدودیت‌ها و وقتی CMP انتخاب درست است

## پیش‌نیازها
- جلسهٔ ۱۷۰ (KMP Overview)
- Compose fundamentals

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — CMP چیست؟

JetBrains نسخهٔ Compose را به Kotlin Multiplatform گسترش داد:

```kotlin
// این composable روی Android, iOS, Desktop, Web کامپایل می‌شود
@Composable
fun ClinicCard(title: String) {
    Card { Text(title) }
}
```

تفاوت با Compose Android:
- importها یکسان‌اند (`androidx.compose.*`)
- اما binary برای هر platform جدا compile می‌شود
- بعضی APIهای platform-specific (مثل `LocalContext` به شکل Android) در common نیستند — expect/actual لازم است

## مبحث ۲ — Dependencies در commonMain

```kotlin
sourceSets {
    commonMain.dependencies {
        implementation(compose.runtime)
        implementation(compose.foundation)
        implementation(compose.material3)
        implementation(compose.ui)
    }
}
```

به‌جای `libs.androidx.compose.*` از `org.jetbrains.compose` plugin استفاده می‌شود که coordinateهای درست هر platform را resolve می‌کند.

## مبحث ۳ — UI مشترک در عمل

```kotlin
// shared/src/commonMain/.../ui/ClinicComponents.kt
@Composable
fun ClinicCard(title: String, subtitle: String) { ... }

// androidApp و desktopApp هر دو:
setContent { MaterialTheme { SharedGreeting() } }
```

هر platform فقط shell است: window، navigation host، permission handling.

## مبحث ۴ — چه چیزی در common نیست؟

| در common ✅ | platform-specific ❌ |
|---|---|
| Material3 components | `LocalContext` (Android-only) |
| `remember`, `mutableStateOf` | `Toast`, `Intent` |
| `LazyColumn`, `LazyRow` | `ViewModel` lifecycle (باید expect/actual یا KMP-ready lib) |
| `Canvas`, graphics | sensors, camera, BLE |

برای ViewModel در KMP: `androidx.lifecycle:lifecycle-viewmodel` نسخهٔ KMP یا expect/actual.

## مبحث ۵ — Debugging و Preview

- Android: Android Studio preview کار می‌کند
- Desktop: `./gradlew :desktopApp:run`
- iOS: Xcode + Swift interop — فقط روی Mac
-commonTest: `kotlin.test` روی همهٔ targetها

## مبحث ۶ — وقتی CMP نکنیم؟

- اپ Android-only → Compose Android کافی است، KMP overhead دارد
- نیاز به APIهای عمیق Android (Play Services، Firebase SDKs) → expect/actual زیاد می‌شود
- تیم فقط Android می‌شناسد

## جمع‌بندی

`project/solution` یک design system مشترک (`ClinicCard`, `ClinicButton`) در `commonMain` دارد که روی Android و Desktop compile می‌شود — `assembleDebug` و `compileKotlinJvm` موفق.

**جلسهٔ بعدی:** session-172 — پروژهٔ KMP
