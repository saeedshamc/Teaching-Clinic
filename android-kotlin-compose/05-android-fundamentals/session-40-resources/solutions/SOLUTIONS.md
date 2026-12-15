# راه‌حل تمرین‌های جلسه ۴۰

## آسان

```xml
<string name="my_string">My String</string>
```

```kotlin
Text(stringResource(R.string.my_string))
```

## متوسط

```xml
<!-- values-fa/strings.xml -->
<string name="app_name">اپ من</string>
```

```xml
<!-- values-night/colors.xml -->
<color name="surface">#1C1B1F</color>
```

```xml
<plurals name="items">
    <item quantity="one">%1$d item</item>
    <item quantity="other">%1$d items</item>
</plurals>
```

## سخت

```xml
<vector ...>
    <path android:fillColor="#FF0000" android:pathData="..."/>
</vector>
```

```kotlin
Icon(painterResource(R.drawable.ic_star), "Star")
```

```xml
<!-- values-sw600dp/dimens.xml -->
<dimen name="padding_medium">24dp</dimen>
```
