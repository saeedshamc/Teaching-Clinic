# جلسه ۴۰ — Resourceها

## اهداف یادگیری

- انواع resource در Android را بشناسید.
- string، color، dimension، style و theme را استفاده کنید.
- Alternate resources (persian, night, sw600dp) را بفهمید.
- `stringResource`، `colorResource`، `painterResource` را در Compose استفاده کنید.
- plurals و quantity strings را بشناسید.

## پیش‌نیازها

- جلسهٔ ۳۹ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — ساختار res/

```
res/
├── values/           # string.xml, colors.xml, themes.xml, dimens.xml
├── values-fa/        # فارسی
├── values-night/     # dark mode
├── drawable/         # shapes, vectors, layer-list
├── mipmap-*/         # app icons
├── raw/              # arbitrary files
├── font/             # custom fonts
└── xml/              # XML configs
```

---

## بخش ۲ — String Resources

`res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">My App</string>
    <string name="welcome">Welcome, %1$s!</string>
    <string name="items_count">You have %1$d items</string>
    <plurals name="items">
        <item quantity="one">%1$d item</item>
        <item quantity="other">%1$d items</item>
    </plurals>
</resources>
```

### استفاده در Compose

```kotlin
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.res.pluralStringResource

Text(stringResource(R.string.app_name))
Text(stringResource(R.string.welcome, "Ali"))
Text(pluralStringResource(R.plurals.items, count, count))
```

### Alternate language — فارسی

`res/values-fa/strings.xml`:

```xml
<resources>
    <string name="app_name">اپ من</string>
    <string name="welcome">خوش آمدی، %1$s!</string>
</resources>
```

وقتی device language فارسی باشد، Android به‌طور خودکار از `values-fa` استفاده می‌کند.

---

## بخش ۳ — Color Resources

`res/values/colors.xml`:

```xml
<resources>
    <color name="primary">#6750A4</color>
    <color name="on_primary">#FFFFFF</color>
    <color name="surface">#FEF7FF</color>
</resources>
```

استفاده:

```kotlin
val color = colorResource(R.color.primary)
// یا در Compose theme:
MaterialTheme.colorScheme.primary
```

### Night mode colors

`res/values-night/colors.xml`:

```xml
<resources>
    <color name="surface">#1C1B1F</color>
</resources>
```

---

## بخش ۴ — Dimension Resources

`res/values/dimens.xml`:

```xml
<resources>
    <dimen name="padding_small">8dp</dimen>
    <dimen name="padding_medium">16dp</dimen>
    <dimen name="text_size_large">20sp</dimen>
</resources>
```

استفاده در Compose:

```kotlin
import androidx.compose.ui.res.dimensionResource

val padding = dimensionResource(R.dimen.padding_medium)
```

---

## بخش ۵ — Drawable Resources

### Vector drawable

`res/drawable/ic_star.xml`:

```xml
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp" android:height="24dp"
    android:viewportWidth="24" android:viewportHeight="24">
    <path android:fillColor="#FFD700"
        android:pathData="M12,17.27L18.18,21l-1.64,-7.03L22,9.24l-7.19,-0.61L12,2 9.19,8.63 2,9.24l5.46,4.73L5.82,21z"/>
</vector>
```

استفاده در Compose:

```kotlin
import androidx.compose.ui.res.painterResource

Icon(painter = painterResource(R.drawable.ic_star), contentDescription = "Star")
```

---

## بخش ۶ — Style و Theme

`res/values/themes.xml`:

```xml
<style name="Theme.MyApp" parent="android:Theme.Material.Light.NoActionBar">
    <item name="android:statusBarColor">@color/primary</item>
    <item name="android:windowLightStatusBar">false</item>
</style>
```

در Compose، theme از `MaterialTheme` می‌آید — XML theme فقط برای Activity window و system bars استفاده می‌شود.

---

## بخش ۷ — Alternate Resources

### Configuration qualifiers

```
values/           → default
values-fa/        → فارسی
values-night/     → dark mode
values-sw600dp/   → tablet (smallest width 600dp)
values-land/      → landscape
```

Android بهترین match را انتخاب می‌کند:

```
Device: fa + night + tablet
→ values-fa-night-sw600dp (if exists)
→ values-fa-night
→ values-fa
→ values-night
→ values (default)
```

---

## بخش ۸ — GetResource در Kotlin

```kotlin
// در Activity یا Compose
val appName = getString(R.string.app_name)
val color = getColor(R.color.primary)
val drawable = getDrawable(R.drawable.ic_star)
```

در Compose:

```kotlin
val appName = stringResource(R.string.app_name)
val color = colorResource(R.color.primary)
val painter = painterResource(R.drawable.ic_star)
```

---

## بخش ۹ — Common Mistakes

| اشتباه | درست |
|---|---|
| hardcoded string | `stringResource` |
| hardcoded color | `colorResource` یا `MaterialTheme.colorScheme` |
| فراموش کردن `values-fa` | برای پشتیبانی فارسی اضافه کنید |
| `getString` در Composable | `stringResource` — compose-aware |
| dimension hardcoded | `dimensionResource` یا `MaterialTheme.spacing` |

---

## جمع‌بندی

در این جلسه string، color، dimension، drawable، style و alternate resources را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-41-context/` — Context
