# جلسه ۳۹ — Manifest و Intent

## اهداف یادگیری

- `AndroidManifest.xml` را کامل بشناسید.
- Explicit و Implicit Intent را استفاده کنید.
- Intent extras و result را مدیریت کنید.
- Intent filter و deep link را بفهمید.
- permission در manifest را بشناسید.

## پیش‌نیازها

- جلسهٔ ۳۸ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — AndroidManifest.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- permissionهای لازم -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />

    <application
        android:allowBackup="true"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/Theme.MyApp">

        <!-- Activity اصلی -->
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
            <!-- deep link -->
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="myapp" android:host="open" />
            </intent-filter>
        </activity>

        <!-- Activity دوم -->
        <activity
            android:name=".DetailActivity"
            android:exported="false" />

        <!-- Service -->
        <service
            android:name=".MyService"
            android:exported="false" />

        <!-- BroadcastReceiver -->
        <receiver
            android:name=".MyReceiver"
            android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
            </intent-filter>
        </receiver>

        <!-- ContentProvider -->
        <provider
            android:name=".MyProvider"
            android:authorities="com.example.myapp.provider"
            android:exported="false" />

    </application>
</manifest>
```

### تگ‌های مهم

| تگ | کاربرد |
|---|---|
| `<uses-permission>` | permissionهای لازم |
| `<uses-feature>` | hardware لازم (مثل camera) |
| `<application>` | تنظیمات کلی اپ |
| `<activity>` | Activityها |
| `<service>` | Serviceها |
| `<receiver>` | BroadcastReceiverها |
| `<provider>` | ContentProviderها |
| `<intent-filter>` | intentهایی که component می‌گیرد |
| `<meta-data>` | metadata دلخواه |

---

## بخش ۲ — Explicit Intent

برای باز کردن Activity دیگر در همان اپ:

```kotlin
val intent = Intent(this, DetailActivity::class.java)
intent.putExtra("item_id", 123)
intent.putExtra("title", "My Item")
startActivity(intent)
```

### گرفتن extras در Activity مقصد

```kotlin
class DetailActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val itemId = intent.getIntExtra("item_id", -1)
        val title = intent.getStringExtra("title")
    }
}
```

---

## بخش ۳ — Implicit Intent

برای باز کردن component سیستم یا اپ‌های دیگر:

```kotlin
// باز کردن وب‌سایت
val intent = Intent(Intent.ACTION_VIEW)
intent.data = Uri.parse("https://example.com")
startActivity(intent)

// ارسال ایمیل
val intent = Intent(Intent.ACTION_SENDTO)
intent.data = Uri.parse("mailto:test@example.com")
intent.putExtra(Intent.EXTRA_SUBJECT, "Hello")
startActivity(intent)

// باز کردن settings
val intent = Intent(Settings.ACTION_SETTINGS)
startActivity(intent)

// share text
val intent = Intent(Intent.ACTION_SEND)
intent.type = "text/plain"
intent.putExtra(Intent.EXTRA_TEXT, "Check this out!")
startActivity(Intent.createChooser(intent, "Share"))
```

---

## بخش ۴ — Intent Result

برای گرفتن نتیجه از Activity دیگر:

```kotlin
// قدیمی — deprecated
startActivityForResult(intent, REQUEST_CODE)

// مدرن — ActivityResult API
val launcher = registerForActivityResult(
    ActivityResultContracts.StartActivityForResult()
) { result ->
    if (result.resultCode == RESULT_OK) {
        val data = result.data?.getStringExtra("result")
    }
}
launcher.launch(intent)
```

### ارسال نتیجه برگرداندن

```kotlin
// در DetailActivity
setResult(RESULT_OK, Intent().putExtra("result", "done"))
finish()
```

---

## بخش ۵ — Intent Filter و Deep Link

### intent-filter

```xml
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="myapp" android:host="open" android:path="/item" />
</intent-filter>
```

### Deep Link در کد

```kotlin
// دریافت deep link
val uri = intent.data
val path = uri?.path  // /item/123
```

---

## بخش ۶ — Permission در Manifest

### Normal Permission (بدون user prompt)

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

### Dangerous Permission (نیاز به user approval)

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.READ_CONTACTS" />
```

این‌ها در runtime باید request شوند (جلسهٔ ۴۲).

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن `android:exported` | روی Android 12+ اجباری است |
| implicit intent بدون `createChooser` | برای share از `Intent.createChooser` استفاده کنید |
| `getStringExtra` بدون null check | مقدار ممکن است null باشد |
| `startActivityForResult` | deprecated — از ActivityResult API استفاده کنید |
| permission فقط در manifest | dangerous permissionها باید در runtime هم request شوند |

---

## جمع‌بندی

در این جلسه Manifest، Explicit/Implicit Intent، Intent Result و Permission را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-40-resources/` — Resourceها
