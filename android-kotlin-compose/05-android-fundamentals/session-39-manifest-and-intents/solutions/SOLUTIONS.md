# راه‌حل تمرین‌های جلسه ۳۹

## آسان

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

```kotlin
startActivity(Intent(this, DetailActivity::class.java))
```

```kotlin
startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com")))
```

## متوسط

```kotlin
// MainActivity
val intent = Intent(this, DetailActivity::class.java)
intent.putExtra("name", "Ali")
startActivity(intent)

// DetailActivity
val name = intent.getStringExtra("name")
```

```kotlin
setResult(RESULT_OK, Intent().putExtra("result", "done"))
finish()
```

## سخت

```xml
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="myapp" android:host="open" />
</intent-filter>
```

```kotlin
startActivity(Intent.createChooser(sendIntent, "Share via"))
```
